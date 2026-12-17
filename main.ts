// Grandma's Funniest One-Liner — a text she would send, max 120 chars.
// Angle: the glasses hunt is the setup everyone knows; the twist is
// that grandma weaponises the better eyesight instantly.

import { mkdirSync, writeFileSync } from "node:fs";

class GrandmaText {
  private readonly hunt = "Put my glasses on to find my glasses,";
  private readonly find = "found yours instead,";
  private readonly verdict = "so now I can see exactly why you're still single, sweetheart.";

  compose(): string {
    return [this.hunt, this.find, this.verdict].join(" ");
  }
}

const text = new GrandmaText().compose();
if (text.length > 120) throw new Error(`too long: ${text.length}`);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
console.log(text.length, text);
