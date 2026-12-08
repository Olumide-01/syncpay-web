import { describe, expect, it } from "vitest";

import {
  SYNCPAY_MEMO_REGEX,
  STELLAR_MEMO_MAX_BYTES,
  buildSyncPayMemo,
  isValidSyncPayMemo,
  memoByteLength,
  syncpayMemoSchema,
  validateSyncPayMemo,
} from "./memo";

describe("SYNCPAY_MEMO_REGEX", () => {
  it("matches the documented MP:<code> format", () => {
    expect(SYNCPAY_MEMO_REGEX.test("MP:dinner-1a2b")).toBe(true);
    expect(SYNCPAY_MEMO_REGEX.test("MP:a")).toBe(true);
    expect(SYNCPAY_MEMO_REGEX.test("MP:UPPER_case-99")).toBe(true);
  });

  it("requires a non-empty code", () => {
    expect(SYNCPAY_MEMO_REGEX.test("MP:")).toBe(false);
  });

  it("rejects anything outside [A-Za-z0-9_-]", () => {
    for (const bad of [
      "MP:dinner 1a2b",
      "MP:dinner/1a2b",
      "MP:dinner.1a2b",
      "MP:dinner:1a2b",
      "MP:dinner\n",
      "MP:mp:dinner",
    ]) {
      expect(SYNCPAY_MEMO_REGEX.test(bad)).toBe(false);
    }
  });

  it("rejects a missing or wrong prefix", () => {
    expect(SYNCPAY_MEMO_REGEX.test("dinner-1a2b")).toBe(false);
    expect(SYNCPAY_MEMO_REGEX.test("mp:dinner-1a2b")).toBe(false);
    expect(SYNCPAY_MEMO_REGEX.test(" XP:dinner")).toBe(false);
  });
});

describe("validateSyncPayMemo", () => {
  it("accepts a well-formed memo and returns the short code", () => {
    const result = validateSyncPayMemo("MP:dinner-1a2b");
    expect(result.valid).toBe(true);
    expect(result.shortCode).toBe("dinner-1a2b");
    expect(result.byteLength).toBe(14);
    expect(result.error).toBeUndefined();
  });

  it("treats an absent memo as valid (it is optional)", () => {
    for (const empty of [null, undefined, "", "   "]) {
      const result = validateSyncPayMemo(empty);
      expect(result.valid).toBe(true);
      expect(result.byteLength).toBe(0);
    }
  });

  it("rejects an absent memo when required", () => {
    const result = validateSyncPayMemo(undefined, { required: true });
    expect(result.valid).toBe(false);
    expect(result.error).toMatch(/required/i);
  });

  it("tolerates surrounding whitespace from a paste", () => {
    const result = validateSyncPayMemo("  MP:dinner-1a2b\n");
    expect(result.valid).toBe(true);
    expect(result.shortCode).toBe("dinner-1a2b");
  });

  it("explains a missing prefix separately from bad characters", () => {
    expect(validateSyncPayMemo("dinner-1a2b").error).toMatch(/start with "MP:"/);
    expect(validateSyncPayMemo("MP:dinner 1a2b").error).toMatch(
      /letters, numbers, hyphens, and underscores/
    );
  });

  it("enforces the 28-byte Stellar limit", () => {
    const atLimit = `MP:${"a".repeat(25)}`;
    const overLimit = `MP:${"a".repeat(26)}`;

    expect(memoByteLength(atLimit)).toBe(STELLAR_MEMO_MAX_BYTES);
    expect(validateSyncPayMemo(atLimit).valid).toBe(true);

    const result = validateSyncPayMemo(overLimit);
    expect(result.valid).toBe(false);
    expect(result.error).toMatch(/29 bytes/);
    expect(result.error).toMatch(/28/);
  });

  it("counts bytes, not characters, for multi-byte input", () => {
    // 13 two-byte chars is only 16 characters — under a character cap — but
    // 29 bytes once encoded, which is what the Stellar ledger counts.
    const wide = `MP:${"é".repeat(13)}`;
    expect(wide.length).toBeLessThan(28);
    expect(memoByteLength(wide)).toBe(29);
    expect(validateSyncPayMemo(wide).error).toMatch(/29 bytes/);
  });

  it("always reports a byte length for a supplied memo", () => {
    expect(validateSyncPayMemo("nope").byteLength).toBe(4);
  });
});

describe("isValidSyncPayMemo", () => {
  it("mirrors validateSyncPayMemo", () => {
    expect(isValidSyncPayMemo("MP:dinner-1a2b")).toBe(true);
    expect(isValidSyncPayMemo("dinner-1a2b")).toBe(false);
    expect(isValidSyncPayMemo(null)).toBe(true);
  });
});

describe("buildSyncPayMemo", () => {
  it("prefixes a bare reconciliation code", () => {
    expect(buildSyncPayMemo("dinner-1a2b")).toBe("MP:dinner-1a2b");
  });

  it("returns null when the code cannot form a valid memo", () => {
    expect(buildSyncPayMemo("dinner 1a2b")).toBeNull();
    expect(buildSyncPayMemo("a".repeat(26))).toBeNull();
  });
});

describe("syncpayMemoSchema", () => {
  it("passes a valid memo through unchanged", () => {
    expect(syncpayMemoSchema.parse("MP:dinner-1a2b")).toBe("MP:dinner-1a2b");
  });

  it("trims and normalises an empty string to undefined", () => {
    expect(syncpayMemoSchema.parse("")).toBeUndefined();
    expect(syncpayMemoSchema.parse("   ")).toBeUndefined();
  });

  it("surfaces the same message the pure validator produces", () => {
    const result = syncpayMemoSchema.safeParse("dinner-1a2b");
    expect(result.success).toBe(false);
    expect(result.error?.issues[0].message).toBe(
      validateSyncPayMemo("dinner-1a2b").error
    );
  });

  it("rejects a malformed memo", () => {
    expect(syncpayMemoSchema.safeParse("MP:").success).toBe(false);
    expect(syncpayMemoSchema.safeParse("MP:dinner 1a2b").success).toBe(false);
  });
});
