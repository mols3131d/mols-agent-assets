#!/usr/bin/env -S uv run --script
# /// script
# requires-python = ">=3.10"
# dependencies = ["tiktoken>=0.7"]
# ///
import argparse
import json
import sys
from concurrent.futures import ThreadPoolExecutor
from dataclasses import asdict, dataclass
from pathlib import Path

import tiktoken  # ty: ignore[import-not-found]

ENCODING = "o200k_base"


@dataclass
class Count:
    path: str | None
    tokens: int


def count_inputs(files: list[str]) -> list[Count]:
    encoding = tiktoken.get_encoding(ENCODING)

    def count(path: str | None) -> Count:
        data = sys.stdin.buffer.read() if path is None else Path(path).read_bytes()
        try:
            text = data.decode("utf-8")
        except UnicodeDecodeError as error:
            raise ValueError(f"{path or 'stdin'}: {error}") from error
        return Count(path, len(encoding.encode_ordinary(text)))

    if not files:
        return [count(None)]
    if len(files) == 1:
        return [count(files[0])]
    with ThreadPoolExecutor(max_workers=8) as pool:
        return list(pool.map(count, files))


def format_counts(counts: list[Count], *, as_json: bool) -> str:
    total = sum(item.tokens for item in counts)
    if as_json:
        report = {
            "encoding": ENCODING,
            "inputs": [asdict(item) for item in counts],
            "total": total,
        }
        return json.dumps(report, ensure_ascii=False, separators=(",", ":"))

    if len(counts) == 1:
        return str(total)

    lines = [f"{item.tokens}\t{item.path}" for item in counts]
    lines.append(f"{total}\ttotal")
    return "\n".join(lines)


def main() -> None:
    parser = argparse.ArgumentParser(description=f"Count UTF-8 tokens with {ENCODING}.")
    parser.add_argument("files", nargs="*", help="Input files (default: stdin)")
    parser.add_argument("--json", action="store_true", help="Emit a JSON report")
    parser.add_argument(
        "-o", "--output", type=Path, help="Write to a file (default: stdout)"
    )
    args = parser.parse_args()

    try:
        output = args.output
        if output and output.exists() and any(output.samefile(f) for f in args.files):
            parser.error("Output must differ from every input file")

        counts = count_inputs(args.files)
        report = format_counts(counts, as_json=args.json)
        if output is None:
            print(report)
        else:
            output.write_text(report + "\n", encoding="utf-8")
    except (OSError, ValueError) as error:
        parser.error(str(error))


if __name__ == "__main__":
    main()
