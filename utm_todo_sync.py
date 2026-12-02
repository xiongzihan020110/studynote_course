"""Refresh the UTM assignment section of 作业备忘录.md from the Moodle site.

The file has two independent parts:

    - [x] 1053ppt                 <- 你自己的待办，脚本绝不碰
    - [ ] 1063的2人小组作业

    ## UTM 未完成作业              <- 脚本管理的区段，每次抓取重写
    <!-- utm-todo:start -->
    ...
    <!-- utm-todo:end -->

Everything outside the UTM markers is left exactly as it was, so editing your
own checkboxes in Obsidian never gets overwritten and never stops the sync.
"""
import argparse
import json
import os
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

import utm_login
from utm_login import find_sesskey
from utm_timeline import parse_timeline, pending_only, to_markdown

START = '<!-- utm-todo:start -->'
END = '<!-- utm-todo:end -->'
HEADING = '## UTM 未完成作业'
SECTION_RE = re.compile(
    r'(?:\n*^' + re.escape(HEADING) + r'.*?)?\n*' + re.escape(START) + r'.*?' + re.escape(END) + r'\n?',
    re.S | re.M)


def read_cookie_path():
    """The session cookie lives next to this script, never in the vault."""
    override = os.environ.get('UTM_COOKIE_FILE')
    if override:
        return Path(override)
    return Path(__file__).resolve().parent / 'utm-session.txt'


def read_credentials():
    """Optional username/password file, for the first login."""
    path = Path(__file__).resolve().parent / 'utm-credentials.json'
    if not path.exists():
        return None
    try:
        data = json.loads(path.read_text(encoding='utf-8'))
    except ValueError:
        return None
    if data.get('username') and data.get('password'):
        return data
    return None


def build_section(activities):
    lines = [HEADING, '', START]
    if not activities:
        lines.append('（Moodle 上没有待完成的作业）')
    else:
        lines.extend(to_markdown(activities))
    lines.append(END)
    return '\n'.join(lines)


def apply_section(text, activities):
    """Replace only the UTM block; everything else in the file stays put."""
    section = build_section(activities)
    pattern = re.compile(
        r'(?:^' + re.escape(HEADING) + r'[^\n]*\n+)?'
        + re.escape(START) + r'.*?' + re.escape(END) + r'\n?',
        re.S | re.M)
    if pattern.search(text):
        return pattern.sub(section + '\n', text, count=1)
    # 第一次写入：文件末尾追加这一段
    body = text.rstrip('\n')
    if not body.endswith('\n'):
        body += '\n'
    return body + '\n' + section + '\n'


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('note', type=Path, help='作业备忘录.md 的路径')
    parser.add_argument('--check', action='store_true', help='只看抓到什么，不写文件')
    parser.add_argument('--dry-run', action='store_true', help='抓取并打印，不写文件也不登录')
    args = parser.parse_args()

    cookie_path = read_cookie_path()
    note = args.note.resolve()

    html = utm_login.fetch_timeline(cookie_path)
    if html is None:
        if args.dry_run:
            print('没有可用的登录态。')
            return 1
        credentials = read_credentials()
        if not credentials:
            print('Moodle 会话已过期：请重新登录并更新 ' + str(cookie_path), file=sys.stderr)
            return 2
        try:
            utm_login.login_with_password(str(cookie_path),
                                          credentials['username'], credentials['password'])
        except utm_login.LoginError as error:
            print('登录失败：' + str(error), file=sys.stderr)
            return 2
        html = utm_login.fetch_timeline(cookie_path)
        if html is None:
            print('登录后仍然拿不到 Timeline 页面。', file=sys.stderr)
            return 2

    activities = pending_only(parse_timeline(html))
    if not activities:
        # AJAX 接口里可能还有 HTML 里没渲染出来的条目
        sesskey = utm_login.find_sesskey(html)
        if sesskey:
            events = utm_login.fetch_timeline_api(cookie_path, sesskey)
            for event in events:
                title = event.get('name') or event.get('title') or ''
                if not title:
                    continue
                activities.append({
                    'date': event.get('timesort', '') and '',
                    'title': title,
                })

    print(f'抓到 {len(activities)} 项未完成作业。')
    for activity in activities:
        title = getattr(activity, 'title', '')
        date = getattr(activity, 'date', '')
        course = getattr(activity, 'course', '')
        print(f'  - {date} {title} {course}'.rstrip())

    if args.check or args.dry_run:
        return 0

    if not note.exists():
        print(f'找不到待办文件：{note}', file=sys.stderr)
        return 2

    old = note.read_text(encoding='utf-8')
    new = apply_section(old, activities)
    if new == old:
        print('待办文件已经是最新，没有改动。')
        return 0
    note.write_text(new, encoding='utf-8', newline='\n')
    print('已更新 UTM 待办区段。')
    return 0


if __name__ == '__main__':
    raise SystemExit(main())
