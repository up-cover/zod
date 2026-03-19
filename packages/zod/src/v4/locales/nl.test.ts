import { describe, it, expect } from "vitest";
import subject from "./nl.js";

describe("nl locale", () => {
  it("should export a default function that returns an object with localeError", () => {
    const result = subject();
    expect(result).toBeDefined();
    expect(typeof result.localeError).toBe("function");
  });

  describe("invalid_type", () => {
    it("should handle basic type mismatch", () => {
      const { localeError } = subject();
      const msg = localeError({
        code: "invalid_type",
        expected: "string",
        input: 42,
        path: [],
        message: "",
      });
      expect(msg).toContain("Ongeldige invoer");
      expect(msg).toContain("verwacht string");
      expect(msg).toContain("getal");
    });

    it("should handle expected number type with TypeDictionary", () => {
      const { localeError } = subject();
      const msg = localeError({
        code: "invalid_type",
        expected: "number",
        input: "hello",
        path: [],
        message: "",
      });
      expect(msg).toContain("verwacht getal");
      expect(msg).toContain("ontving string");
    });

    it("should handle expected nan type with TypeDictionary", () => {
      const { localeError } = subject();
      const msg = localeError({
        code: "invalid_type",
        expected: "nan",
        input: "hello",
        path: [],
        message: "",
      });
      expect(msg).toContain("verwacht NaN");
    });

    it("should handle instanceof (uppercase expected)", () => {
      const { localeError } = subject();
      const msg = localeError({
        code: "invalid_type",
        expected: "Date",
        input: "hello",
        path: [],
        message: "",
      });
      expect(msg).toContain("instanceof Date");
    });

    it("should handle expected type not in TypeDictionary", () => {
      const { localeError } = subject();
      const msg = localeError({
        code: "invalid_type",
        expected: "boolean",
        input: "hello",
        path: [],
        message: "",
      });
      expect(msg).toContain("verwacht boolean");
    });

    it("should handle undefined input", () => {
      const { localeError } = subject();
      const msg = localeError({
        code: "invalid_type",
        expected: "string",
        input: undefined,
        path: [],
        message: "",
      });
      expect(msg).toContain("verwacht string");
      expect(msg).toContain("ontving undefined");
    });

    it("should handle null input", () => {
      const { localeError } = subject();
      const msg = localeError({
        code: "invalid_type",
        expected: "string",
        input: null,
        path: [],
        message: "",
      });
      expect(msg).toContain("ontving null");
    });

    it("should handle NaN input for received TypeDictionary", () => {
      const { localeError } = subject();
      const msg = localeError({
        code: "invalid_type",
        expected: "string",
        input: NaN,
        path: [],
        message: "",
      });
      expect(msg).toContain("ontving NaN");
    });
  });

  describe("invalid_value", () => {
    it("should handle single value", () => {
      const { localeError } = subject();
      const msg = localeError({
        code: "invalid_value",
        values: ["hello"],
        input: "world",
        path: [],
        message: "",
      });
      expect(msg).toContain("Ongeldige invoer: verwacht");
      expect(msg).toContain('"hello"');
    });

    it("should handle multiple values", () => {
      const { localeError } = subject();
      const msg = localeError({
        code: "invalid_value",
        values: ["a", "b", "c"],
        input: "d",
        path: [],
        message: "",
      });
      expect(msg).toContain("Ongeldige optie");
      expect(msg).toContain("verwacht één van");
    });
  });

  describe("too_big", () => {
    it("should handle string with inclusive", () => {
      const { localeError } = subject();
      const msg = localeError({
        code: "too_big",
        origin: "string",
        maximum: 5,
        inclusive: true,
        input: "toolong",
        path: [],
        message: "",
      });
      expect(msg).toContain("Te lang");
      expect(msg).toContain("<=5");
      expect(msg).toContain("tekens");
      expect(msg).toContain("heeft");
    });

    it("should handle string with non-inclusive", () => {
      const { localeError } = subject();
      const msg = localeError({
        code: "too_big",
        origin: "string",
        maximum: 5,
        inclusive: false,
        input: "toolong",
        path: [],
        message: "",
      });
      expect(msg).toContain("<5");
      expect(msg).not.toContain("<=5");
    });

    it("should handle array origin", () => {
      const { localeError } = subject();
      const msg = localeError({
        code: "too_big",
        origin: "array",
        maximum: 3,
        inclusive: true,
        input: [1, 2, 3, 4],
        path: [],
        message: "",
      });
      expect(msg).toContain("Te groot");
      expect(msg).toContain("elementen");
    });

    it("should handle set origin", () => {
      const { localeError } = subject();
      const msg = localeError({
        code: "too_big",
        origin: "set",
        maximum: 3,
        inclusive: true,
        input: new Set([1, 2, 3, 4]),
        path: [],
        message: "",
      });
      expect(msg).toContain("Te groot");
      expect(msg).toContain("elementen");
    });

    it("should handle file origin", () => {
      const { localeError } = subject();
      const msg = localeError({
        code: "too_big",
        origin: "file",
        maximum: 1024,
        inclusive: true,
        input: "file",
        path: [],
        message: "",
      });
      expect(msg).toContain("Te groot");
      expect(msg).toContain("bytes");
    });

    it("should handle date origin", () => {
      const { localeError } = subject();
      const msg = localeError({
        code: "too_big",
        origin: "date",
        maximum: 1000,
        inclusive: true,
        input: new Date(),
        path: [],
        message: "",
      });
      expect(msg).toContain("Te laat");
    });

    it("should handle number origin (no sizing)", () => {
      const { localeError } = subject();
      const msg = localeError({
        code: "too_big",
        origin: "number",
        maximum: 100,
        inclusive: true,
        input: 200,
        path: [],
        message: "",
      });
      expect(msg).toContain("Te groot");
      expect(msg).toContain("<=100");
      expect(msg).toContain("is");
    });

    it("should handle bigint origin (no sizing)", () => {
      const { localeError } = subject();
      const msg = localeError({
        code: "too_big",
        origin: "bigint",
        maximum: 100,
        inclusive: false,
        input: 200n,
        path: [],
        message: "",
      });
      expect(msg).toContain("Te groot");
      expect(msg).toContain("<100");
      expect(msg).toContain("is");
    });
  });

  describe("too_small", () => {
    it("should handle string with inclusive", () => {
      const { localeError } = subject();
      const msg = localeError({
        code: "too_small",
        origin: "string",
        minimum: 5,
        inclusive: true,
        input: "hi",
        path: [],
        message: "",
      });
      expect(msg).toContain("Te kort");
      expect(msg).toContain(">=5");
      expect(msg).toContain("tekens");
      expect(msg).toContain("heeft");
    });

    it("should handle string with non-inclusive", () => {
      const { localeError } = subject();
      const msg = localeError({
        code: "too_small",
        origin: "string",
        minimum: 5,
        inclusive: false,
        input: "hi",
        path: [],
        message: "",
      });
      expect(msg).toContain(">5");
      expect(msg).not.toContain(">=5");
    });

    it("should handle array origin", () => {
      const { localeError } = subject();
      const msg = localeError({
        code: "too_small",
        origin: "array",
        minimum: 3,
        inclusive: true,
        input: [1],
        path: [],
        message: "",
      });
      expect(msg).toContain("Te klein");
      expect(msg).toContain("elementen");
    });

    it("should handle set origin", () => {
      const { localeError } = subject();
      const msg = localeError({
        code: "too_small",
        origin: "set",
        minimum: 3,
        inclusive: true,
        input: new Set([1]),
        path: [],
        message: "",
      });
      expect(msg).toContain("Te klein");
      expect(msg).toContain("elementen");
    });

    it("should handle file origin", () => {
      const { localeError } = subject();
      const msg = localeError({
        code: "too_small",
        origin: "file",
        minimum: 100,
        inclusive: true,
        input: "file",
        path: [],
        message: "",
      });
      expect(msg).toContain("Te klein");
      expect(msg).toContain("bytes");
    });

    it("should handle date origin", () => {
      const { localeError } = subject();
      const msg = localeError({
        code: "too_small",
        origin: "date",
        minimum: 1000,
        inclusive: true,
        input: new Date(),
        path: [],
        message: "",
      });
      expect(msg).toContain("Te vroeg");
    });

    it("should handle number origin (no sizing)", () => {
      const { localeError } = subject();
      const msg = localeError({
        code: "too_small",
        origin: "number",
        minimum: 10,
        inclusive: true,
        input: 1,
        path: [],
        message: "",
      });
      expect(msg).toContain("Te klein");
      expect(msg).toContain(">=10");
      expect(msg).toContain("is");
    });

    it("should handle bigint origin (no sizing)", () => {
      const { localeError } = subject();
      const msg = localeError({
        code: "too_small",
        origin: "bigint",
        minimum: 10,
        inclusive: false,
        input: 1n,
        path: [],
        message: "",
      });
      expect(msg).toContain("Te klein");
      expect(msg).toContain(">10");
      expect(msg).toContain("is");
    });
  });

  describe("invalid_format", () => {
    it("should handle starts_with format", () => {
      const { localeError } = subject();
      const msg = localeError({
        code: "invalid_format",
        format: "starts_with",
        prefix: "abc",
        input: "xyz",
        path: [],
        message: "",
      } as any);
      expect(msg).toContain('moet met "abc" beginnen');
    });

    it("should handle ends_with format", () => {
      const { localeError } = subject();
      const msg = localeError({
        code: "invalid_format",
        format: "ends_with",
        suffix: "xyz",
        input: "abc",
        path: [],
        message: "",
      } as any);
      expect(msg).toContain('moet op "xyz" eindigen');
    });

    it("should handle includes format", () => {
      const { localeError } = subject();
      const msg = localeError({
        code: "invalid_format",
        format: "includes",
        includes: "foo",
        input: "bar",
        path: [],
        message: "",
      } as any);
      expect(msg).toContain('moet "foo" bevatten');
    });

    it("should handle regex format", () => {
      const { localeError } = subject();
      const msg = localeError({
        code: "invalid_format",
        format: "regex",
        pattern: "/abc/",
        input: "xyz",
        path: [],
        message: "",
      } as any);
      expect(msg).toContain("moet overeenkomen met patroon /abc/");
    });

    it("should handle email format", () => {
      const { localeError } = subject();
      const msg = localeError({
        code: "invalid_format",
        format: "email",
        input: "invalid",
        path: [],
        message: "",
      } as any);
      expect(msg).toContain("emailadres");
    });

    it("should handle url format", () => {
      const { localeError } = subject();
      const msg = localeError({
        code: "invalid_format",
        format: "url",
        input: "invalid",
        path: [],
        message: "",
      } as any);
      expect(msg).toContain("URL");
    });

    it("should handle emoji format", () => {
      const { localeError } = subject();
      const msg = localeError({
        code: "invalid_format",
        format: "emoji",
        input: "invalid",
        path: [],
        message: "",
      } as any);
      expect(msg).toContain("emoji");
    });

    it("should handle uuid format", () => {
      const { localeError } = subject();
      const msg = localeError({
        code: "invalid_format",
        format: "uuid",
        input: "invalid",
        path: [],
        message: "",
      } as any);
      expect(msg).toContain("UUID");
    });

    it("should handle uuidv4 format", () => {
      const { localeError } = subject();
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
      const { localeError } = subject();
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
      const { localeError } = subject();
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
      const { localeError } = subject();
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
      const { localeError } = subject();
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
      const { localeError } = subject();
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
      const { localeError } = subject();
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
      const { localeError } = subject();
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
      const { localeError } = subject();
      const msg = localeError({
        code: "invalid_format",
        format: "ksuid",
        input: "invalid",
        path: [],
        message: "",
      } as any);
      expect(msg).toContain("KSUID");
    });

    it("should handle datetime format", () => {
      const { localeError } = subject();
      const msg = localeError({
        code: "invalid_format",
        format: "datetime",
        input: "invalid",
        path: [],
        message: "",
      } as any);
      expect(msg).toContain("ISO datum en tijd");
    });

    it("should handle date format", () => {
      const { localeError } = subject();
      const msg = localeError({
        code: "invalid_format",
        format: "date",
        input: "invalid",
        path: [],
        message: "",
      } as any);
      expect(msg).toContain("ISO datum");
    });

    it("should handle time format", () => {
      const { localeError } = subject();
      const msg = localeError({
        code: "invalid_format",
        format: "time",
        input: "invalid",
        path: [],
        message: "",
      } as any);
      expect(msg).toContain("ISO tijd");
    });

    it("should handle duration format", () => {
      const { localeError } = subject();
      const msg = localeError({
        code: "invalid_format",
        format: "duration",
        input: "invalid",
        path: [],
        message: "",
      } as any);
      expect(msg).toContain("ISO duur");
    });

    it("should handle ipv4 format", () => {
      const { localeError } = subject();
      const msg = localeError({
        code: "invalid_format",
        format: "ipv4",
        input: "invalid",
        path: [],
        message: "",
      } as any);
      expect(msg).toContain("IPv4-adres");
    });

    it("should handle ipv6 format", () => {
      const { localeError } = subject();
      const msg = localeError({
        code: "invalid_format",
        format: "ipv6",
        input: "invalid",
        path: [],
        message: "",
      } as any);
      expect(msg).toContain("IPv6-adres");
    });

    it("should handle cidrv4 format", () => {
      const { localeError } = subject();
      const msg = localeError({
        code: "invalid_format",
        format: "cidrv4",
        input: "invalid",
        path: [],
        message: "",
      } as any);
      expect(msg).toContain("IPv4-bereik");
    });

    it("should handle cidrv6 format", () => {
      const { localeError } = subject();
      const msg = localeError({
        code: "invalid_format",
        format: "cidrv6",
        input: "invalid",
        path: [],
        message: "",
      } as any);
      expect(msg).toContain("IPv6-bereik");
    });

    it("should handle base64 format", () => {
      const { localeError } = subject();
      const msg = localeError({
        code: "invalid_format",
        format: "base64",
        input: "invalid",
        path: [],
        message: "",
      } as any);
      expect(msg).toContain("base64-gecodeerde tekst");
    });

    it("should handle base64url format", () => {
      const { localeError } = subject();
      const msg = localeError({
        code: "invalid_format",
        format: "base64url",
        input: "invalid",
        path: [],
        message: "",
      } as any);
      expect(msg).toContain("base64 URL-gecodeerde tekst");
    });

    it("should handle json_string format", () => {
      const { localeError } = subject();
      const msg = localeError({
        code: "invalid_format",
        format: "json_string",
        input: "invalid",
        path: [],
        message: "",
      } as any);
      expect(msg).toContain("JSON string");
    });

    it("should handle e164 format", () => {
      const { localeError } = subject();
      const msg = localeError({
        code: "invalid_format",
        format: "e164",
        input: "invalid",
        path: [],
        message: "",
      } as any);
      expect(msg).toContain("E.164-nummer");
    });

    it("should handle jwt format", () => {
      const { localeError } = subject();
      const msg = localeError({
        code: "invalid_format",
        format: "jwt",
        input: "invalid",
        path: [],
        message: "",
      } as any);
      expect(msg).toContain("JWT");
    });

    it("should handle template_literal format", () => {
      const { localeError } = subject();
      const msg = localeError({
        code: "invalid_format",
        format: "template_literal",
        input: "invalid",
        path: [],
        message: "",
      } as any);
      expect(msg).toContain("invoer");
    });

    it("should handle unknown format not in dictionary", () => {
      const { localeError } = subject();
      const msg = localeError({
        code: "invalid_format",
        format: "some_unknown_format",
        input: "invalid",
        path: [],
        message: "",
      } as any);
      expect(msg).toContain("Ongeldig:");
      expect(msg).toContain("some_unknown_format");
    });
  });

  describe("not_multiple_of", () => {
    it("should return correct message", () => {
      const { localeError } = subject();
      const msg = localeError({
        code: "not_multiple_of",
        divisor: 3,
        input: 7,
        path: [],
        message: "",
      });
      expect(msg).toContain("veelvoud van 3");
    });
  });

  describe("unrecognized_keys", () => {
    it("should handle single key", () => {
      const { localeError } = subject();
      const msg = localeError({
        code: "unrecognized_keys",
        keys: ["foo"],
        input: { foo: 1 },
        path: [],
        message: "",
      });
      expect(msg).toContain("Onbekende key:");
      expect(msg).not.toContain("keys:");
    });

    it("should handle multiple keys", () => {
      const { localeError } = subject();
      const msg = localeError({
        code: "unrecognized_keys",
        keys: ["foo", "bar"],
        input: { foo: 1, bar: 2 },
        path: [],
        message: "",
      });
      expect(msg).toContain("Onbekende keys:");
    });
  });

  describe("invalid_key", () => {
    it("should return correct message", () => {
      const { localeError } = subject();
      const msg = localeError({
        code: "invalid_key",
        origin: "record",
        input: "bad_key",
        path: [],
        message: "",
      } as any);
      expect(msg).toContain("Ongeldige key in record");
    });
  });

  describe("invalid_union", () => {
    it("should return correct message", () => {
      const { localeError } = subject();
      const msg = localeError({
        code: "invalid_union",
        errors: [],
        input: "invalid",
        path: [],
        message: "",
      });
      expect(msg).toBe("Ongeldige invoer");
    });
  });

  describe("invalid_element", () => {
    it("should return correct message for array", () => {
      const { localeError } = subject();
      const msg = localeError({
        code: "invalid_element",
        origin: "array",
        input: "invalid",
        path: [],
        message: "",
      } as any);
      expect(msg).toContain("Ongeldige waarde in array");
    });

    it("should return correct message for set", () => {
      const { localeError } = subject();
      const msg = localeError({
        code: "invalid_element",
        origin: "set",
        input: "invalid",
        path: [],
        message: "",
      } as any);
      expect(msg).toContain("Ongeldige waarde in set");
    });
  });

  describe("default/unknown code", () => {
    it("should return Ongeldige invoer for unknown codes", () => {
      const { localeError } = subject();
      const msg = localeError({
        code: "custom" as any,
        input: "invalid",
        path: [],
        message: "",
      } as any);
      expect(msg).toBe("Ongeldige invoer");
    });
  });

  describe("getSizing with unknown origin", () => {
    it("should handle unknown origin in too_big (no sizing)", () => {
      const { localeError } = subject();
      const msg = localeError({
        code: "too_big",
        origin: "unknown_origin",
        maximum: 10,
        inclusive: true,
        input: 20,
        path: [],
        message: "",
      } as any);
      expect(msg).toContain("Te groot");
      expect(msg).toContain("<=10");
      expect(msg).toContain("is");
    });

    it("should handle unknown origin in too_small (no sizing)", () => {
      const { localeError } = subject();
      const msg = localeError({
        code: "too_small",
        origin: "unknown_origin",
        minimum: 10,
        inclusive: true,
        input: 1,
        path: [],
        message: "",
      } as any);
      expect(msg).toContain("Te klein");
      expect(msg).toContain(">=10");
      expect(msg).toContain("is");
    });
  });

  describe("multiple invocations create independent error maps", () => {
    it("should return independent error maps", () => {
      const result1 = subject();
      const result2 = subject();
      expect(result1.localeError).not.toBe(result2.localeError);
    });
  });

  describe("input types for parsedType coverage", () => {
    it("should handle boolean input", () => {
      const { localeError } = subject();
      const msg = localeError({
        code: "invalid_type",
        expected: "string",
        input: true,
        path: [],
        message: "",
      });
      expect(msg).toContain("ontving boolean");
    });

    it("should handle bigint input", () => {
      const { localeError } = subject();
      const msg = localeError({
        code: "invalid_type",
        expected: "string",
        input: 42n,
        path: [],
        message: "",
      });
      expect(msg).toContain("ontving bigint");
    });

    it("should handle symbol input", () => {
      const { localeError } = subject();
      const msg = localeError({
        code: "invalid_type",
        expected: "string",
        input: Symbol("test"),
        path: [],
        message: "",
      });
      expect(msg).toContain("ontving symbol");
    });

    it("should handle function input", () => {
      const { localeError } = subject();
      const msg = localeError({
        code: "invalid_type",
        expected: "string",
        input: () => {},
        path: [],
        message: "",
      });
      expect(msg).toContain("ontving function");
    });

    it("should handle array input", () => {
      const { localeError } = subject();
      const msg = localeError({
        code: "invalid_type",
        expected: "string",
        input: [1, 2, 3],
        path: [],
        message: "",
      });
      expect(msg).toContain("ontving array");
    });

    it("should handle object input", () => {
      const { localeError } = subject();
      const msg = localeError({
        code: "invalid_type",
        expected: "string",
        input: { key: "value" },
        path: [],
        message: "",
      });
      expect(msg).toContain("ontving object");
    });
  });
});