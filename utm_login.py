"""Log in to the UTM Moodle site and fetch the Timeline page.

Credentials never leave this machine: the session cookie is read from a local
file that only the sync task can open, and nothing is sent anywhere except
elearning.utm.my itself.
"""
import http.cookiejar
import json
import os
import re
import urllib.error
import urllib.parse
import urllib.request

BASE = 'https://elearning.utm.my/26271'
LOGIN = BASE + '/login/index.php'
TIMELINE = BASE + '/my/'
USER_AGENT = ('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 '
              '(KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36')


class LoginError(Exception):
    """The session could not be established."""


def _opener(cookie_path):
    jar = http.cookiejar.MozillaCookieJar(cookie_path)
    handler = urllib.request.HTTPCookieProcessor(jar)
    opener = urllib.request.build_opener(handler)
    opener.addheaders = [('User-Agent', USER_AGENT),
                         ('Accept', 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8'),
                         ('Accept-Language', 'en-US,en;q=0.9')]
    return opener, jar


def _get(opener, url):
    with opener.open(url, timeout=45) as response:
        return response.read().decode('utf-8', errors='replace')


def _post(opener, url, data):
    body = urllib.parse.urlencode(data).encode('utf-8')
    request = urllib.request.Request(url, data=body, headers={
        'Content-Type': 'application/x-www-form-urlencoded',
        'User-Agent': USER_AGENT,
        'Referer': LOGIN,
    })
    with opener.open(request, timeout=45) as response:
        return response.read().decode('utf-8', errors='replace')


def login_with_session(cookie_path):
    """Reuse a saved MoodleSession cookie. Returns True when it still works."""
    opener, jar = _opener(cookie_path)
    try:
        jar.load(ignore_discard=True, ignore_expires=True)
    except (FileNotFoundError, http.cookiejar.LoadError):
        return False
    html = _get(opener, TIMELINE)
    if 'login/index.php' in html or 'id="login"' in html:
        return False
    jar.save(ignore_discard=True, ignore_expires=True)
    return True


def login_with_password(cookie_path, username, password):
    """Log in with a username and password, then store the session cookie."""
    opener, jar = _opener(cookie_path)
    html = _get(opener, LOGIN)
    token_match = re.search(r'name="logintoken"\s+value="([^"]+)"', html)
    if not token_match:
        raise LoginError('登录页面结构变了，找不到 logintoken。')
    body = _post(opener, LOGIN, {
        'username': username,
        'password': password,
        'logintoken': token_match.group(1),
        'anchor': '',
    })
    if 'id="login"' in body or 'login/index.php' in body:
        if 'Invalid login' in body or 'invalid' in body.lower():
            raise LoginError('用户名或密码不对。')
        raise LoginError('Moodle 拒绝了这次登录。')
    jar.save(ignore_discard=True, ignore_expires=True)
    return True


def fetch_timeline(cookie_path):
    """Return the HTML of the dashboard Timeline, or None when logged out."""
    opener, jar = _opener(cookie_path)
    try:
        jar.load(ignore_discard=True, ignore_expires=True)
    except (FileNotFoundError, http.cookiejar.LoadError):
        return None
    html = _get(opener, TIMELINE)
    if 'id="login"' in html or '/login/index.php' in html:
        return None
    return html


def fetch_timeline_api(cookie_path, sesskey):
    """Moodle 4 loads the dashboard blocks over AJAX; try that endpoint too.

    Returns a list of activity dicts when the service is reachable.
    """
    opener, jar = _opener(cookie_path)
    try:
        jar.load(ignore_discard=True, ignore_expires=True)
    except (FileNotFoundError, http.cookiejar.LoadError):
        return []
    # Moodle 各版本的 Timeline web service 名字不一样，逐个试。
    methods = (
        'core_block_timeline_get_timeline_block_items',
        'core_timeline_get_timeline',
        'core_timeline_get_timeline_block_items',
    )
    for method in methods:
        items = _call_ajax(opener, sesskey, method)
        if items:
            return items
    return []


def _call_ajax(opener, sesskey, method):
    url = (BASE + '/lib/ajax/service.php?sesskey=' + urllib.parse.quote(sesskey)
           + '&info=' + urllib.parse.quote(method))
    body = json.dumps([{
        'index': 0,
        'methodname': method,
        'args': {},
    }]).encode('utf-8')
    request = urllib.request.Request(url, data=body, headers={
        'Content-Type': 'application/json',
        'User-Agent': USER_AGENT,
    })
    try:
        with opener.open(request, timeout=45) as response:
            payload = json.loads(response.read().decode('utf-8', errors='replace'))
    except (urllib.error.URLError, ValueError, OSError):
        return []
    if not payload or payload[0].get('error'):
        return []
    data = payload[0].get('data') or {}
    items = []
    if isinstance(data, dict):
        blocks = data.get('blocks') or []
        for block in blocks:
            for event in block.get('events', []) or []:
                items.append(event)
        if not items:
            # 有些版本直接返回 events 数组
            for event in data.get('events', []) or []:
                items.append(event)
    elif isinstance(data, list):
        items.extend(item for item in data if isinstance(item, dict))
    return items


def find_sesskey(html):
    match = re.search(r'"sesskey":"([^"]+)"', html)
    return match.group(1) if match else ''
