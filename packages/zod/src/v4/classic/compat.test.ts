import { describe, it, expect } from "vitest";
import * as subject from "./compat.js";
import * as core from "../core/index.js";

describe("compat", () => {
  describe("ZodIssueCode", () => {
    it("should be defined", () => {
      expect(subject.ZodIssueCode).toBeDefined();
    });

    it("should have invalid_type", () => {
      expect(subject.ZodIssueCode.invalid_type).toBe("invalid_type");
    });

    it("should have too_big", () => {
      expect(subject.ZodIssueCode.too_big).toBe("too_big");
    });

    it("should have too_small", () => {
      expect(subject.ZodIssueCode.too_small).toBe("too_small");
    });

    it("should have invalid_format", () => {
      expect(subject.ZodIssueCode.invalid_format).toBe("invalid_format");
    });

    it("should have not_multiple_of", () => {
      expect(subject.ZodIssueCode.not_multiple_of).toBe("not_multiple_of");
    });

    it("should have unrecognized_keys", () => {
      expect(subject.ZodIssueCode.unrecognized_keys).toBe("unrecognized_keys");
    });

    it("should have invalid_union", () => {
      expect(subject.ZodIssueCode.invalid_union).toBe("invalid_union");
    });

    it("should have invalid_key", () => {
      expect(subject.ZodIssueCode.invalid_key).toBe("invalid_key");
    });

    it("should have invalid_element", () => {
      expect(subject.ZodIssueCode.invalid_element).toBe("invalid_element");
    });

    it("should have invalid_value", () => {
      expect(subject.ZodIssueCode.invalid_value).toBe("invalid_value");
    });

    it("should have custom", () => {
      expect(subject.ZodIssueCode.custom).toBe("custom");
    });

    it("should contain exactly 11 keys", () => {
      expect(Object.keys(subject.ZodIssueCode)).toHaveLength(11);
    });
  });

  describe("ZodFirstPartyTypeKind", () => {
    it("should be defined", () => {
      expect(subject.ZodFirstPartyTypeKind).toBeDefined();
    });

    it("should be an empty enum (object)", () => {
      expect(typeof subject.ZodFirstPartyTypeKind).toBe("object");
      expect(Object.keys(subject.ZodFirstPartyTypeKind)).toHaveLength(0);
    });
  });

  describe("setErrorMap", () => {
    it("should be a function", () => {
      expect(typeof subject.setErrorMap).toBe("function");
    });

    it("should set the error map via core.config", () => {
      const originalConfig = core.config();
      const originalMap = originalConfig.customError;

      const customMap: core.$ZodErrorMap = (_issue) => {
        return "custom error";
      };

      subject.setErrorMap(customMap);

      const updatedConfig = core.config();
      expect(updatedConfig.customError).toBe(customMap);

      // Restore original
      core.config({ customError: originalMap });
    });

    it("should return undefined", () => {
      const result = subject.setErrorMap((_issue) => "test");
      expect(result).toBeUndefined();

      // Restore
      core.config({ customError: undefined });
    });
  });

  describe("getErrorMap", () => {
    it("should be a function", () => {
      expect(typeof subject.getErrorMap).toBe("function");
    });

    it("should return undefined when no custom error map is set", () => {
      const originalConfig = core.config();
      const originalMap = originalConfig.customError;

      core.config({ customError: undefined });
      const result = subject.getErrorMap();
      expect(result).toBeUndefined();

      // Restore original
      core.config({ customError: originalMap });
    });

    it("should return the error map after it has been set", () => {
      const originalConfig = core.config();
      const originalMap = originalConfig.customError;

      const customMap: core.$ZodErrorMap = (_issue) => "custom";
      subject.setErrorMap(customMap);

      const result = subject.getErrorMap();
      expect(result).toBe(customMap);

      // Restore original
      core.config({ customError: originalMap });
    });
  });

  describe("config re-export", () => {
    it("should be defined and be a function", () => {
      expect(subject.config).toBeDefined();
      expect(typeof subject.config).toBe("function");
    });

    it("should be the same reference as core.config", () => {
      expect(subject.config).toBe(core.config);
    });

    it("should return config object when called with no arguments", () => {
      const result = subject.config();
      expect(result).toBeDefined();
      expect(typeof result).toBe("object");
    });
  });

  describe("setErrorMap and getErrorMap roundtrip", () => {
    it("should allow setting and getting the same error map", () => {
      const originalMap = subject.getErrorMap();

      const map1: core.$ZodErrorMap = (_issue) => "error1";
      subject.setErrorMap(map1);
      expect(subject.getErrorMap()).toBe(map1);

      const map2: core.$ZodErrorMap = (_issue) => "error2";
      subject.setErrorMap(map2);
      expect(subject.getErrorMap()).toBe(map2);

      // Restore
      core.config({ customError: originalMap });
    });
  });
});