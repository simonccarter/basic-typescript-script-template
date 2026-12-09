import { describe, expect, it } from "vitest";
import { add, asyncAdd } from "./index.ts";

describe("index", () => {
  describe("add", () => {
  it("add returns the sum of two numbers", () => {
    expect(add(1, 2)).toBe(3);
  });
  })

  describe("asyncAdd", () => {
    it("asyncAdd returns the sum of two numbers", async () => {
      expect(await asyncAdd(1, 2)).toBe(3);
    });
  })
});
