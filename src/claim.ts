/**
 * Whether a claimed account is the last owner in a list.
 * The list is an argument. History is not walked.
 */

const NAME = /^(?!.*\.\.)(?!\.)(?!.*\.$)[a-z1-5.]{1,12}$/;

export function matches(owners: readonly string[], claimed: string): { matches: boolean } {
  if (owners.length < 1 || owners.length > 12) throw new Error("pass 1 to 12 owners");
  if (!NAME.test(claimed)) throw new Error("claimed is not an account");
  for (const owner of owners) {
    if (!NAME.test(owner)) throw new Error(`${owner} is not an account`);
  }
  return { matches: owners[owners.length - 1] === claimed };
}

/** Last entry in the argument list. History is not walked. */
export function lastOwner(owners: readonly string[]): string {
  if (owners.length < 1 || owners.length > 12) throw new Error("pass 1 to 12 owners");
  for (const owner of owners) {
    if (!NAME.test(owner)) throw new Error(`${owner} is not an account`);
  }
  return owners[owners.length - 1];
}

/** Transfer hops implied by the list (length − 1). */
export function hops(owners: readonly string[]): number {
  if (owners.length < 1 || owners.length > 12) throw new Error("pass 1 to 12 owners");
  for (const owner of owners) {
    if (!NAME.test(owner)) throw new Error(`${owner} is not an account`);
  }
  return owners.length - 1;
}

/** True when the list has a single owner (no transfer hops). */
export function isOriginalOwner(owners: readonly string[]): boolean {
  return hops(owners) === 0;
}

/** True when claimed equals the last owner in the list. */
export function isClaimedOwner(owners: readonly string[], claimed: string): boolean {
  return matches(owners, claimed).matches;
}

/** True when the list implies at least one transfer hop. */
export function hasTransfers(owners: readonly string[]): boolean {
  return hops(owners) > 0;
}
