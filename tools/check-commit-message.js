import { readFileSync } from "node:fs";

const TYPE_PREFIX = /^[a-z]+(\([^)]*\))?!?:\s/i;

function readMessage([flag, path, ...rest]) {
  if (flag === "--file" && path !== undefined) {
    return readFileSync(path, "utf8");
  }
  return [flag, path, ...rest].filter((part) => part !== undefined).join(" ");
}

const lines = readMessage(process.argv.slice(2))
  .split("\n")
  .filter((line) => line.trim() !== "" && !line.startsWith("#"));
const subject = lines[0] ?? "";

const problems = [
  lines.length === 1 ? null : "Write the message as exactly one line.",
  TYPE_PREFIX.test(subject)
    ? `Start with a plain sentence, without a type prefix: "${subject}"`
    : null,
].filter((problem) => problem !== null);

if (problems.length > 0) {
  console.error(problems.join("\n"));
  process.exit(1);
}
