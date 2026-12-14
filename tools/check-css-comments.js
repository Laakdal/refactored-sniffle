import { globSync, readFileSync } from "node:fs";

const offenders = globSync("app/**/*.css").flatMap((file) =>
  readFileSync(file, "utf8")
    .split("\n")
    .flatMap((line, index) =>
      line.includes("/*") ? [`${file}:${String(index + 1)}`] : [],
    ),
);

if (offenders.length > 0) {
  console.error(`Comments are not allowed in CSS:\n${offenders.join("\n")}`);
  process.exit(1);
}
