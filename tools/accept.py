"""Safely accept zip files uploaded to incoming/ into the repo root.

Uploaded zips are kept (nothing is deleted). Paths escaping the repo,
absolute paths, .git internals and symlinks are skipped.
"""
import shutil
import zipfile
from pathlib import Path, PurePosixPath

ROOT = Path(__file__).resolve().parents[1]
INCOMING = ROOT / "incoming"


def strip_common_folder(names):
    files = [n for n in names if not n.endswith("/")]
    if not files:
        return ""
    first = PurePosixPath(files[0]).parts
    if len(first) < 2:
        return ""
    top = first[0]
    if top in {".github", "docs", "incoming", "tools"}:
        return ""
    if all(PurePosixPath(n).parts[:1] == (top,) and len(PurePosixPath(n).parts) > 1 for n in files):
        return top + "/"
    return ""


def accept(zip_path):
    accepted = []
    with zipfile.ZipFile(zip_path) as zf:
        prefix = strip_common_folder(zf.namelist())
        for info in zf.infolist():
            name = info.filename
            if prefix and name.startswith(prefix):
                name = name[len(prefix):]
            if not name or name.endswith("/"):
                continue
            rel = PurePosixPath(name)
            if rel.is_absolute() or ".." in rel.parts or rel.parts[:1] == (".git",):
                print(f"skip unsafe: {info.filename}")
                continue
            if (info.external_attr >> 16) & 0o170000 == 0o120000:
                print(f"skip symlink: {info.filename}")
                continue
            dest = ROOT.joinpath(*rel.parts)
            if ROOT not in dest.resolve().parents and dest.resolve() != ROOT:
                print(f"skip outside repo: {info.filename}")
                continue
            dest.parent.mkdir(parents=True, exist_ok=True)
            with zf.open(info) as src, open(dest, "wb") as out:
                shutil.copyfileobj(src, out)
            accepted.append(str(rel))
            print(f"accepted: {rel}")
    return accepted


def main():
    INCOMING.mkdir(exist_ok=True)
    zips = sorted(INCOMING.glob("*.zip"))
    if not zips:
        print("No zip files in incoming/.")
        return
    for zip_path in zips:
        print(f"Accepting {zip_path.name}")
        accept(zip_path)


if __name__ == "__main__":
    main()
