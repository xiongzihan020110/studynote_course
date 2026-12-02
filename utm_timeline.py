"""Parse the Moodle Timeline page into a flat list of pending activities.

Moodle renders each timeline entry as a block that looks like:

    <div class="timeline-entry ...">
      <span class="timeline-entry-date">23:30</span>
      ... <span class="timeline-entry-title">2.50 - 3.20 PM: Self-evaluation</span>
      ... <span class="timeline-entry-description">Quiz requires action - MCST1013-01 ...</span>
      ... <a class="btn ..." href=".../mod/quiz/view.php?id=123">Attempt quiz now</a>
      ... <span class="badge ...">Overdue</span>
    </div>

Only entries that still need work are kept: a quiz with "Attempt quiz now",
or an assignment with "Add submission" / "Submission status".
"""
import re
from dataclasses import dataclass, field


@dataclass
class Activity:
    date: str = ''
    title: str = ''
    description: str = ''
    kind: str = ''          # 测验 / 作业 / 其它
    action: str = ''        # Attempt quiz now / Add submission / ...
    course: str = ''        # MCST1013-01 这样的课程代码
    overdue: bool = False
    raw: str = ''

    @property
    def course_code(self) -> str:
        return self.course


ACTION_WORDS = (
    ('Attempt quiz now', 'quiz'),
    ('Attempt the quiz', 'quiz'),
    ('Add submission', 'assignment'),
    ('Submission status', 'assignment'),
    ('Continue your submission', 'assignment'),
    ('View assignment', 'assignment'),
    ('View submission', 'assignment'),
)

# 只保留还没做完的：这些按钮表示"还可以去交/去答"
# 一律小写，因为页面上按钮文字的大小写可能各不相同。
PENDING_ACTIONS = ('attempt quiz now', 'attempt the quiz', 'add submission',
                   'submission status', 'continue your submission')

COURSE_RE = re.compile(r'\b(MCST\d{4}-\d{2})\b')
TAG_RE = re.compile(r'<[^>]+>')
WS_RE = re.compile(r'\s+')


def _clean(text: str) -> str:
    text = TAG_RE.sub(' ', text)
    text = text.replace('&nbsp;', ' ').replace('&amp;', '&')
    text = text.replace('&quot;', '"').replace('&#039;', "'").replace('&lt;', '<').replace('&gt;', '>')
    return WS_RE.sub(' ', text).strip()


def _blocks(html: str):
    """Return every timeline entry block.

    Moodle nests several classed divs inside one entry (date, title, icon...),
    so the same markup can match more than one marker. Take the outermost
    div that carries a marker class and cut it out by tag depth.
    """
    starts = []
    for marker in ('timeline-entry', 'timeline-item'):
        for match in re.finditer(r'<div[^>]*class="[^"]*\b' + re.escape(marker) + r'\b[^"]*"[^>]*>', html):
            starts.append((match.start(), match.end()))
    if not starts:
        return []
    starts.sort()
    blocks = []
    index = 0
    while index < len(starts):
        start, open_end = starts[index]
        # 找到一个从 open_end 开始、深度回到 0 的闭合标签
        depth = 1
        end = None
        for tag in re.finditer(r'<(/?)div\b[^>]*>', html[open_end:]):
            if tag.group(1) == '':
                depth += 1
            else:
                depth -= 1
                if depth == 0:
                    end = open_end + tag.end()
                    break
        if end is None:
            end = len(html)
        blocks.append(html[start:end])
        # 跳过被这个块包住的所有内层标记
        while index + 1 < len(starts) and starts[index + 1][0] < end:
            index += 1
        index += 1
    return blocks


def _field(block: str, *names: str) -> str:
    for name in names:
        match = re.search(
            r'class="[^"]*' + re.escape(name) + r'[^"]*"[^>]*>(.*?)</', block, re.S)
        if match:
            return _clean(match.group(1))
        match = re.search(
            r'class="[^"]*' + re.escape(name) + r'[^"]*"[^>]*>\s*([^<]+)', block)
        if match:
            return _clean(match.group(1))
    return ''


