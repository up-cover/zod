import { describe, it, expect } from "vitest";
import * as subject from "./compat.js";
import * as core from "../core/index.js";

describe("compat", () => {
  describe("ZodIssueCode", () => {
    it("should be defined", () => {
      expect(subject.ZodIssueCode).toBeDefined();
    });

    it("should have invalid_type code", () => {
      expect(subject.ZodIssueCode.invalid_type).toBe("invalid_type");
    });

    it("should have too_big code", () => {
      expect(subject.ZodIssueCode.too_big).toBe("too_big");
    });

    it("should have too_small code", () => {
      expect(subject.ZodIssueCode.too_small).toBe("too_small");
    });

    it("should have invalid_format code", () => {
      expect(subject.ZodIssueCode.invalid_format).toBe("invalid_format");
    });

    it("should have not_multiple_of code", () => {
      expect(subject.ZodIssueCode.not_multiple_of).toBe("not_multiple_of");
    });

    it("should have unrecognized_keys code", () => {
      expect(subject.ZodIssueCode.unrecognized_keys).toBe("unrecognized_keys");
    });

    it("should have invalid_union code", () => {
      expect(subject.ZodIssueCode.invalid_union).toBe("invalid_union");
    });

    it("should have invalid_key code", () => {
      expect(subject.ZodIssueCode.invalid_key).toBe("invalid_key");
    });

    it("should have invalid_element code", () => {
      expect(subject.ZodIssueCode.invalid_element).toBe("invalid_element");
    });

    it("should have invalid_value code", () => {
      expect(subject.ZodIssueCode.invalid_value).toBe("invalid_value");
    });

    it("should have custom code", () => {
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

    it("should be an empty enum (object with no enumerable string keys)", () => {
      const keys = Object.keys(subject.ZodFirstPartyTypeKind);
      expect(keys).toHaveLength(0);
    });

    it("should be of type object", () => {
      expect(typeof subject.ZodFirstPartyTypeKind).toBe("object");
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

      core.config({ customError: originalErrorMap });
    });

    it("should return undefined", () => {
      const result = subject.setErrorMap((_issue) => "test");
      expect(result).toBeUndefined();

      core.config({ customError: undefined });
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

      core.config({ customError: originalErrorMap });
    });

    it("should return the error map that was set via setErrorMap", () => {
      const originalConfig = core.config();
      const originalErrorMap = originalConfig.customError;

      const customMap: core.$ZodErrorMap = (_issue) => "my error";
      subject.setErrorMap(customMap);

      const result = subject.getErrorMap();
      expect(result).toBe(customMap);

      core.config({ customError: originalErrorMap });
    });
  });

  describe("config re-export", () => {
    it("should be defined", () => {
      expect(subject.config).toBeDefined();
    });

    it("should be a function", () => {
      expect(typeof subject.config).toBe("function");
    });

    it("should be the same as core.config", () => {
      expect(subject.config).toBe(core.config);
    });

    it("should return configuration when called without arguments", () => {
      const result = subject.config();
      expect(result).toBeDefined();
      expect(typeof result).toBe("object");
    });
  });

  describe("setErrorMap and getErrorMap roundtrip", () => {
    it("should roundtrip a custom error map", () => {
      const originalErrorMap = subject.getErrorMap();

      const myMap: core.$ZodErrorMap = (_issue) => "roundtrip error";
      subject.setErrorMap(myMap);
      expect(subject.getErrorMap()).toBe(myMap);

      const anotherMap: core.$ZodErrorMap = (_issue) => "another error";
      subject.setErrorMap(anotherMap);
      expect(subject.getErrorMap()).toBe(anotherMap);

      core.config({ customError: originalErrorMap });
    });
  });
});