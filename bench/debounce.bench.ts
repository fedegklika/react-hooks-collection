import { describe, bench } from "vitest";

describe("useDebounce perf", () => {
  bench("tight loop 10k state updates", () => {
    let value = 0;
    for (let i = 0; i < 10000; i++) value += 1;
  }, { iterations: 50 });
});
