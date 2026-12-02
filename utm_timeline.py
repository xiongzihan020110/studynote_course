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
PENDING_ACTIONS = ('Attempt quiz now', 'Attempt the quiz', 'Add submission',
                   'Submission status', 'Continue your submission')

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
        if activity.action in PENDING_ACTIONS:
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
