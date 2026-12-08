# Test results

Real local runs, Node v24.22.1, 2026-12-08.

## Run 1

Command: `MAKEFUN_OUTPUT_DIR=/tmp/fresh-out node main.ts`

Output (stdout, exit 0):

```
Text one person 'I could use ten minutes of company today' because you are worth someone's time before you have good news.
```

`/tmp/fresh-out/entry.txt`: 122 bytes. Python check of the written file:
122 characters, 122 UTF-8 bytes, 1 full stop (one sentence), 1 line.

## Run 2 (final verification)

Command: `MAKEFUN_OUTPUT_DIR=/tmp/fresh-out2 node main.ts`

- Exit code 0, same line on stdout.
- `cmp /tmp/fresh-out2/entry.txt entry.txt` — identical to the repo
  `entry.txt` (122 bytes, no trailing newline).
- `.makefun/owner.json`: 58 bytes, valid JSON
  (`python3 -m json.tool` parses it), wallet
  `G9dDsodYieJBpsE5wBZS2drwBBRrRCF6ait6z7fhdod`.
- `README.md` contains 3 live make.fun badges (bounty, rank, reward).
- Package files: `.makefun/owner.json`, `LICENSE`, `README.md`,
  `entry.txt`, `main.ts`, `TEST_RESULTS.md`.

## Validation inside main.ts

The entrypoint rejects, before writing anything: length outside
1–280 characters, any line break, edge/only whitespace, double spaces,
anything other than exactly one sentence ending in a single full stop,
and any `!`, `?` or `;`. After writing, it reads `entry.txt` back and
fails if the round-trip differs from the line.
