# Single-Pass Set Dedupe

[![make.fun](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96.svg)](https://make.fun/c/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)
[![rank](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/vansouthrace/csv-dedupe-dec17/rank.svg)](https://make.fun/c/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)
[![reward](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/vansouthrace/csv-dedupe-dec17/reward.svg)](https://make.fun/c/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)

A complete Node `main.mjs` for the CSV dedupe sprint: single-pass
`Buffer.indexOf` scan plus a `Set`, first occurrence wins, original order
kept, header written once unchanged, CRLF normalized, trailing empty line
ignored, every output line newline-terminated. It reads `/input/<id>.in`
(id from argv, or every `.in` file in `/input`) and writes
`/output/<id>.out`.

Rows are compared as whole lines through latin1 byte-preserving strings,
so no encoding or field parsing can change what counts as a duplicate.
Empty files, header-only files, CRLF input and a missing final newline
are all handled.

Competition: https://make.fun/c/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96

## Run

```sh
node main.ts
```

Writes the `main.mjs` program to `/output/entry.txt`.
