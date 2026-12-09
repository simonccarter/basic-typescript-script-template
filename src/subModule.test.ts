import { describe, expect, it } from "vitest";
import { subtract } from "./subModule.ts";

describe("subtract", () => {
  it("subtract returns the difference of two numbers", () => {
    expect(subtract(1, 2)).toBe(-1);
  });
});