// main.ts — "Monday Morning Punchlines" (make.fun).
//
// A tiny punchline forge: it keeps a shortlist of hand-written Monday
// jokes, rates each one against the judge's own brief (Monday-ness first,
// then a landing punchline, surprise, economy, freshness), and writes the
// winner to /output/entry.txt. The gate is 1–200 characters of UTF-8 text.
//
// Run locally:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// The grader sandbox runs it with no env var and writes /output/entry.txt.
// Node 22+, no dependencies.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Every candidate is one self-contained joke: a mundane Monday setup
// plus a second actor (bed, alarm, coffee) behaving like a person.
type Joke = {
  line: string;
  twist: string; // the word or phrase that carries the turn
};

const SHORTLIST: Joke[] = [
  {
    line: "My bed filed for custody of me on Monday morning. The judge was my alarm clock, and it ruled in favour of the snooze button.",
    twist: "custody",
  },
  {
    line: "Monday morning: my coffee asked for a promotion, my pillow asked for overtime, and my alarm just asked why I'm still here.",
    twist: "promotion",
  },
  {
    line: "I set five alarms for Monday. They held a meeting, voted me out, and let the snooze button run the morning.",
    twist: "voted me out",
  },
  {
    line: "My Monday alarm doesn't ring, it opens negotiations. I offer five more minutes; it counters with a meeting at nine.",
    twist: "negotiations",
  },
  {
    line: "Monday is the only day my toothbrush judges me — it knows I brushed at 2 a.m. and still showed up late.",
    twist: "judges me",
  },
];

// Phrases the judge has heard a thousand times. Any joke carrying one
// loses freshness points; a joke carrying two is out of the running.
const TIRED_PHRASES = [
  "i hate mondays",
  "weekend is over",
  "back to the grind",
  "monday blues",
  "case of the mondays",
  "here we go again",
];

// Words that put a second, non-human actor on stage — the surprise engine.
const STAGE_ACTORS = ["bed", "alarm", "coffee", "pillow", "toothbrush", "snooze"];

function rateJoke(joke: Joke): number {
  const lower = joke.line.toLowerCase();
  let score = 0;
  // 1. About Monday mornings, said out loud, not implied.
  if (lower.includes("monday")) score += 30;
  if (/\bmorning\b/.test(lower)) score += 10;
  // 2. The punchline lands: the twist phrase actually appears in the line.
  if (lower.includes(joke.twist.toLowerCase())) score += 25;
  // 3. Surprise: a household object acts like a person with a job.
  const actors = STAGE_ACTORS.filter((a) => lower.includes(a));
  score += Math.min(actors.length, 3) * 8;
  // 3b. The kicker lands last: the final clause hands the last word to
  //     one of the stage actors, so the joke ends on its punchline.
  const tail = lower.slice(-40);
  if (actors.some((a) => tail.includes(a))) score += 6;
  // 4. Economy: every word works. Sweet spot is 90–160 chars; padding
  //    past 180 or a stub under 60 both cost points.
  if (joke.line.length >= 90 && joke.line.length <= 160) score += 15;
  else if (joke.line.length > 180) score -= 10;
  else if (joke.line.length < 60) score -= 10;
  // 5. Freshness: dock for each tired phrase; two tired phrases disqualify.
  const tired = TIRED_PHRASES.filter((p) => lower.includes(p)).length;
  score -= tired * 20;
  if (tired >= 2) return -1;
  return score;
}

function forge(): Joke {
  let winner = SHORTLIST[0];
  let best = rateJoke(winner);
  for (const joke of SHORTLIST.slice(1)) {
    const s = rateJoke(joke);
    // Shorter wins a tie: the judge's own tie-break prefers fewer bytes.
    if (s > best || (s === best && joke.line.length < winner.line.length)) {
      winner = joke;
      best = s;
    }
  }
  console.log(
    `ratings: ${SHORTLIST.map((j) => rateJoke(j)).join(", ")} — winner ${best}`,
  );
  return winner;
}

function main(): void {
  const picked = forge();
  const line = picked.line;
  // Sealed gate: 1–200 characters, not only whitespace.
  if (line.length < 1 || line.length > 200 || line.trim().length === 0) {
    throw new Error(`picked joke fails the gate at ${line.length} chars: ${line}`);
  }
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, line, "utf8");
  // Read back: only report success when disk matches the pick exactly.
  const back = readFileSync(target, "utf8");
  if (back !== line) {
    throw new Error(`entry.txt mismatch: ${back.length} chars read back`);
  }
  console.log(`wrote ${line.length} chars to ${target}: ${line}`);
}

main();
