"""Build a ZIP with the site's public files at the archive root."""

import argparse
from pathlib import Path
import subprocess
from zipfile import ZIP_DEFLATED, ZipFile


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("output", type=Path, help="Path to the deployment ZIP")
    output = parser.parse_args().output.resolve()
    root = Path(__file__).resolve().parents[1]
    assets = [
        "index.html", "en.html", "chat.html", "theme.css", "paper.css",
        "paper.js", "mountains.svg", "mark.svg",
    ]
    if (root / "photo.jpg").is_file():
        assets.append("photo.jpg")

    subprocess.run(["node", "scripts/build.mjs"], cwd=root, check=True)
    missing = [name for name in assets if not (root / name).is_file()]
    if missing:
        parser.exit(1, f"Missing deployment files: {', '.join(missing)}\n")

    with ZipFile(output, "w", compression=ZIP_DEFLATED) as archive:
        for name in assets:
            archive.write(root / name, arcname=name)
    print(output)


if __name__ == "__main__":
    main()
