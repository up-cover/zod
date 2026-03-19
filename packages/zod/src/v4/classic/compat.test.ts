import { describe, it, expect } from "vitest";
import * as subject from "./compat.js";
import * as core from "../core/index.js";

describe("compat", () => {
  describe("ZodIssueCode", () => {
    it("should be defined", () => {
      expect(subject.ZodIssueCode).toBeDefined();
    });

    it("should have invalid_type mapped to 'invalid_type'", () => {
      expect(subject.ZodIssueCode.invalid_type).toBe("invalid_type");
    });

    it("should have too_big mapped to 'too_big'", () => {
      expect(subject.ZodIssueCode.too_big).toBe("too_big");
    });

    it("should have too_small mapped to 'too_small'", () => {
      expect(subject.ZodIssueCode.too_small).toBe("too_small");
    });

    it("should have invalid_format mapped to 'invalid_format'", () => {
      expect(subject.ZodIssueCode.invalid_format).toBe("invalid_format");
    });

    it("should have not_multiple_of mapped to 'not_multiple_of'", () => {
      expect(subject.ZodIssueCode.not_multiple_of).toBe("not_multiple_of");
    });

    it("should have unrecognized_keys mapped to 'unrecognized_keys'", () => {
      expect(subject.ZodIssueCode.unrecognized_keys).toBe("unrecognized_keys");
    });

    it("should have invalid_union mapped to 'invalid_union'", () => {
      expect(subject.ZodIssueCode.invalid_union).toBe("invalid_union");
    });

    it("should have invalid_key mapped to 'invalid_key'", () => {
      expect(subject.ZodIssueCode.invalid_key).toBe("invalid_key");
    });

    it("should have invalid_element mapped to 'invalid_element'", () => {
      expect(subject.ZodIssueCode.invalid_element).toBe("invalid_element");
    });

    it("should have invalid_value mapped to 'invalid_value'", () => {
      expect(subject.ZodIssueCode.invalid_value).toBe("invalid_value");
    });

    it("should have custom mapped to 'custom'", () => {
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

    it("should be an empty enum (object with no own enumerable string keys that map to strings)", () => {
      const keys = Object.keys(subject.ZodFirstPartyTypeKind);
      expect(keys).toHaveLength(0);
    });
  });

  describe("setErrorMap", () => {
    it("should be a function", () => {
      expect(typeof subject.setErrorMap).toBe("function");
    });

    it("should set the error map via core.config", () => {
      const originalConfig = core.config();
      const originalErrorMap = originalConfig.customError;

      const customMap: core.$ZodErrorMap = (_issue) => {
        return "custom error";
      };

      subject.setErrorMap(customMap);
      const updatedConfig = core.config();
      expect(updatedConfig.customError).toBe(customMap);

      // Restore original
      core.config({ customError: originalErrorMap });
    });
  });

  describe("getErrorMap", () => {
    it("should be a function", () => {
      expect(typeof subject.getErrorMap).toBe("function");
    });

    it("should return undefined when no custom error map is set", () => {
      const originalConfig = core.config();
      const originalErrorMap = originalConfig.customError;

      core.config({ customError: undefined });
      const result = subject.getErrorMap();
      expect(result).toBeUndefined();

      // Restore original
      core.config({ customError: originalErrorMap });
    });

    it("should return the error map that was set via setErrorMap", () => {
      const originalConfig = core.config();
      const originalErrorMap = originalConfig.customError;

      const customMap: core.$ZodErrorMap = (_issue) => {
        return "test error";
      };

      subject.setErrorMap(customMap);
      const result = subject.getErrorMap();
      expect(result).toBe(customMap);

      // Restore original
      core.config({ customError: originalErrorMap });
    });
  });

  describe("config re-export", () => {
    it("should be defined", () => {
      expect(subject.config).toBeDefined();
    });

    it("should be the same function as core.config", () => {
      expect(subject.config).toBe(core.config);
    });

    it("should return a config object when called with no arguments", () => {
      const result = subject.config();
      expect(result).toBeDefined();
      expect(typeof result).toBe("object");
    });
  });
});