def parse_timeline(html: str):
    """Return the list of activities that still need to be done."""
    activities = []
    seen = set()
    for block in _blocks(html):
        title = _field(block, 'timeline-entry-title', 'timeline-item-title', 'event-title')
        description = _field(block, 'timeline-entry-description', 'timeline-item-description')
        action = ''
        kind = ''
        for word, category in ACTION_WORDS:
            if word.lower() in block.lower():
                action = word
                kind = category
                break
        if not title:
            continue
        overdue = 'overdue' in block.lower()
        date = _field(block, 'timeline-entry-date', 'timeline-item-date')
        course_match = COURSE_RE.search(description) or COURSE_RE.search(title)
        course = course_match.group(1) if course_match else ''
        key = (date, title)
        if key in seen:
            continue
        seen.add(key)
        activities.append(Activity(
            date=date, title=title, description=description, kind=kind,
            action=action, course=course, overdue=overdue,
            raw=_clean(block)[:400],
        ))
    return activities


def pending_only(activities):
    """Keep just the ones the student still has to act on."""
    result = []
    for activity in activities:
        if str(activity.action).lower() in PENDING_ACTIONS:
            result.append(activity)
    return result


def to_markdown(activities):
    """Render the pending activities as a markdown section body."""
    if not activities:
        return []
    lines = []
    for activity in activities:
        flag = ' ⚠️已逾期' if activity.overdue else ''
        parts = [f"- [ ] {activity.date} {activity.title}{flag}".strip()]
        detail = activity.description
        if detail and detail.lower() != activity.title.lower():
            parts.append(f"    {detail}")
        lines.append("\n".join(parts))
    return lines


# ---------------- Moodle 4 的 AJAX 事件 ----------------

# 只有"还没交、还没答"的才算待办。
# 这些按钮文字一律小写，方便和页面上的原文直接比对。
PENDING_COMPONENT = ('assign', 'quiz', 'lesson', 'h5p', 'workshop')
DONE_WORDS = ('submitted', 'overdue', 'closed', 'graded', 'attempted')


def parse_events(events):
    """Turn the Timeline web-service events into Activity objects."""
    activities = []
    for event in events or []:
        if not isinstance(event, dict):
            continue
        title = (event.get('name') or event.get('title') or '').strip()
        if not title:
            continue
        description = (event.get('description') or '').strip()
        # Moodle 4 的事件里，componentname 才是模块名（assign / quiz），
        # component 通常只是 "core"。
        component = (event.get('componentname') or event.get('component') or '').strip().lower()
        if component.startswith('mod_'):
            component = component[4:]
        action = ''
        labels = []
        for link in event.get('actions', []) or []:
            label = (link.get('name') or link.get('caption') or '').strip()
            if label:
                labels.append(label)
        for label in labels:
            if any(word in label.lower() for word in PENDING_ACTIONS):
                action = label
                break
        if not action:
            if labels:
                # 有按钮，但都不是"提交/作答"，说明这件事已经做完了
                continue
            # 完全没给按钮：靠组件类型判断，只有作业和测验才算待办
            if component in PENDING_COMPONENT:
                action = 'Add submission' if component == 'assign' else 'Attempt quiz now'
            else:
                continue
        overdue = bool(event.get('overdue')) or 'overdue' in str(event.get('timelabel', '')).lower()
        course = ''
        course_match = COURSE_RE.search(description) or COURSE_RE.search(title)
        if course_match:
            course = course_match.group(1)
        timelabel = (event.get('timelabel') or '').strip()
        activities.append(Activity(
            date=timelabel,
            title=title,
            description=description,
            kind='assignment' if component == 'assign' else ('quiz' if component == 'quiz' else component),
            action=action,
            course=course,
            overdue=overdue,
            raw=title,
        ))
    return activities
