import { describe, expect, it } from "vitest";
import { hops, isOriginalOwner, lastOwner, matches } from "./claim";

describe("claimed owner", () => {
  it("matches only the last name", () => {
    expect(matches(["alice", "bob"], "bob")).toEqual({ matches: true });
    expect(matches(["alice", "bob"], "alice")).toEqual({ matches: false });
  });

  it("lastOwner is bob and hops is 1", () => {
    expect(lastOwner(["alice", "bob"])).toBe("bob");
    expect(hops(["alice", "bob"])).toBe(1);
    expect(hops(["alice"])).toBe(0);
    expect(isOriginalOwner(["alice"])).toBe(true);
    expect(isOriginalOwner(["alice", "bob"])).toBe(false);
  });
});
