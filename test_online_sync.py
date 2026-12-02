"""End-to-end check for the online-edit manifest: a file the manage page created
on GitHub must land in the local Obsidian library on the next sync."""
import json
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from online_sync import apply_online

REPO = Path(__file__).resolve().parent
FOLDER = "马来西亚-数据科学硕士"
NAME = "knowledge-base/" + FOLDER + "/在线新建测试.md"
CONTENT = b"# created online\n\n- [ ] from the web\n"


def main():
    with tempfile.TemporaryDirectory() as tmp:
        source = Path(tmp) / "Malaysia_Datascience"
        (source / "1013 商业智能").mkdir(parents=True)
        remote = REPO / "knowledge-base" / FOLDER / "在线新建测试.md"
        existed = remote.exists()
        backup = remote.read_bytes() if existed else None
        manifest = REPO / "online-changes.json"
        old_manifest = manifest.read_bytes()
        try:
            remote.write_bytes(CONTENT)
            manifest.write_text(json.dumps({
                NAME: {"base": None, "deleted": False}
            }, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

            apply_online(REPO, source, FOLDER)
            landed = source / "在线新建测试.md"
            if not landed.is_file():
                print("FAIL: the online file did not reach the local library")
                return 1
            if landed.read_bytes() != CONTENT:
                print("FAIL: the local copy differs from the online copy")
                return 1
            if json.loads(manifest.read_text(encoding="utf-8")) != {}:
                print("FAIL: the manifest was not cleared")
                return 1
            print("PASS: an online-only file was created locally and the manifest cleared")

            # The same file must not be pulled in twice.
            manifest.write_text(json.dumps({
                NAME: {"base": None, "deleted": False}
            }, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
            apply_online(REPO, source, FOLDER)
            if not landed.is_file():
                print("FAIL: the file disappeared on the second pass")
                return 1
            print("PASS: a repeated sync is idempotent")

            # A local edit that happened after the online edit must still be protected.
            landed.write_bytes(b"# edited locally while the web also edited\n")
            manifest.write_text(json.dumps({
                NAME: {"base": None, "deleted": False}
            }, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
            try:
                apply_online(REPO, source, FOLDER)
            except ValueError as error:
                if 'conflict' not in str(error):
                    print("FAIL: unexpected error: " + str(error))
                    return 1
                print("PASS: a conflicting edit is refused instead of overwritten")
            else:
                print("FAIL: the conflict was not detected")
                return 1
            if landed.read_bytes() != b"# edited locally while the web also edited\n":
                print("FAIL: the local file was overwritten during a conflict")
                return 1
            print("PASS: the local version survives a conflict")
            return 0
        finally:
            manifest.write_bytes(old_manifest)
            if backup is None:
                remote.unlink(missing_ok=True)
            else:
                remote.write_bytes(backup)


if __name__ == "__main__":
    raise SystemExit(main())
