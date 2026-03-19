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

    it("should be an empty enum (object with no meaningful keys)", () => {
      const keys = Object.keys(subject.ZodFirstPartyTypeKind);
      expect(keys).toHaveLength(0);
    });

    it("should be typeof object", () => {
      expect(typeof subject.ZodFirstPartyTypeKind).toBe("object");
    });
  });

  describe("setErrorMap", () => {
    it("should be a function", () => {
      expect(typeof subject.setErrorMap).toBe("function");
    });

    it("should set the error map via core.config", () => {
      const customMap: core.$ZodErrorMap = (_issue) => {
        return "custom error";
      };
      subject.setErrorMap(customMap);
      const currentConfig = subject.config();
      expect(currentConfig.customError).toBe(customMap);
    });

    it("should return undefined", () => {
      const result = subject.setErrorMap((_issue) => "test");
      expect(result).toBeUndefined();
    });

    it("should overwrite a previously set error map", () => {
      const map1: core.$ZodErrorMap = (_issue) => "first";
      const map2: core.$ZodErrorMap = (_issue) => "second";
      subject.setErrorMap(map1);
      expect(subject.config().customError).toBe(map1);
      subject.setErrorMap(map2);
      expect(subject.config().customError).toBe(map2);
    });
  });

  describe("getErrorMap", () => {
    it("should be a function", () => {
      expect(typeof subject.getErrorMap).toBe("function");
    });

    it("should return the currently set error map", () => {
      const customMap: core.$ZodErrorMap = (_issue) => "get test";
      subject.setErrorMap(customMap);
      const retrieved = subject.getErrorMap();
      expect(retrieved).toBe(customMap);
    });

    it("should return undefined when no custom map is set", () => {
      subject.config({ customError: undefined });
      const retrieved = subject.getErrorMap();
      expect(retrieved).toBeUndefined();
    });
  });

  describe("config", () => {
    it("should be defined and be a function", () => {
      expect(typeof subject.config).toBe("function");
    });

    it("should return a config object when called without arguments", () => {
      const result = subject.config();
      expect(result).toBeDefined();
      expect(typeof result).toBe("object");
    });

    it("should accept config params", () => {
      const map: core.$ZodErrorMap = (_issue) => "config test";
      subject.config({ customError: map });
      expect(subject.config().customError).toBe(map);
    });
  });
});