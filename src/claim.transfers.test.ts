import { describe, expect, it } from "vitest";
import { hasTransfers, hops, isOriginalOwner } from "./claim";

describe("hasTransfers", () => {
  it("is false for a single owner and true after a hop", () => {
    expect(hops(["alice"])).toBe(0);
    expect(hasTransfers(["alice"])).toBe(false);
    expect(isOriginalOwner(["alice"])).toBe(true);
    expect(hops(["alice", "bob"])).toBe(1);
    expect(hasTransfers(["alice", "bob"])).toBe(true);
  });
});
