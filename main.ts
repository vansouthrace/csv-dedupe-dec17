import fs from 'node:fs';

// The entry is a complete Node program (main.mjs) for the CSV dedupe sprint:
// single-pass Buffer scan + Set, first occurrence wins, header kept once.
const entry = String.raw`import fs from 'node:fs';
import path from 'node:path';

// Dedupe exact duplicate data rows, keeping the first occurrence and the
// original order. The header line is written once, unchanged. Rows are
// compared as whole lines; CRLF is normalized to LF on output; a single
// trailing empty line (final newline) is ignored. Bytes are preserved
// 1:1 via latin1 so no encoding can corrupt a row.
function dedupe(input, output) {
  const buf = fs.readFileSync(input);
  if (buf.length === 0) {
    fs.writeFileSync(output, '');
    return;
  }
  const seen = new Set();
  const out = [];
  let start = 0;
  let header = true;
  while (start < buf.length) {
    let end = buf.indexOf(10, start); // '\n'
    if (end === -1) end = buf.length;
    let lineEnd = end;
    if (lineEnd > start && buf[lineEnd - 1] === 13) lineEnd--; // strip '\r'
    const line = buf.toString('latin1', start, lineEnd);
    if (header) {
      out.push(line);
      header = false;
    } else if (!seen.has(line)) {
      seen.add(line);
      out.push(line);
    }
    start = end + 1;
  }
  fs.writeFileSync(output, out.join('\n') + '\n', 'latin1');
}

fs.mkdirSync('/output', { recursive: true });
const arg = process.argv[2];
if (arg) {
  const id = path.basename(arg).replace(/\.in$/, '');
  dedupe('/input/' + id + '.in', '/output/' + id + '.out');
} else if (fs.existsSync('/input')) {
  for (const name of fs.readdirSync('/input')) {
    if (name.endsWith('.in')) {
      dedupe('/input/' + name, '/output/' + name.slice(0, -3) + '.out');
    }
  }
}
`;

fs.mkdirSync('/output', { recursive: true });
fs.writeFileSync('/output/entry.txt', entry);
console.log('Wrote /output/entry.txt:', entry.length, 'characters of main.mjs');
