import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "$43,800 — BTC held $42,900 twice this week while spot ETF inflows flipped positive again, so buyers keep defending every dip toward $44,500.";

function validate(text: string): void {
  if (!text.trim()) throw new Error("call must not be empty");
  if (text.includes("\n")) throw new Error("call must be a single line");
  if (!/^\$\d[\d,]*\s—\s/.test(text))
    throw new Error("call must start with one exact price, then an em dash");
}

const out = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
validate(LINE);
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, LINE + "\n");
