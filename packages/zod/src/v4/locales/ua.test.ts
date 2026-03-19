import { describe, it, expect } from "vitest";
import subject from "./ua.js";
import uk from "./uk.js";

describe("ua locale (deprecated)", () => {
  it("should export a default function", () => {
    expect(typeof subject).toBe("function");
  });

  it("should return an object with a localeError property", () => {
    const result = subject();
    expect(result).toBeDefined();
    expect(result).toHaveProperty("localeError");
  });

  it("should return a localeError that is a function", () => {
    const result = subject();
    expect(typeof result.localeError).toBe("function");
  });

  it("should return the same structure as the uk locale", () => {
    const uaResult = subject();
    const ukResult = uk();
    expect(typeof uaResult.localeError).toBe(typeof ukResult.localeError);
  });

  it("should return a new object on each invocation", () => {
    const result1 = subject();
    const result2 = subject();
    expect(result1).not.toBe(result2);
  });
});