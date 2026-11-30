#!/usr/bin/env python3
"""Report this repo's Plane board binding. It never writes .plane.json (PJAN-226).

.project.json's `ticket_provider` is the canonical board binding, and
`pj init` / `pj project init` is the one writer of it (board creation, the
identifier and the board id). This script used to create a Plane project and
write a legacy .plane.json, and wrote a "PLACEHOLDER" one whenever the API key
was missing or the call failed. Any `mise run setup` then left an untracked
.plane.json in the checkout, which `sot.project-json` reports as drift
(".plane.json should not exist once .project.json is canonical").

Now it only reports, with no network call and no file written:
  linked    prints the binding, exit 0
  unlinked  prints a notice pointing at `pj init`; exit 0, so `mise run setup`
            still finishes on a fresh clone whose board is not created yet
  --check   the same report, but an unlinked (or unreadable) repo exits 1;
            `projects:backfill --plane` uses this to count unlinked repos
"""
import json
import sys

DATA_FILE = ".project.json"


def main(argv):
    check = "--check" in argv
    try:
        with open(DATA_FILE) as f:
            data = json.load(f)
    except FileNotFoundError:
        print(f"setup-plane: no {DATA_FILE} here; run `pj init` to adopt this repo and link its board.", file=sys.stderr)
        return 1 if check else 0
    except json.JSONDecodeError as e:
        print(f"setup-plane: {DATA_FILE} is not valid JSON ({e}); nothing written.", file=sys.stderr)
        return 1 if check else 0

    provider = data.get("ticket_provider") if isinstance(data, dict) else None
    if not isinstance(provider, dict):
        provider = {}
    board = provider.get("board_id")
    if provider.get("type") == "plane" and board and board != "PLACEHOLDER":
        ident = provider.get("identifier") or "?"
        workspace = provider.get("workspace") or "?"
        print(f"Plane board linked in {DATA_FILE}: {workspace}/{ident} ({board}). Nothing to do.")
        return 0

    print(
        f"setup-plane: {DATA_FILE} has no linked Plane board. Run `pj init` to create or link it; "
        "this task no longer writes .plane.json.",
        file=sys.stderr,
    )
    return 1 if check else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
