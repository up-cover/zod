import { describe, it, expect } from "vitest";
import subject from "./fa.js";

describe("fa locale", () => {
  it("should export a default function", () => {
    expect(typeof subject).toBe("function");
  });

  it("should return an object with localeError", () => {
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
          expected: "number",
          input: "hello",
          path: [],
        } as any);
        expect(msg).toContain("ورودی نامعتبر");
        expect(msg).toContain("عدد");
        expect(msg).toContain("دریافت شد");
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

      it("should handle nan expected type", () => {
        const msg = localeError({
          code: "invalid_type",
          expected: "nan",
          input: 42,
          path: [],
        } as any);
        expect(msg).toContain("NaN");
      });

      it("should handle array expected type", () => {
        const msg = localeError({
          code: "invalid_type",
          expected: "array",
          input: "hello",
          path: [],
        } as any);
        expect(msg).toContain("آرایه");
      });

      it("should handle unknown expected type not in dictionary", () => {
        const msg = localeError({
          code: "invalid_type",
          expected: "boolean",
          input: 42,
          path: [],
        } as any);
        expect(msg).toContain("boolean");
      });

      it("should handle unknown received type not in dictionary", () => {
        const msg = localeError({
          code: "invalid_type",
          expected: "string",
          input: true,
          path: [],
        } as any);
        expect(msg).toContain("دریافت شد");
      });
    });

    describe("invalid_value", () => {
      it("should handle single value", () => {
        const msg = localeError({
          code: "invalid_value",
          values: ["expected_value"],
          input: "other",
          path: [],
        } as any);
        expect(msg).toContain("ورودی نامعتبر");
        expect(msg).toContain("می‌بایست");
      });

      it("should handle multiple values", () => {
        const msg = localeError({
          code: "invalid_value",
          values: ["a", "b", "c"],
          input: "d",
          path: [],
        } as any);
        expect(msg).toContain("گزینه نامعتبر");
        expect(msg).toContain("|");
      });
    });

    describe("too_big", () => {
      it("should handle inclusive string too big", () => {
        const msg = localeError({
          code: "too_big",
          origin: "string",
          maximum: 10,
          inclusive: true,
          input: "hello world!",
          path: [],
        } as any);
        expect(msg).toContain("خیلی بزرگ");
        expect(msg).toContain("<=");
        expect(msg).toContain("10");
        expect(msg).toContain("کاراکتر");
      });

      it("should handle non-inclusive string too big", () => {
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

      it("should handle file too big", () => {
        const msg = localeError({
          code: "too_big",
          origin: "file",
          maximum: 1024,
          inclusive: true,
          input: new Blob(),
          path: [],
        } as any);
        expect(msg).toContain("بایت");
      });

      it("should handle array too big", () => {
        const msg = localeError({
          code: "too_big",
          origin: "array",
          maximum: 5,
          inclusive: true,
          input: [],
          path: [],
        } as any);
        expect(msg).toContain("آیتم");
      });

      it("should handle set too big", () => {
        const msg = localeError({
          code: "too_big",
          origin: "set",
          maximum: 5,
          inclusive: true,
          input: new Set(),
          path: [],
        } as any);
        expect(msg).toContain("آیتم");
      });

      it("should handle number too big (no sizing)", () => {
        const msg = localeError({
          code: "too_big",
          origin: "number",
          maximum: 100,
          inclusive: true,
          input: 200,
          path: [],
        } as any);
        expect(msg).toContain("خیلی بزرگ");
        expect(msg).toContain("100");
        expect(msg).not.toContain("کاراکتر");
        expect(msg).not.toContain("بایت");
        expect(msg).not.toContain("آیتم");
      });

      it("should handle undefined origin in non-sizable context", () => {
        const msg = localeError({
          code: "too_big",
          origin: undefined,
          maximum: 50,
          inclusive: false,
          input: 100,
          path: [],
        } as any);
        expect(msg).toContain("مقدار");
      });
    });

    describe("too_small", () => {
      it("should handle inclusive string too small", () => {
        const msg = localeError({
          code: "too_small",
          origin: "string",
          minimum: 5,
          inclusive: true,
          input: "hi",
          path: [],
        } as any);
        expect(msg).toContain("خیلی کوچک");
        expect(msg).toContain(">=");
        expect(msg).toContain("5");
        expect(msg).toContain("کاراکتر");
      });

      it("should handle non-inclusive string too small", () => {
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

      it("should handle file too small", () => {
        const msg = localeError({
          code: "too_small",
          origin: "file",
          minimum: 100,
          inclusive: true,
          input: new Blob(),
          path: [],
        } as any);
        expect(msg).toContain("بایت");
      });

      it("should handle array too small", () => {
        const msg = localeError({
          code: "too_small",
          origin: "array",
          minimum: 1,
          inclusive: true,
          input: [],
          path: [],
        } as any);
        expect(msg).toContain("آیتم");
      });

      it("should handle set too small", () => {
        const msg = localeError({
          code: "too_small",
          origin: "set",
          minimum: 1,
          inclusive: true,
          input: new Set(),
          path: [],
        } as any);
        expect(msg).toContain("آیتم");
      });

      it("should handle number too small (no sizing)", () => {
        const msg = localeError({
          code: "too_small",
          origin: "number",
          minimum: 10,
          inclusive: true,
          input: 5,
          path: [],
        } as any);
        expect(msg).toContain("خیلی کوچک");
        expect(msg).toContain("10");
        expect(msg).not.toContain("کاراکتر");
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
        expect(msg).toContain("رشته نامعتبر");
        expect(msg).toContain("شروع شود");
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
        expect(msg).toContain("رشته نامعتبر");
        expect(msg).toContain("تمام شود");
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
        expect(msg).toContain("رشته نامعتبر");
        expect(msg).toContain("شامل");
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
        expect(msg).toContain("رشته نامعتبر");
        expect(msg).toContain("الگوی");
        expect(msg).toContain("/abc/");
      });

      it("should handle email format", () => {
        const msg = localeError({
          code: "invalid_format",
          format: "email",
          input: "invalid",
          path: [],
        } as any);
        expect(msg).toContain("آدرس ایمیل");
        expect(msg).toContain("نامعتبر");
      });

      it("should handle url format", () => {
        const msg = localeError({
          code: "invalid_format",
          format: "url",
          input: "invalid",
          path: [],
        } as any);
        expect(msg).toContain("URL");
        expect(msg).toContain("نامعتبر");
      });

      it("should handle emoji format", () => {
        const msg = localeError({
          code: "invalid_format",
          format: "emoji",
          input: "abc",
          path: [],
        } as any);
        expect(msg).toContain("ایموجی");
      });

      it("should handle uuid format", () => {
        const msg = localeError({
          code: "invalid_format",
          format: "uuid",
          input: "abc",
          path: [],
        } as any);
        expect(msg).toContain("UUID");
      });

      it("should handle uuidv4 format", () => {
        const msg = localeError({
          code: "invalid_format",
          format: "uuidv4",
          input: "abc",
          path: [],
        } as any);
        expect(msg).toContain("UUIDv4");
      });

      it("should handle uuidv6 format", () => {
        const msg = localeError({
          code: "invalid_format",
          format: "uuidv6",
          input: "abc",
          path: [],
        } as any);
        expect(msg).toContain("UUIDv6");
      });

      it("should handle nanoid format", () => {
        const msg = localeError({
          code: "invalid_format",
          format: "nanoid",
          input: "abc",
          path: [],
        } as any);
        expect(msg).toContain("nanoid");
      });

      it("should handle guid format", () => {
        const msg = localeError({
          code: "invalid_format",
          format: "guid",
          input: "abc",
          path: [],
        } as any);
        expect(msg).toContain("GUID");
      });

      it("should handle cuid format", () => {
        const msg = localeError({
          code: "invalid_format",
          format: "cuid",
          input: "abc",
          path: [],
        } as any);
        expect(msg).toContain("cuid");
      });

      it("should handle cuid2 format", () => {
        const msg = localeError({
          code: "invalid_format",
          format: "cuid2",
          input: "abc",
          path: [],
        } as any);
        expect(msg).toContain("cuid2");
      });

      it("should handle ulid format", () => {
        const msg = localeError({
          code: "invalid_format",
          format: "ulid",
          input: "abc",
          path: [],
        } as any);
        expect(msg).toContain("ULID");
      });

      it("should handle xid format", () => {
        const msg = localeError({
          code: "invalid_format",
          format: "xid",
          input: "abc",
          path: [],
        } as any);
        expect(msg).toContain("XID");
      });

      it("should handle ksuid format", () => {
        const msg = localeError({
          code: "invalid_format",
          format: "ksuid",
          input: "abc",
          path: [],
        } as any);
        expect(msg).toContain("KSUID");
      });

      it("should handle datetime format", () => {
        const msg = localeError({
          code: "invalid_format",
          format: "datetime",
          input: "abc",
          path: [],
        } as any);
        expect(msg).toContain("تاریخ و زمان ایزو");
      });

      it("should handle date format", () => {
        const msg = localeError({
          code: "invalid_format",
          format: "date",
          input: "abc",
          path: [],
        } as any);
        expect(msg).toContain("تاریخ ایزو");
      });

      it("should handle time format", () => {
        const msg = localeError({
          code: "invalid_format",
          format: "time",
          input: "abc",
          path: [],
        } as any);
        expect(msg).toContain("زمان ایزو");
      });

      it("should handle duration format", () => {
        const msg = localeError({
          code: "invalid_format",
          format: "duration",
          input: "abc",
          path: [],
        } as any);
        expect(msg).toContain("مدت زمان ایزو");
      });

      it("should handle ipv4 format", () => {
        const msg = localeError({
          code: "invalid_format",
          format: "ipv4",
          input: "abc",
          path: [],
        } as any);
        expect(msg).toContain("IPv4");
      });

      it("should handle ipv6 format", () => {
        const msg = localeError({
          code: "invalid_format",
          format: "ipv6",
          input: "abc",
          path: [],
        } as any);
        expect(msg).toContain("IPv6");
      });

      it("should handle cidrv4 format", () => {
        const msg = localeError({
          code: "invalid_format",
          format: "cidrv4",
          input: "abc",
          path: [],
        } as any);
        expect(msg).toContain("IPv4");
      });

      it("should handle cidrv6 format", () => {
        const msg = localeError({
          code: "invalid_format",
          format: "cidrv6",
          input: "abc",
          path: [],
        } as any);
        expect(msg).toContain("IPv6");
      });

      it("should handle base64 format", () => {
        const msg = localeError({
          code: "invalid_format",
          format: "base64",
          input: "abc",
          path: [],
        } as any);
        expect(msg).toContain("base64");
      });

      it("should handle base64url format", () => {
        const msg = localeError({
          code: "invalid_format",
          format: "base64url",
          input: "abc",
          path: [],
        } as any);
        expect(msg).toContain("base64url");
      });

      it("should handle json_string format", () => {
        const msg = localeError({
          code: "invalid_format",
          format: "json_string",
          input: "abc",
          path: [],
        } as any);
        expect(msg).toContain("JSON");
      });

      it("should handle e164 format", () => {
        const msg = localeError({
          code: "invalid_format",
          format: "e164",
          input: "abc",
          path: [],
        } as any);
        expect(msg).toContain("E.164");
      });

      it("should handle jwt format", () => {
        const msg = localeError({
          code: "invalid_format",
          format: "jwt",
          input: "abc",
          path: [],
        } as any);
        expect(msg).toContain("JWT");
      });

      it("should handle template_literal format", () => {
        const msg = localeError({
          code: "invalid_format",
          format: "template_literal",
          input: "abc",
          path: [],
        } as any);
        expect(msg).toContain("ورودی");
      });

      it("should handle unknown format not in dictionary", () => {
        const msg = localeError({
          code: "invalid_format",
          format: "some_unknown_format",
          input: "abc",
          path: [],
        } as any);
        expect(msg).toContain("some_unknown_format");
        expect(msg).toContain("نامعتبر");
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
        expect(msg).toContain("عدد نامعتبر");
        expect(msg).toContain("مضرب");
        expect(msg).toContain("3");
      });
    });

    describe("unrecognized_keys", () => {
      it("should handle single unrecognized key", () => {
        const msg = localeError({
          code: "unrecognized_keys",
          keys: ["foo"],
          input: {},
          path: [],
        } as any);
        expect(msg).toContain("کلید");
        expect(msg).toContain("ناشناس");
        expect(msg).toContain("foo");
        expect(msg).not.toContain("های");
      });

      it("should handle multiple unrecognized keys", () => {
        const msg = localeError({
          code: "unrecognized_keys",
          keys: ["foo", "bar"],
          input: {},
          path: [],
        } as any);
        expect(msg).toContain("کلیدهای");
        expect(msg).toContain("ناشناس");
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
        expect(msg).toContain("کلید ناشناس");
        expect(msg).toContain("object");
      });
    });

    describe("invalid_union", () => {
      it("should handle invalid_union", () => {
        const msg = localeError({
          code: "invalid_union",
          errors: [],
          input: "abc",
          path: [],
        } as any);
        expect(msg).toContain("ورودی نامعتبر");
      });
    });

    describe("invalid_element", () => {
      it("should handle invalid_element", () => {
        const msg = localeError({
          code: "invalid_element",
          origin: "array",
          input: [],
          path: [],
        } as any);
        expect(msg).toContain("مقدار نامعتبر");
        expect(msg).toContain("array");
      });
    });

    describe("default case", () => {
      it("should handle unknown issue codes", () => {
        const msg = localeError({
          code: "some_unknown_code",
          input: "abc",
          path: [],
        } as any);
        expect(msg).toContain("ورودی نامعتبر");
      });
    });
  });

  describe("multiple invocations", () => {
    it("should return independent localeError functions", () => {
      const result1 = subject();
      const result2 = subject();
      expect(result1.localeError).toBeDefined();
      expect(result2.localeError).toBeDefined();
      expect(result1.localeError).not.toBe(result2.localeError);
    });
  });
});