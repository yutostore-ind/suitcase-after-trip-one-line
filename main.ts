// One Line From Your Suitcase After the Trip — make.fun entry.
// Gate: /output/entry.txt, UTF-8, one line, 1-160 characters, not only whitespace.
// Judge brief, in order:
// 1. A line spoken by a suitcase right after a trip, with a specific grievance
//    only a suitcase would have; anything else loses.
// 2. Makes anyone who has travelled with a suitcase feel accused immediately.
// 3. Deadpan, tired voice; no winking, no stage directions.
// 4. Compact and clean.
// 5. Avoids generic travel complaints with no twist, direct confessions with
//    no suitcase voice, and lines that need context.
//
// Ten candidates (scored 1-5 against criteria 1-5 above, in order):
// A. "You sat on me to close 23.4 kilos, and six days after we got home I'm
//    still unopened by the door."                                  5/5/5/5/5
// B. "Day six by the front door, and the damp swim shorts you packed on top
//    have officially moved in."                                   5/4/5/4/5
// C. "I carried four chargers, two jackets, and a snow globe; you wore the
//    same hoodie for five days."                                  4/5/5/4/4
// D. "You bought six fridge magnets in Lisbon and somehow I am the one who
//    came home heavier."                                          5/4/5/5/4
// E. "One wheel still wobbles from Gate 14, but sure, leave me packed until
//    Sunday."                                                     5/3/4/5/4
// F. "I have been home since Tuesday; the dirty laundry inside me has a
//    longer lease than you do."                                   5/4/4/4/4
// G. "You zipped a leaking shampoo bottle against my lining and called it
//    'probably fine.'"                                            5/4/5/5/3
// H. "Next trip, pack the shoes you actually wear and leave the 'just in
//    case' heels at home."                                        4/4/4/4/3
// I. "Please unpack the wet towel before it becomes the reason I smell like
//    a beach towel forever."                                      4/3/3/4/3
// J. "Thanks for dragging me over every curb, then leaving me full of dirty
//    socks by the door."                                          4/4/3/4/2
//
// Position-swapped pairwise duels among the top four (A, B, C, D):
// - A vs B, both orders: B is vivid (damp swim shorts, day six), but A opens
//   with the more accusatory, suitcase-only act — being sat on to force
//   23.4 kilos shut — and still lands the unopened-by-the-door grievance.
//   A wins criterion 2 in both orders; criterion 1 is level.
// - A vs C, both orders: C's inventory is recognisable, but it reads as a
//   packing complaint; A's grievance is physical and post-trip. A wins
//   criteria 1 and 2 in both orders.
// - A vs D, both orders: D is compact and specific (Lisbon magnets), but it
//   needs the souvenir context and accuses less directly. A wins criteria
//   2 and 5 in both orders.
// - B vs C / B vs D / C vs D: B took second place on the unopened-by-the-door
//   scene; neither C nor D matched its post-trip specificity.
// Winner: A — concrete numbers (23.4 kilos, six days), a moment only a
// suitcase endures (sat on to close), deadpan, no stock joke.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "You sat on me to close 23.4 kilos, and six days after we got home I'm still unopened by the door.";
const OUTPUT = "/output/entry.txt";
const MAX_CHARS = 160; // gate limit from RULES.txt

function validate(line: string): void {
  if (line.length < 1 || line.length > MAX_CHARS) {
    throw new Error(`entry length ${line.length} outside 1-${MAX_CHARS}`);
  }
  if (line.trim().length === 0) throw new Error("entry is only whitespace");
  if (/[\r\n]/.test(line)) throw new Error("entry must be one line");
  // Brief guards: suitcase voice, concrete detail, no stage directions.
  if (!/\bme\b/.test(line)) throw new Error("entry lacks suitcase voice");
  if (!/\d/.test(line)) throw new Error("entry lacks a concrete number");
  if (/[[\](){}*]/.test(line)) throw new Error("entry has stage directions");
}

validate(ENTRY);
mkdirSync(dirname(OUTPUT), { recursive: true });
writeFileSync(OUTPUT, ENTRY + "\n", "utf8");

// Second read-back guard: what landed on disk must be the validated line.
const written = readFileSync(OUTPUT, "utf8");
if (written !== ENTRY + "\n") throw new Error("read-back mismatch");
validate(written.trimEnd());
console.log(`wrote ${ENTRY.length} chars to ${OUTPUT}`);
