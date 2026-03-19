import { describe, it, expect } from "vitest";
import subject from "./bg.js";

describe("bg locale", () => {
  it("should export a default function", () => {
    expect(typeof subject).toBe("function");
  });

  it("should return an object with localeError function", () => {
    const result = subject();
    expect(result).toBeDefined();
    expect(typeof result.localeError).toBe("function");
  });

  describe("localeError", () => {
    const { localeError } = subject();

    describe("invalid_type", () => {
      it("should handle basic type mismatch", () => {
        const msg = localeError({
          code: "invalid_type",
          expected: "string",
          input: 42,
          path: [],
        } as any);
        expect(typeof msg).toBe("string");
        expect(msg).toContain("Невалиден вход");
        expect(msg).toContain("число");
      });

      it("should handle NaN expected type", () => {
        const msg = localeError({
          code: "invalid_type",
          expected: "nan",
          input: "hello",
          path: [],
        } as any);
        expect(msg).toContain("NaN");
      });

      it("should handle number expected type", () => {
        const msg = localeError({
          code: "invalid_type",
          expected: "number",
          input: "hello",
          path: [],
        } as any);
        expect(msg).toContain("число");
      });

      it("should handle array expected type", () => {
        const msg = localeError({
          code: "invalid_type",
          expected: "array",
          input: "hello",
          path: [],
        } as any);
        expect(msg).toContain("масив");
      });

      it("should handle instanceof check (uppercase expected)", () => {
        const msg = localeError({
          code: "invalid_type",
          expected: "Date",
          input: "hello",
          path: [],
        } as any);
        expect(msg).toContain("instanceof");
        expect(msg).toContain("Date");
      });

      it("should handle unknown expected type without dictionary entry", () => {
        const msg = localeError({
          code: "invalid_type",
          expected: "bigint",
          input: "hello",
          path: [],
        } as any);
        expect(msg).toContain("bigint");
      });

      it("should handle received type that is in TypeDictionary", () => {
        const msg = localeError({
          code: "invalid_type",
          expected: "string",
          input: NaN,
          path: [],
        } as any);
        expect(typeof msg).toBe("string");
      });

      it("should handle received type array", () => {
        const msg = localeError({
          code: "invalid_type",
          expected: "string",
          input: [1, 2, 3],
          path: [],
        } as any);
        expect(msg).toContain("масив");
      });
    });

    describe("invalid_value", () => {
      it("should handle single value", () => {
        const msg = localeError({
          code: "invalid_value",
          values: ["expected_val"],
          input: "other",
          path: [],
        } as any);
        expect(msg).toContain("Невалиден вход");
        expect(msg).toContain("очакван");
      });

      it("should handle multiple values", () => {
        const msg = localeError({
          code: "invalid_value",
          values: ["a", "b", "c"],
          input: "d",
          path: [],
        } as any);
        expect(msg).toContain("Невалидна опция");
        expect(msg).toContain("|");
      });
    });

    describe("too_big", () => {
      it("should handle string origin with inclusive", () => {
        const msg = localeError({
          code: "too_big",
          origin: "string",
          maximum: 10,
          inclusive: true,
          input: "hello world!",
          path: [],
        } as any);
        expect(msg).toContain("Твърде голямо");
        expect(msg).toContain("<=");
        expect(msg).toContain("символа");
      });

      it("should handle string origin without inclusive", () => {
        const msg = localeError({
          code: "too_big",
          origin: "string",
          maximum: 10,
          inclusive: false,
          input: "hello world!",
          path: [],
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
          input: new File([], "test"),
          path: [],
        } as any);
        expect(msg).toContain("байта");
      });

      it("should handle array origin", () => {
        const msg = localeError({
          code: "too_big",
          origin: "array",
          maximum: 5,
          inclusive: true,
          input: [1, 2, 3, 4, 5, 6],
          path: [],
        } as any);
        expect(msg).toContain("елемента");
      });

      it("should handle set origin", () => {
        const msg = localeError({
          code: "too_big",
          origin: "set",
          maximum: 5,
          inclusive: true,
          input: new Set([1, 2, 3, 4, 5, 6]),
          path: [],
        } as any);
        expect(msg).toContain("елемента");
      });

      it("should handle number origin (no sizing)", () => {
        const msg = localeError({
          code: "too_big",
          origin: "number",
          maximum: 100,
          inclusive: true,
          input: 200,
          path: [],
        } as any);
        expect(msg).toContain("Твърде голямо");
        expect(msg).toContain("да бъде");
        expect(msg).toContain("<=");
      });

      it("should handle undefined origin", () => {
        const msg = localeError({
          code: "too_big",
          origin: undefined,
          maximum: 100,
          inclusive: false,
          input: 200,
          path: [],
        } as any);
        expect(msg).toContain("стойност");
      });

      it("should handle null origin with sizing fallback", () => {
        const msg = localeError({
          code: "too_big",
          origin: "unknown_origin",
          maximum: 100,
          inclusive: false,
          input: 200,
          path: [],
        } as any);
        expect(msg).toContain("да бъде");
      });
    });

    describe("too_small", () => {
      it("should handle string origin with inclusive", () => {
        const msg = localeError({
          code: "too_small",
          origin: "string",
          minimum: 5,
          inclusive: true,
          input: "hi",
          path: [],
        } as any);
        expect(msg).toContain("Твърде малко");
        expect(msg).toContain(">=");
        expect(msg).toContain("символа");
      });

      it("should handle string origin without inclusive", () => {
        const msg = localeError({
          code: "too_small",
          origin: "string",
          minimum: 5,
          inclusive: false,
          input: "hi",
          path: [],
        } as any);
        expect(msg).toContain(">");
        expect(msg).not.toContain(">=");
      });

      it("should handle array origin", () => {
        const msg = localeError({
          code: "too_small",
          origin: "array",
          minimum: 3,
          inclusive: true,
          input: [1],
          path: [],
        } as any);
        expect(msg).toContain("елемента");
      });

      it("should handle set origin", () => {
        const msg = localeError({
          code: "too_small",
          origin: "set",
          minimum: 3,
          inclusive: true,
          input: new Set([1]),
          path: [],
        } as any);
        expect(msg).toContain("елемента");
      });

      it("should handle file origin", () => {
        const msg = localeError({
          code: "too_small",
          origin: "file",
          minimum: 100,
          inclusive: true,
          input: new File([], "test"),
          path: [],
        } as any);
        expect(msg).toContain("байта");
      });

      it("should handle number origin (no sizing)", () => {
        const msg = localeError({
          code: "too_small",
          origin: "number",
          minimum: 10,
          inclusive: true,
          input: 5,
          path: [],
        } as any);
        expect(msg).toContain("Твърде малко");
        expect(msg).toContain("да бъде");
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
        } as any);
        expect(msg).toContain("да започва с");
        expect(msg).toContain("hello");
      });

      it("should handle ends_with", () => {
        const msg = localeError({
          code: "invalid_format",
          format: "ends_with",
          suffix: "world",
          input: "hello",
          path: [],
        } as any);
        expect(msg).toContain("да завършва с");
        expect(msg).toContain("world");
      });

      it("should handle includes", () => {
        const msg = localeError({
          code: "invalid_format",
          format: "includes",
          includes: "foo",
          input: "bar",
          path: [],
        } as any);
        expect(msg).toContain("да включва");
        expect(msg).toContain("foo");
      });

      it("should handle regex", () => {
        const msg = localeError({
          code: "invalid_format",
          format: "regex",
          pattern: "/abc/",
          input: "xyz",
          path: [],
        } as any);
        expect(msg).toContain("да съвпада с");
        expect(msg).toContain("/abc/");
      });

      it("should handle email format", () => {
        const msg = localeError({
          code: "invalid_format",
          format: "email",
          input: "notanemail",
          path: [],
        } as any);
        expect(msg).toContain("Невалиден");
        expect(msg).toContain("имейл адрес");
      });

      it("should handle url format", () => {
        const msg = localeError({
          code: "invalid_format",
          format: "url",
          input: "notaurl",
          path: [],
        } as any);
        expect(msg).toContain("URL");
      });

      it("should handle emoji format with correct adjective", () => {
        const msg = localeError({
          code: "invalid_format",
          format: "emoji",
          input: "notanemoji",
          path: [],
        } as any);
        expect(msg).toContain("Невалидно");
        expect(msg).toContain("емоджи");
      });

      it("should handle datetime format with correct adjective", () => {
        const msg = localeError({
          code: "invalid_format",
          format: "datetime",
          input: "notadatetime",
          path: [],
        } as any);
        expect(msg).toContain("Невалидно");
        expect(msg).toContain("ISO време");
      });

      it("should handle date format with correct adjective", () => {
        const msg = localeError({
          code: "invalid_format",
          format: "date",
          input: "notadate",
          path: [],
        } as any);
        expect(msg).toContain("Невалидна");
        expect(msg).toContain("ISO дата");
      });

      it("should handle time format with correct adjective", () => {
        const msg = localeError({
          code: "invalid_format",
          format: "time",
          input: "notatime",
          path: [],
        } as any);
        expect(msg).toContain("Невалидно");
        expect(msg).toContain("ISO време");
      });

      it("should handle duration format with correct adjective", () => {
        const msg = localeError({
          code: "invalid_format",
          format: "duration",
          input: "notaduration",
          path: [],
        } as any);
        expect(msg).toContain("Невалидна");
        expect(msg).toContain("ISO продължителност");
      });

      it("should handle uuid format", () => {
        const msg = localeError({
          code: "invalid_format",
          format: "uuid",
          input: "notuuid",
          path: [],
        } as any);
        expect(msg).toContain("UUID");
      });

      it("should handle uuidv4 format", () => {
        const msg = localeError({
          code: "invalid_format",
          format: "uuidv4",
          input: "notuuid",
          path: [],
        } as any);
        expect(msg).toContain("UUIDv4");
      });

      it("should handle uuidv6 format", () => {
        const msg = localeError({
          code: "invalid_format",
          format: "uuidv6",
          input: "notuuid",
          path: [],
        } as any);
        expect(msg).toContain("UUIDv6");
      });

      it("should handle nanoid format", () => {
        const msg = localeError({
          code: "invalid_format",
          format: "nanoid",
          input: "x",
          path: [],
        } as any);
        expect(msg).toContain("nanoid");
      });

      it("should handle guid format", () => {
        const msg = localeError({
          code: "invalid_format",
          format: "guid",
          input: "x",
          path: [],
        } as any);
        expect(msg).toContain("GUID");
      });

      it("should handle cuid format", () => {
        const msg = localeError({
          code: "invalid_format",
          format: "cuid",
          input: "x",
          path: [],
        } as any);
        expect(msg).toContain("cuid");
      });

      it("should handle cuid2 format", () => {
        const msg = localeError({
          code: "invalid_format",
          format: "cuid2",
          input: "x",
          path: [],
        } as any);
        expect(msg).toContain("cuid2");
      });

      it("should handle ulid format", () => {
        const msg = localeError({
          code: "invalid_format",
          format: "ulid",
          input: "x",
          path: [],
        } as any);
        expect(msg).toContain("ULID");
      });

      it("should handle xid format", () => {
        const msg = localeError({
          code: "invalid_format",
          format: "xid",
          input: "x",
          path: [],
        } as any);
        expect(msg).toContain("XID");
      });

      it("should handle ksuid format", () => {
        const msg = localeError({
          code: "invalid_format",
          format: "ksuid",
          input: "x",
          path: [],
        } as any);
        expect(msg).toContain("KSUID");
      });

      it("should handle ipv4 format", () => {
        const msg = localeError({
          code: "invalid_format",
          format: "ipv4",
          input: "x",
          path: [],
        } as any);
        expect(msg).toContain("IPv4 адрес");
      });

      it("should handle ipv6 format", () => {
        const msg = localeError({
          code: "invalid_format",
          format: "ipv6",
          input: "x",
          path: [],
        } as any);
        expect(msg).toContain("IPv6 адрес");
      });

      it("should handle cidrv4 format", () => {
        const msg = localeError({
          code: "invalid_format",
          format: "cidrv4",
          input: "x",
          path: [],
        } as any);
        expect(msg).toContain("IPv4 диапазон");
      });

      it("should handle cidrv6 format", () => {
        const msg = localeError({
          code: "invalid_format",
          format: "cidrv6",
          input: "x",
          path: [],
        } as any);
        expect(msg).toContain("IPv6 диапазон");
      });

      it("should handle base64 format", () => {
        const msg = localeError({
          code: "invalid_format",
          format: "base64",
          input: "x",
          path: [],
        } as any);
        expect(msg).toContain("base64-кодиран низ");
      });

      it("should handle base64url format", () => {
        const msg = localeError({
          code: "invalid_format",
          format: "base64url",
          input: "x",
          path: [],
        } as any);
        expect(msg).toContain("base64url-кодиран низ");
      });

      it("should handle json_string format", () => {
        const msg = localeError({
          code: "invalid_format",
          format: "json_string",
          input: "x",
          path: [],
        } as any);
        expect(msg).toContain("JSON низ");
      });

      it("should handle e164 format", () => {
        const msg = localeError({
          code: "invalid_format",
          format: "e164",
          input: "x",
          path: [],
        } as any);
        expect(msg).toContain("E.164 номер");
      });

      it("should handle jwt format", () => {
        const msg = localeError({
          code: "invalid_format",
          format: "jwt",
          input: "x",
          path: [],
        } as any);
        expect(msg).toContain("JWT");
      });

      it("should handle template_literal format", () => {
        const msg = localeError({
          code: "invalid_format",
          format: "template_literal",
          input: "x",
          path: [],
        } as any);
        expect(msg).toContain("вход");
      });

      it("should handle unknown format fallback", () => {
        const msg = localeError({
          code: "invalid_format",
          format: "some_unknown_format",
          input: "x",
          path: [],
        } as any);
        expect(msg).toContain("Невалиден");
        expect(msg).toContain("some_unknown_format");
      });
    });

    describe("not_multiple_of", () => {
      it("should handle not_multiple_of", () => {
        const msg = localeError({
          code: "not_multiple_of",
          divisor: 3,
          input: 7,
          path: [],
        } as any);
        expect(msg).toContain("кратно на");
        expect(msg).toContain("3");
      });
    });

    describe("unrecognized_keys", () => {
      it("should handle single unrecognized key", () => {
        const msg = localeError({
          code: "unrecognized_keys",
          keys: ["foo"],
          input: { foo: 1 },
          path: [],
        } as any);
        expect(msg).toContain("Неразпознат");
        expect(msg).toContain("ключ");
        expect(msg).toContain("foo");
        expect(msg).not.toContain("ключове");
      });

      it("should handle multiple unrecognized keys", () => {
        const msg = localeError({
          code: "unrecognized_keys",
          keys: ["foo", "bar"],
          input: { foo: 1, bar: 2 },
          path: [],
        } as any);
        expect(msg).toContain("Неразпознати");
        expect(msg).toContain("ключове");
        expect(msg).toContain("foo");
        expect(msg).toContain("bar");
      });
    });

    describe("invalid_key", () => {
      it("should handle invalid_key", () => {
        const msg = localeError({
          code: "invalid_key",
          origin: "object",
          input: {},
          path: [],
        } as any);
        expect(msg).toContain("Невалиден ключ");
        expect(msg).toContain("object");
      });
    });

    describe("invalid_union", () => {
      it("should handle invalid_union", () => {
        const msg = localeError({
          code: "invalid_union",
          errors: [],
          input: "x",
          path: [],
        } as any);
        expect(msg).toContain("Невалиден вход");
      });
    });

    describe("invalid_element", () => {
      it("should handle invalid_element", () => {
        const msg = localeError({
          code: "invalid_element",
          origin: "array",
          input: [1],
          path: [],
        } as any);
        expect(msg).toContain("Невалидна стойност");
        expect(msg).toContain("array");
      });
    });

    describe("default case", () => {
      it("should handle unknown issue code", () => {
        const msg = localeError({
          code: "some_unknown_code",
          input: "x",
          path: [],
        } as any);
        expect(msg).toContain("Невалиден вход");
      });
    });

    describe("too_big with undefined origin in sizing path", () => {
      it("should use стойност when origin is undefined and no sizing", () => {
        const msg = localeError({
          code: "too_big",
          origin: undefined,
          maximum: 50,
          inclusive: true,
          input: 100,
          path: [],
        } as any);
        expect(msg).toContain("стойност");
        expect(msg).toContain("да бъде");
      });
    });

    describe("too_big with sizable origin and undefined origin field", () => {
      it("should handle string origin with undefined fallback in message", () => {
        const msg = localeError({
          code: "too_big",
          origin: "string",
          maximum: 10,
          inclusive: true,
          input: "hello world!",
          path: [],
        } as any);
        expect(msg).toContain("string");
        expect(msg).toContain("символа");
      });
    });
  });

  describe("multiple calls return independent maps", () => {
    it("should return separate localeError instances", () => {
      const result1 = subject();
      const result2 = subject();
      expect(result1.localeError).toBeDefined();
      expect(result2.localeError).toBeDefined();
      expect(result1.localeError).not.toBe(result2.localeError);
    });
  });
});