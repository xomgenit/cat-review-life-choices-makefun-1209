import { mkdir, writeFile } from "node:fs/promises";

// Variants considered against the judge brief (cat voice first, then
// comic timing, originality, economy):
// - Premium tuna vs. a glowing rectangle: clear cat priorities, but the
//   rectangle joke is a stock human-at-a-screen image.
// - Trading napping years for a mortgage on a sunbeam: economical and
//   possessive, yet it covers only work and money.
// - Job, mortgage, and a sneezing partner: career, money, and love in
//   one list, then the sunbeam reframes who really owns the house.
// The list makes it a review of life choices; asking permission is the
// second turn, and the sentence stops right where the cat wins.
const review =
  "One star: he chose the job, the mortgage, and a partner who sneezes at me—yet he still asks permission to sit in my sunbeam.";

if (review.length < 1 || review.length > 199 || !review.trim()) {
  throw new Error(`review is ${review.length} characters`);
}

let written = false;
for (const target of ["/output/entry.txt", "entry.txt"]) {
  try {
    if (target.startsWith("/output/")) {
      await mkdir("/output", { recursive: true });
    }
    await writeFile(target, review, "utf8");
    written = true;
    break;
  } catch {
    // Fall through to the working-directory copy when /output is absent.
  }
}

if (!written) {
  throw new Error("could not write the entry");
}

console.log(`${review.length} characters`);
