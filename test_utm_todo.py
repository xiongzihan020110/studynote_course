"""The UTM section must never disturb the notes the student writes by hand."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from utm_todo_sync import apply_section, build_section
from utm_timeline import parse_events, parse_timeline, pending_only, to_markdown

YOUR_OWN = """- [x] 1053ppt
- [ ] 1063的2人小组作业
- [ ] 1023的2人编程
"""


class FakeActivity:
    def __init__(self, date, title, description='', course='', overdue=False):
        self.date = date
        self.title = title
        self.description = description
        self.course = course
        self.overdue = overdue


def check(label, condition):
    print(('PASS: ' if condition else 'FAIL: ') + label)
    return bool(condition)


def main():
    ok = True

    # 1. 你的待办原样保留
    activities = [FakeActivity('23:59', 'Assignment 1b - Chapter 2',
                                'Assignment is due - MCST1023-01 PENGATURCARAAN', 'MCST1023-01')]
    updated = apply_section(YOUR_OWN, activities)
    ok &= check('你自己的待办一条都没少', all(line in updated for line in YOUR_OWN.splitlines() if line.strip()))
    ok &= check('你自己待办的勾选状态没变', '- [ ] 1063的2人小组作业' in updated
                and '- [x] 1053ppt' in updated)

    # 2. UTM 区段被写进去了
    ok &= check('UTM 区段存在', '## UTM 未完成作业' in updated)
    ok &= check('开始标记存在', '<!-- utm-todo:start -->' in updated)
    ok &= check('结束标记存在', '<!-- utm-todo:end -->' in updated)
    ok &= check('作业进了区段', 'Assignment 1b - Chapter 2' in updated)

    # 3. 再跑一次，你的待办仍然不变（脚本是幂等的）
    again = apply_section(updated, activities)
    ok &= check('重复执行后你的待办仍然完好',
                all(line in again for line in YOUR_OWN.splitlines() if line.strip()))
    ok &= check('重复执行不会堆积区段', again.count('<!-- utm-todo:start -->') == 1)

    # 4. 课程改变时只替换区段内容
    changed = apply_section(updated, [FakeActivity('18:00', 'Learning Activities Week 13',
                                                   'Assignment is due - MCST1013-01', 'MCST1013-01')])
    ok &= check('旧作业被替换掉', 'Assignment 1b - Chapter 2' not in changed)
    ok &= check('新作业写进去了', 'Learning Activities Week 13' in changed)
    ok &= check('你的待办在多次替换后依然完好',
                '- [ ] 1023的2人编程' in changed and '- [x] 1053ppt' in changed)

    # 5. 抓不到东西时，写一条提示而不是留下旧数据
    empty = apply_section(updated, [])
    ok &= check('没有待办时给出提示', '没有待完成的作业' in empty)
    ok &= check('没有待办时你的待办仍在', '- [ ] 1063的2人小组作业' in empty)

    # 6. 解析器：只保留还没做完的
    html = """
    <div class="timeline-entry">
      <span class="timeline-entry-date">23:30</span>
      <div class="timeline-entry-title">2.50 - 3.20 PM: Self-evaluation: Business Reporting</div>
      <div class="timeline-entry-description">Quiz requires action - MCST1013-01 KEPINTARAN</div>
      <span class="badge">Overdue</span>
      <a class="btn" href="/mod/quiz/view.php?id=1">Attempt quiz now</a>
    </div>
    <div class="timeline-entry">
      <span class="timeline-entry-date">23:59</span>
      <div class="timeline-entry-title">Assignment 1b - Chapter 2</div>
      <div class="timeline-entry-description">Assignment is due - MCST1023-01 PENGATURCARAAN</div>
      <a class="btn" href="/mod/assign/view.php?id=2">Add submission</a>
    </div>
    <div class="timeline-entry">
      <span class="timeline-entry-date">10:00</span>
      <div class="timeline-entry-title">Already submitted quiz</div>
      <div class="timeline-entry-description">MCST1013-01 done</div>
    </div>
    """
    parsed = parse_timeline(html)
    pending = pending_only(parsed)
    ok &= check('解析出 3 条活动', len(parsed) == 3)
    ok &= check('只保留 2 条未完成的', len(pending) == 2)
    ok &= check('认出测验', any(a.kind == 'quiz' for a in pending))
    ok &= check('认出作业', any(a.kind == 'assignment' for a in pending))
    ok &= check('认出逾期', any(a.overdue for a in pending))
    ok &= check('认出课程代码', any(a.course == 'MCST1013-01' for a in pending))
    ok &= check('未完成的没有多余勾选框', all(not a.title.startswith('- [x]') for a in pending))

    # 7. 生成的是未完成（- [ ]）而不是已完成
    lines = to_markdown(pending)
    ok &= check('生成的行都是未完成状态', all(line.startswith('- [ ]') for line in lines))
    ok &= check('逾期项有标记', any('已逾期' in line for line in lines))

    # 8. Moodle 4 的 AJAX 事件结构
    events = [
        {
            'name': '2.50 - 3.20 PM: Self-evaluation: Business Reporting',
            'description': 'Quiz requires action - MCST1013-01 KEPINTARAN',
            'component': 'core', 'componentname': 'quiz', 'overdue': True,
            'timelabel': '23:30',
            'actions': [{'name': 'Attempt quiz now', 'url': '/mod/quiz/view.php?id=1'}],
        },
        {
            'name': 'Assignment 1b - Chapter 2',
            'description': 'Assignment is due - MCST1023-01 PENGATURCARAAN',
            'component': 'core', 'componentname': 'assign', 'overdue': False,
            'timelabel': '23:59',
            'actions': [{'name': 'Add submission', 'url': '/mod/assign/view.php?id=2'}],
        },
        {
            'name': 'Completed assignment',
            'description': 'MCST1013-01 done',
            'component': 'core', 'componentname': 'assign',
            'timelabel': '10:00',
            'actions': [{'name': 'View submission', 'url': '/mod/assign/view.php?id=3'}],
        },
    ]
    parsed_events = parse_events(events)
    pending_events = pending_only(parsed_events)
    ok &= check('JSON 里只留未完成的 2 条', len(pending_events) == 2)
    ok &= check('已提交的那条被排除',
                not any('Completed' in a.title for a in pending_events))
    ok &= check('JSON 认出测验类型', any(a.kind == 'quiz' for a in pending_events))
    ok &= check('JSON 认出作业类型', any(a.kind == 'assignment' for a in pending_events))
    ok &= check('JSON 认出逾期', any(a.overdue for a in pending_events))
    ok &= check('JSON 认出课程代码', any(a.course == 'MCST1013-01' for a in pending_events))
    ok &= check('JSON 保留时间', any(a.date == '23:59' for a in pending_events))
    ok &= check('JSON 生成的行是未完成', all(line.startswith('- [ ]')
                for line in to_markdown(pending_events)))

    print()
    print('全部通过' if ok else '有失败项')
    return 0 if ok else 1


if __name__ == '__main__':
    raise SystemExit(main())
