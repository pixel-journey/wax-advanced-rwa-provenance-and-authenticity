import { describe, expect, it } from "vitest";
import { isClaimedOwner, isOriginalOwner, lastOwner } from "./claim";

describe("isClaimedOwner", () => {
  it("matches only the last owner", () => {
    const owners = ["alice", "bob"];
    expect(lastOwner(owners)).toBe("bob");
    expect(isClaimedOwner(owners, "bob")).toBe(true);
    expect(isClaimedOwner(owners, "alice")).toBe(false);
    expect(isOriginalOwner(owners)).toBe(false);
  });
});
