import { expect, test } from "vitest";

import { greet } from "./greet.ts";

test("greets the given name", () => {
  expect(greet("world")).toBe("Hello, world.");
});
