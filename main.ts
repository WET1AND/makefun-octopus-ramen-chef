// Staging: a focused octopus chef behind a packed late-night ramen counter,
// wearing a crisp white headband tied tight above two determined eyes.
// Eight arms divide the work without a wasted motion: one lifts a nest of
// noodles from a boiling pot, another lowers a soft-boiled egg into a bowl
// with chopsticks, others slide finished bowls down the counter and wipe steam.
// Warm paper-lantern light washes the wood, while delighted customers lean in
// with raised spoons and bright faces along the near edge of the frame.
// Joke: the kitchen is running at full tilt with a single chef who has exactly
// the right number of limbs for the job, treating culinary chaos as calm routine.
// The punch is the deadpan competence — no panic, no ticket rail, no excuse,
// just eight coordinated arms and a steady stream of perfect ramen.
// Thumbnail read: one central round head with a high-contrast white headband
// anchors the image; radiating tentacles create an unmistakable starburst
// silhouette, and orange lantern glow separates chef from counter and crowd.
// Rising steam and lifted-noodle gestures read as motion even at 64px square,
// so the busy-counter story survives shrinking without a single caption.
// No-text check: the 1024x1024 square has no menu boards, no signage, no
// lettering, no numerals, and no watermark; every cue is purely visual.
// Output contract: read ./image.jpg next to this file, reject empty or
// over-1048576-byte payloads, mkdirSync("/output", { recursive: true }),
// write the bytes verbatim to /output/entry.png, and log the byte count.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const MAX_BYTES = 1048576;
const image = readFileSync(new URL("./image.jpg", import.meta.url));
if (image.length === 0) {
  throw new Error("image.jpg is empty");
}
if (image.length > MAX_BYTES) {
  throw new Error(`image.jpg is ${image.length} bytes, over the ${MAX_BYTES}-byte limit`);
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.png", image);
console.log(`octopus: wrote /output/entry.png (${image.length} bytes)`);
