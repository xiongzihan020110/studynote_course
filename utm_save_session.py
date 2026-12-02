"""Save a Moodle session cookie that was copied from the browser.

Run this once after logging in to elearning.utm.my:

    python utm_save_session.py

It asks for the MoodleSession cookie value and writes it to utm-session.txt.
The file is listed in .gitignore and never leaves this machine.
"""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

import utm_login

COOKIE_FILE = Path(__file__).resolve().parent / 'utm-session.txt'


def save(value):
    """Write a Netscape cookie file that urllib can read back."""
    text = value.strip()
    if not text:
        raise SystemExit('cookie 是空的。')
    if '\n' in text:
        # 直接粘了整份 cookie 文件，只留 MoodleSession 那一行
        keep = [line for line in text.splitlines() if 'MoodleSession' in line]
        if not keep:
            raise SystemExit('没找到 MoodleSession。')
        text = keep[0]
        parts = text.split('\t')
        if len(parts) >= 7:
            value = parts[6]
        else:
            raise SystemExit('MoodleSession 那一行格式不对。')
    elif '=' in text:
        value = text.split('=', 1)[1].strip()
    if len(value) < 20:
        raise SystemExit('cookie 看起来不完整，请确认复制的是 MoodleSession 的值。')
    COOKIE_FILE.write_text(
        '# Netscape HTTP Cookie File\n'
        '# elearning.utm.my Moodle session - 本机专用，不要提交\n'
        '.elearning.utm.my\tTRUE\t/26271\tTRUE\t0\tMoodleSession\t' + value + '\n',
        encoding='utf-8')
    print('已保存到 ' + str(COOKIE_FILE))
    print('正在验证……')
    if utm_login.login_with_session(str(COOKIE_FILE)):
        print('✓ 登录有效，可以抓取 Timeline。')
        return 0
    print('✗ 这个 cookie 无法访问 Timeline，可能已过期或复制错了。')
    return 1


def main():
    print('把浏览器里的 MoodleSession cookie 值粘进来（Ctrl+V 后回车）：')
    try:
        value = input('> ')
    except (EOFError, KeyboardInterrupt):
        raise SystemExit('已取消。')
    return save(value)


if __name__ == '__main__':
    raise SystemExit(main())
