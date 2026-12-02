"""Apply reviewed online edits before the local-to-website mirror runs."""
import hashlib
import json
import os
import tempfile
from pathlib import Path, PurePosixPath


def blob_hash(data, markdown=False):
    if data is None:
        return None
    if markdown:
        data = data.replace(b'\r\n', b'\n')
    return hashlib.sha1(b'blob ' + str(len(data)).encode() + b'\0' + data).hexdigest()


def apply_online(repo, source, published_folder, check=False):
    manifest = repo / 'online-changes.json'
    if not manifest.exists():
        return False
    pending = json.loads(manifest.read_text(encoding='utf-8'))
    prefix = 'knowledge-base/' + published_folder + '/'
    plan = []
    directories = []
    for name, change in pending.items():
        if not name.startswith(prefix):
            raise ValueError('Invalid online change path')
        relative = PurePosixPath(name[len(prefix):])
        if change.get('directory'):
            if len(relative.parts) != 1 or relative.name.startswith('.') or any(c in relative.name for c in ':\\') or not change.get('deleted'):
                raise ValueError('Invalid directory deletion')
            directory = source / relative.name
            if directory.is_symlink() or getattr(directory, 'is_junction', lambda: False)() or not directory.resolve().is_relative_to(source.resolve()):
                raise ValueError('Invalid linked directory')
            directories.append(directory)
            continue
        if relative.is_absolute() or not relative.parts or any((p.startswith('.') and not (p == '.gitkeep' and len(relative.parts) == 2 and relative.parts[-1] == p)) or ':' in p or '\\' in p for p in relative.parts):
            raise ValueError('Invalid online change filename')
        local = source.joinpath(*relative.parts)
        remote = repo.joinpath(*PurePosixPath(name).parts)
        if not local.resolve().is_relative_to(source.resolve()) or not remote.resolve().is_relative_to(repo.resolve()):
            raise ValueError('Online change escapes the knowledge base')
        for parent in [local, *local.parents]:
            if parent == source.parent:
                break
            if parent.is_symlink() or getattr(parent, 'is_junction', lambda: False)():
                raise ValueError('Online change targets a linked directory')
        current = local.read_bytes() if local.is_file() else None
        desired = None if change['deleted'] else remote.read_bytes()
        markdown = local.suffix.lower() == '.md'
        current_hash = blob_hash(current, markdown)
        if current_hash == blob_hash(desired, markdown):
            continue
        base = change.get('base')
        # base 为 null 表示"网页端建这个文件时本机还没有它"。
        # 如果那时本机确实不存在，就允许落地；如果那时已经存在（后来被本机改过），
        # 说明两边都动过同一个文件，必须报冲突，不能悄悄覆盖。
        if base is None:
            if current is not None:
                raise ValueError('Online/local conflict: ' + str(relative) + '. Keep the desired version in Obsidian, then resolve this pending online edit before retrying.')
        elif current_hash != base:
            raise ValueError('Online/local conflict: ' + str(relative) + '. Keep the desired version in Obsidian, then resolve this pending online edit before retrying.')
        if local.is_dir():
            raise ValueError('Online/local conflict: ' + str(relative) + '. Keep the desired version in Obsidian, then resolve this pending online edit before retrying.')
        plan.append((local, current, desired))
    for directory in directories:
        if not directory.exists():
            continue
        for child in directory.rglob('*'):
            if child.is_symlink() or getattr(child, 'is_junction', lambda: False)():
                raise ValueError('Directory contains a linked path')
            if child.is_file():
                name = prefix + child.relative_to(source).as_posix()
                change = pending.get(name)
                if not change or not change.get('deleted'):
                    raise ValueError('Library contains a local-only file; keep it before retrying: ' + str(child))
    if check:
        print(f'{len(plan)} online edits waiting to be received locally.')
        return bool(pending)
    # The complete set has been checked before making any local changes.
    for local, expected, desired in plan:
        current = local.read_bytes() if local.is_file() else None
        if current != expected:
            raise ValueError('Local file changed during synchronization: ' + str(local))
        if desired is None:
            local.unlink()
        else:
            local.parent.mkdir(parents=True, exist_ok=True)
            fd, name = tempfile.mkstemp(prefix='.online-', dir=local.parent)
            try:
                with os.fdopen(fd, 'wb') as stream:
                    stream.write(desired)
                if expected is None:
                    os.link(name, local)
                else:
                    os.replace(name, local)
            finally:
                Path(name).unlink(missing_ok=True)
        print('Received online edit: ' + str(local.relative_to(source)))
    for directory in directories:
        if directory.exists():
            for child in sorted((p for p in directory.rglob('*') if p.is_dir()), key=lambda p: len(p.parts), reverse=True):
                child.rmdir()
            directory.rmdir()
            print('Received library removal: ' + directory.name)
    if pending:
        manifest.write_text('{}\n', encoding='utf-8')
    return bool(pending)

