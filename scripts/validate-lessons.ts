import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { lessonFileSchema, moduleSchema } from "../src/lib/schemas/lesson";

const directory = "src/data/lessons";
const files = readdirSync(directory, { recursive: true, encoding: "utf8" })
  .filter(file => /\.json$/i.test(file)).sort();
let steps = 0;

function fail(file: string, message: string) {
  console.error(`${join(directory, file)}: ${message}`);
  process.exitCode = 1;
}

for (const file of files) {
  try {
    const data: unknown = JSON.parse(readFileSync(join(directory, file), "utf8"));
    const result = lessonFileSchema.safeParse(data);
    if (!result.success) {
      for (const issue of result.error.issues) {
        fail(file, `${issue.path.join(".") || "root"}: ${issue.message}`);
      }
      continue;
    }
    const [intro, challenge] = result.data;
    if (file !== intro.module + ".json") fail(file, "Filename must match the module.");
    steps += intro.steps.length + challenge.steps.length;
  } catch (error) {
    fail(file, error instanceof Error ? error.message : String(error));
  }
}

for (const id of moduleSchema.options) {
  if (!files.includes(id + ".json")) fail(id + ".json", "Missing module file.");
}
if (!process.exitCode) console.log(`Validated ${files.length} files, ${steps} bilingual steps.`);
