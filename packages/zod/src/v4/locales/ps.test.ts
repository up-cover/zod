import { describe, it, expect } from "vitest";
import * as subject from "./ps.js";

describe("ps locale", () => {
  it("should export a default function", () => {
    expect(typeof subject.default).toBe("function");
  });

  it("should return an object with localeError", () => {
    const result = subject.default();
    expect(result).toBeDefined();
    expect(typeof result.localeError).toBe("function");
  });

  describe("localeError", () => {
    const { localeError } = subject.default();

    describe("invalid_type", () => {
      it("should handle basic type mismatch", () => {
        const msg = localeError({
          code: "invalid_type",
          expected: "string",
          input: 123,
          path: [],
          message: "",
        } as any);
        expect(typeof msg).toBe("string");
        expect(msg).toContain("ناسم ورودي");
      });

      it("should handle number type mismatch with TypeDictionary", () => {
        const msg = localeError({
          code: "invalid_type",
          expected: "number",
          input: "hello",
          path: [],
          message: "",
        } as any);
        expect(msg).toContain("عدد");
      });

      it("should handle nan type", () => {
        const msg = localeError({
          code: "invalid_type",
          expected: "nan",
          input: "hello",
          path: [],
          message: "",
        } as any);
        expect(msg).toContain("NaN");
      });

      it("should handle array type", () => {
        const msg = localeError({
          code: "invalid_type",
          expected: "array",
          input: "hello",
          path: [],
          message: "",
        } as any);
        expect(msg).toContain("ارې");
      });

      it("should handle instanceof check (starts with uppercase)", () => {
        const msg = localeError({
          code: "invalid_type",
          expected: "Date",
          input: "hello",
          path: [],
          message: "",
        } as any);
        expect(msg).toContain("instanceof");
        expect(msg).toContain("Date");
      });

      it("should handle unknown expected type not in dictionary", () => {
        const msg = localeError({
          code: "invalid_type",
          expected: "boolean",
          input: 123,
          path: [],
          message: "",
        } as any);
        expect(msg).toContain("boolean");
      });

      it("should handle undefined input", () => {
        const msg = localeError({
          code: "invalid_type",
          expected: "string",
          input: undefined,
          path: [],
          message: "",
        } as any);
        expect(typeof msg).toBe("string");
      });

      it("should handle null input", () => {
        const msg = localeError({
          code: "invalid_type",
          expected: "string",
          input: null,
          path: [],
          message: "",
        } as any);
        expect(typeof msg).toBe("string");
      });
    });

    describe("invalid_value", () => {
      it("should handle single value", () => {
        const msg = localeError({
          code: "invalid_value",
          values: ["expected_val"],
          input: "other",
          path: [],
          message: "",
        } as any);
        expect(msg).toContain("ناسم ورودي");
        expect(msg).toContain("وای");
      });

      it("should handle multiple values", () => {
        const msg = localeError({
          code: "invalid_value",
          values: ["a", "b", "c"],
          input: "other",
          path: [],
          message: "",
        } as any);
        expect(msg).toContain("ناسم انتخاب");
      });
    });

    describe("too_big", () => {
      it("should handle string origin with inclusive", () => {
        const msg = localeError({
          code: "too_big",
          origin: "string",
          maximum: 10,
          inclusive: true,
          input: "a".repeat(11),
          path: [],
          message: "",
        } as any);
        expect(msg).toContain("ډیر لوی");
        expect(msg).toContain("<=");
        expect(msg).toContain("10");
        expect(msg).toContain("توکي");
      });

      it("should handle string origin without inclusive", () => {
        const msg = localeError({
          code: "too_big",
          origin: "string",
          maximum: 10,
          inclusive: false,
          input: "a".repeat(11),
          path: [],
          message: "",
        } as any);
        expect(msg).toContain("<");
        expect(msg).not.toContain("<=");
      });

      it("should handle file origin", () => {
        const msg = localeError({
          code: "too_big",
          origin: "file",
          maximum: 1024,
          inclusive: true,
          input: null,
          path: [],
          message: "",
        } as any);
        expect(msg).toContain("بایټس");
      });

      it("should handle array origin", () => {
        const msg = localeError({
          code: "too_big",
          origin: "array",
          maximum: 5,
          inclusive: true,
          input: [],
          path: [],
          message: "",
        } as any);
        expect(msg).toContain("توکي");
      });

      it("should handle set origin", () => {
        const msg = localeError({
          code: "too_big",
          origin: "set",
          maximum: 5,
          inclusive: true,
          input: new Set(),
          path: [],
          message: "",
        } as any);
        expect(msg).toContain("توکي");
      });

      it("should handle number origin (no sizing)", () => {
        const msg = localeError({
          code: "too_big",
          origin: "number",
          maximum: 100,
          inclusive: true,
          input: 200,
          path: [],
          message: "",
        } as any);
        expect(msg).toContain("ډیر لوی");
        expect(msg).toContain("وي");
        expect(msg).not.toContain("توکي");
      });

      it("should handle undefined origin", () => {
        const msg = localeError({
          code: "too_big",
          origin: undefined as any,
          maximum: 100,
          inclusive: true,
          input: 200,
          path: [],
          message: "",
        } as any);
        expect(msg).toContain("ارزښت");
      });
    });

    describe("too_small", () => {
      it("should handle string origin with inclusive", () => {
        const msg = localeError({
          code: "too_small",
          origin: "string",
          minimum: 5,
          inclusive: true,
          input: "ab",
          path: [],
          message: "",
        } as any);
        expect(msg).toContain("ډیر کوچنی");
        expect(msg).toContain(">=");
        expect(msg).toContain("5");
        expect(msg).toContain("توکي");
      });

      it("should handle string origin without inclusive", () => {
        const msg = localeError({
          code: "too_small",
          origin: "string",
          minimum: 5,
          inclusive: false,
          input: "ab",
          path: [],
          message: "",
        } as any);
        expect(msg).toContain(">");
        expect(msg).not.toContain(">=");
      });

      it("should handle file origin", () => {
        const msg = localeError({
          code: "too_small",
          origin: "file",
          minimum: 100,
          inclusive: true,
          input: null,
          path: [],
          message: "",
        } as any);
        expect(msg).toContain("بایټس");
      });

      it("should handle array origin", () => {
        const msg = localeError({
          code: "too_small",
          origin: "array",
          minimum: 1,
          inclusive: true,
          input: [],
          path: [],
          message: "",
        } as any);
        expect(msg).toContain("توکي");
      });

      it("should handle set origin", () => {
        const msg = localeError({
          code: "too_small",
          origin: "set",
          minimum: 1,
          inclusive: true,
          input: new Set(),
          path: [],
          message: "",
        } as any);
        expect(msg).toContain("توکي");
      });

      it("should handle number origin (no sizing)", () => {
        const msg = localeError({
          code: "too_small",
          origin: "number",
          minimum: 10,
          inclusive: true,
          input: 5,
          path: [],
          message: "",
        } as any);
        expect(msg).toContain("ډیر کوچنی");
        expect(msg).toContain("وي");
        expect(msg).not.toContain("توکي");
      });
    });

    describe("invalid_format", () => {
      it("should handle starts_with", () => {
        const msg = localeError({
          code: "invalid_format",
          format: "starts_with",
          prefix: "hello",
          input: "world",
          path: [],
          message: "",
        } as any);
        expect(msg).toContain("hello");
        expect(msg).toContain("پیل شي");
      });

      it("should handle ends_with", () => {
        const msg = localeError({
          code: "invalid_format",
          format: "ends_with",
          suffix: "world",
          input: "hello",
          path: [],
          message: "",
        } as any);
        expect(msg).toContain("world");
        expect(msg).toContain("پای ته ورسيږي");
      });

      it("should handle includes", () => {
        const msg = localeError({
          code: "invalid_format",
          format: "includes",
          includes: "needle",
          input: "haystack",
          path: [],
          message: "",
        } as any);
        expect(msg).toContain("needle");
      });

      it("should handle regex", () => {
        const msg = localeError({
          code: "invalid_format",
          format: "regex",
          pattern: "/abc/",
          input: "xyz",
          path: [],
          message: "",
        } as any);
        expect(msg).toContain("/abc/");
        expect(msg).toContain("مطابقت");
      });

      it("should handle email format", () => {
        const msg = localeError({
          code: "invalid_format",
          format: "email",
          input: "invalid",
          path: [],
          message: "",
        } as any);
        expect(msg).toContain("بریښنالیک");
        expect(msg).toContain("ناسم");
      });

      it("should handle url format", () => {
        const msg = localeError({
          code: "invalid_format",
          format: "url",
          input: "invalid",
          path: [],
          message: "",
        } as any);
        expect(msg).toContain("یو آر ال");
      });

      it("should handle uuid format", () => {
        const msg = localeError({
          code: "invalid_format",
          format: "uuid",
          input: "invalid",
          path: [],
          message: "",
        } as any);
        expect(msg).toContain("UUID");
      });

      it("should handle emoji format", () => {
        const msg = localeError({
          code: "invalid_format",
          format: "emoji",
          input: "invalid",
          path: [],
          message: "",
        } as any);
        expect(msg).toContain("ایموجي");
      });

      it("should handle datetime format", () => {
        const msg = localeError({
          code: "invalid_format",
          format: "datetime",
          input: "invalid",
          path: [],
          message: "",
        } as any);
        expect(msg).toContain("نیټه او وخت");
      });

      it("should handle date format", () => {
        const msg = localeError({
          code: "invalid_format",
          format: "date",
          input: "invalid",
          path: [],
          message: "",
        } as any);
        expect(msg).toContain("نېټه");
      });

      it("should handle time format", () => {
        const msg = localeError({
          code: "invalid_format",
          format: "time",
          input: "invalid",
          path: [],
          message: "",
        } as any);
        expect(msg).toContain("وخت");
      });

      it("should handle duration format", () => {
        const msg = localeError({
          code: "invalid_format",
          format: "duration",
          input: "invalid",
          path: [],
          message: "",
        } as any);
        expect(msg).toContain("موده");
      });

      it("should handle ipv4 format", () => {
        const msg = localeError({
          code: "invalid_format",
          format: "ipv4",
          input: "invalid",
          path: [],
          message: "",
        } as any);
        expect(msg).toContain("IPv4");
      });

      it("should handle ipv6 format", () => {
        const msg = localeError({
          code: "invalid_format",
          format: "ipv6",
          input: "invalid",
          path: [],
          message: "",
        } as any);
        expect(msg).toContain("IPv6");
      });

      it("should handle cidrv4 format", () => {
        const msg = localeError({
          code: "invalid_format",
          format: "cidrv4",
          input: "invalid",
          path: [],
          message: "",
        } as any);
        expect(msg).toContain("IPv4");
      });

      it("should handle cidrv6 format", () => {
        const msg = localeError({
          code: "invalid_format",
          format: "cidrv6",
          input: "invalid",
          path: [],
          message: "",
        } as any);
        expect(msg).toContain("IPv6");
      });

      it("should handle base64 format", () => {
        const msg = localeError({
          code: "invalid_format",
          format: "base64",
          input: "invalid",
          path: [],
          message: "",
        } as any);
        expect(msg).toContain("base64");
      });

      it("should handle base64url format", () => {
        const msg = localeError({
          code: "invalid_format",
          format: "base64url",
          input: "invalid",
          path: [],
          message: "",
        } as any);
        expect(msg).toContain("base64url");
      });

      it("should handle json_string format", () => {
        const msg = localeError({
          code: "invalid_format",
          format: "json_string",
          input: "invalid",
          path: [],
          message: "",
        } as any);
        expect(msg).toContain("JSON");
      });

      it("should handle e164 format", () => {
        const msg = localeError({
          code: "invalid_format",
          format: "e164",
          input: "invalid",
          path: [],
          message: "",
        } as any);
        expect(msg).toContain("E.164");
      });

      it("should handle jwt format", () => {
        const msg = localeError({
          code: "invalid_format",
          format: "jwt",
          input: "invalid",
          path: [],
          message: "",
        } as any);
        expect(msg).toContain("JWT");
      });

      it("should handle uuidv4 format", () => {
        const msg = localeError({
          code: "invalid_format",
          format: "uuidv4",
          input: "invalid",
          path: [],
          message: "",
        } as any);
        expect(msg).toContain("UUIDv4");
      });

      it("should handle uuidv6 format", () => {
        const msg = localeError({
          code: "invalid_format",
          format: "uuidv6",
          input: "invalid",
          path: [],
          message: "",
        } as any);
        expect(msg).toContain("UUIDv6");
      });

      it("should handle nanoid format", () => {
        const msg = localeError({
          code: "invalid_format",
          format: "nanoid",
          input: "invalid",
          path: [],
          message: "",
        } as any);
        expect(msg).toContain("nanoid");
      });

      it("should handle guid format", () => {
        const msg = localeError({
          code: "invalid_format",
          format: "guid",
          input: "invalid",
          path: [],
          message: "",
        } as any);
        expect(msg).toContain("GUID");
      });

      it("should handle cuid format", () => {
        const msg = localeError({
          code: "invalid_format",
          format: "cuid",
          input: "invalid",
          path: [],
          message: "",
        } as any);
        expect(msg).toContain("cuid");
      });

      it("should handle cuid2 format", () => {
        const msg = localeError({
          code: "invalid_format",
          format: "cuid2",
          input: "invalid",
          path: [],
          message: "",
        } as any);
        expect(msg).toContain("cuid2");
      });

      it("should handle ulid format", () => {
        const msg = localeError({
          code: "invalid_format",
          format: "ulid",
          input: "invalid",
          path: [],
          message: "",
        } as any);
        expect(msg).toContain("ULID");
      });

      it("should handle xid format", () => {
        const msg = localeError({
          code: "invalid_format",
          format: "xid",
          input: "invalid",
          path: [],
          message: "",
        } as any);
        expect(msg).toContain("XID");
      });

      it("should handle ksuid format", () => {
        const msg = localeError({
          code: "invalid_format",
          format: "ksuid",
          input: "invalid",
          path: [],
          message: "",
        } as any);
        expect(msg).toContain("KSUID");
      });

      it("should handle template_literal format", () => {
        const msg = localeError({
          code: "invalid_format",
          format: "template_literal",
          input: "invalid",
          path: [],
          message: "",
        } as any);
        expect(msg).toContain("ورودي");
      });

      it("should handle unknown format not in dictionary", () => {
        const msg = localeError({
          code: "invalid_format",
          format: "unknown_custom_format",
          input: "invalid",
          path: [],
          message: "",
        } as any);
        expect(msg).toContain("unknown_custom_format");
        expect(msg).toContain("ناسم");
      });
    });

    describe("not_multiple_of", () => {
      it("should return correct message", () => {
        const msg = localeError({
          code: "not_multiple_of",
          divisor: 3,
          input: 7,
          path: [],
          message: "",
        } as any);
        expect(msg).toContain("3");
        expect(msg).toContain("مضرب");
      });
    });

    describe("unrecognized_keys", () => {
      it("should handle single key", () => {
        const msg = localeError({
          code: "unrecognized_keys",
          keys: ["foo"],
          input: { foo: 1 },
          path: [],
          message: "",
        } as any);
        expect(msg).toContain("کلیډ");
        expect(msg).not.toContain("کلیډونه");
      });

      it("should handle multiple keys", () => {
        const msg = localeError({
          code: "unrecognized_keys",
          keys: ["foo", "bar"],
          input: { foo: 1, bar: 2 },
          path: [],
          message: "",
        } as any);
        expect(msg).toContain("کلیډونه");
      });
    });

    describe("invalid_key", () => {
      it("should return correct message", () => {
        const msg = localeError({
          code: "invalid_key",
          origin: "object",
          input: {},
          path: [],
          message: "",
        } as any);
        expect(msg).toContain("ناسم کلیډ");
        expect(msg).toContain("object");
      });
    });

    describe("invalid_union", () => {
      it("should return correct message", () => {
        const msg = localeError({
          code: "invalid_union",
          errors: [],
          input: "invalid",
          path: [],
          message: "",
        } as any);
        expect(msg).toContain("ناسمه ورودي");
      });
    });

    describe("invalid_element", () => {
      it("should return correct message", () => {
        const msg = localeError({
          code: "invalid_element",
          origin: "array",
          input: [],
          path: [],
          message: "",
        } as any);
        expect(msg).toContain("ناسم عنصر");
        expect(msg).toContain("array");
      });
    });

    describe("default/unknown code", () => {
      it("should return default message for unknown code", () => {
        const msg = localeError({
          code: "some_unknown_code" as any,
          input: null,
          path: [],
          message: "",
        } as any);
        expect(msg).toContain("ناسمه ورودي");
      });
    });
  });

  describe("multiple invocations return independent maps", () => {
    it("should return a new localeError each time", () => {
      const result1 = subject.default();
      const result2 = subject.default();
      expect(result1.localeError).not.toBe(result2.localeError);
    });
  });
});