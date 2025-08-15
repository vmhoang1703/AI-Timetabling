import { describe, it, expect } from "vitest";
import { useCountStore } from "../src/store/countStore";

describe("Count Store", () => {
  it("should have initial count of 0", () => {
    expect(useCountStore.getState().count).toBe(0);
  });

  it("should set count to a specific value", () => {
    useCountStore.getState().setCount(5);
    expect(useCountStore.getState().count).toBe(5);
  });

  it("should update count multiple times", () => {
    useCountStore.getState().setCount(10);
    expect(useCountStore.getState().count).toBe(10);
    useCountStore.getState().setCount(-3);
    expect(useCountStore.getState().count).toBe(-3);
  });
});
