import fc from "fast-check";
import { describe, expect, it } from "vitest";
import { computeSharesAmounts } from "../split";

const maxStroops = BigInt("9223372036854775807");

describe("proportional split rounding", () => {
  it("conserves the total and rounds each share within one stroop of its quota", () => {
    const weights = fc.array(fc.integer({ min: 0, max: 10000 }), {
      minLength: 1,
      maxLength: 100,
    }).filter((values) => values.some((value) => value > 0));

    fc.assert(fc.property(fc.bigInt({ min: 0n, max: maxStroops }), weights, (total, basisPoints) => {
      const shares = computeSharesAmounts(total, basisPoints.map((weight) => weight / 100));
      const denominator = BigInt(basisPoints.reduce((sum, weight) => sum + weight, 0));
      expect(shares).toHaveLength(basisPoints.length);
      expect(shares.reduce((sum, share) => sum + share, 0n)).toBe(total);
      shares.forEach((share, i) => {
        const numerator = total * BigInt(basisPoints[i]);
        expect(share >= numerator / denominator).toBe(true);
        expect(share <= (numerator + denominator - 1n) / denominator).toBe(true);
      });
    }), {
      examples: [
        [0n, [1, 2]],
        [1n, Array<number>(128).fill(1)],
        [maxStroops, [0, 1, 2, 3]],
      ],
    });
  });
});
