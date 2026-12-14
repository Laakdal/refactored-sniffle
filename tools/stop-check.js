import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";

function parseStopHookActive(raw) {
  try {
    const input = JSON.parse(raw);
    return (
      typeof input === "object" &&
      input !== null &&
      input.stop_hook_active === true
    );
  } catch {
    return false;
  }
}

function readStdin() {
  try {
    return readFileSync(0, "utf8");
  } catch {
    return "";
  }
}

const stopHookActive = parseStopHookActive(readStdin());
const cwd = process.env.CLAUDE_PROJECT_DIR ?? process.cwd();

const status = spawnSync("git status --porcelain", {
  cwd,
  shell: true,
  encoding: "utf8",
});
if (status.status !== 0 || status.stdout.trim() === "") {
  process.exit(0);
}

const check = spawnSync("pnpm check", { cwd, shell: true, encoding: "utf8" });
if (check.status === 0) {
  process.exit(0);
}

if (stopHookActive) {
  process.stdout.write(
    JSON.stringify({
      systemMessage:
        "pnpm check still fails after one retry. Run it and read the output.",
    }),
  );
  process.exit(0);
}

process.stderr.write(
  `pnpm check failed. Fix it before you finish.\n${check.stdout}${check.stderr}`,
);
process.exit(2);
