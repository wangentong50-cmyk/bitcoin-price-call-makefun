// Bitcoin Price Call: One Number, One Case — make.fun entry.
// Priced off the live market on 2026-12-05 ~09:15 CST: BTC ~$44,500–
// $45,200 after the panic flush to $42,000 on AI-encryption fears
// (down ~15% in 24h, Dec 4 close $52,190). Target: the price at
// 21:00 WIB (14:00 UTC) on 5 December 2026. Call: $46,800 — a modest
// relief bounce as exhausted sellers meet dip buyers defending the
// $42,000 low; below $42,000 the call is wrong.
// Revision (review pass): re-checked the 280-char gate locally — 260 chars,
// one number plus reasoning, entry text unchanged.
// Writes one original BTC forecast to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  `Bitcoin trades at $46,800 at 21:00 WIB on 5 December. After the panic flush to $42,000 on AI-encryption fears, sellers are exhausted, the bounce reclaimed $45,000, and dip buyers defend the low — a relief rally, not a reversal; below $42,000 the call is wrong.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
console.log(LINE);
// Entry written: one clear number plus reasoning, UTF-8, inside the 280-char gate.
