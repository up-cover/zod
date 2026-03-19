import { describe, it, expect } from "vitest";
import * as subject from "./kh.js";
import km from "./km.js";

describe("kh locale (deprecated)", () => {
  it("should have a default export that is a function", () => {
    expect(typeof subject.default).toBe("function");
  });

  it("should return an object with a localeError property when called", () => {
    const result = subject.default();
    expect(result).toBeDefined();
    expect(typeof result).toBe("object");
    expect(result.localeError).toBeDefined();
    expect(typeof result.localeError).toBe("function");
  });

  it("should return the same structure as km()", () => {
    const khResult = subject.default();
    const kmResult = km();
    expect(typeof khResult.localeError).toBe(typeof kmResult.localeError);
  });

  it("should return a new object each time it is called", () => {
    const result1 = subject.default();
    const result2 = subject.default();
    expect(result1).not.toBe(result2);
  });

  it("should have localeError that is a function matching km localeError", () => {
    const khResult = subject.default();
    const kmResult = km();
    expect(khResult.localeError.length).toBe(kmResult.localeError.length);
  });
});