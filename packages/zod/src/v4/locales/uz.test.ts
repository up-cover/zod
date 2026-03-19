import { expect } from "chai";
import { $ZodStringFormats } from "../core/checks.js";
import * as errors from "../core/errors.js";
import * as util from "../core/util.js";

describe("uz.ts", () => {
  it("should return the correct error message for invalid_type", () => {
    const issue = {
      code: "invalid_type",
      expected: "string",
      input: 123,
    };
    const error = error(issue);
    expect(error).to.equal("Noto‘g‘ri kirish: kutilgan string, qabul qilingan raqam");
  });

  it("should return the correct error message for invalid_value", () => {
    const issue = {
      code: "invalid_value",
      values: [123, "abc"],
    };
    const error = error(issue);
    expect(error).to.equal("Noto‘g‘ri variant: quyidagilardan biri kutilgan 123|abc");
  });

  it("should return the correct error message for too_big", () => {
    const issue = {
      code: "too_big",
      maximum: 10,
      inclusive: true,
      origin: "string",
    };
    const error = error(issue);
    expect(error).to.equal("Juda katta: kutilgan string <=10");
  });

  it("should return the correct error message for too_small", () => {
    const issue = {
      code: "too_small",
      minimum: 10,
      inclusive: true,
      origin: "string",
    };
    const error = error(issue);
    expect(error).to.equal("Juda kichik: kutilgan string >=10");
  });

  it("should return the correct error message for invalid_format", () => {
    const issue = {
      code: "invalid_format",
      format: "starts_with",
      prefix: "abc",
    };
    const error = error(issue);
    expect(error).to.equal("Noto‘g‘ri satr: \"abc\" bilan boshlanishi kerak");
  });

  it("should return the correct error message for not_multiple_of", () => {
    const issue = {
      code: "not_multiple_of",
      divisor: 2,
      origin: "string",
    };
    const error = error(issue);
    expect(error).to.equal("Noto‘g‘ri raqam: 2 ning karralisi bo‘lishi kerak");
  });

  it("should return the correct error message for unrecognized_keys", () => {
    const issue = {
      code: "unrecognized_keys",
      keys: ["abc"],
    };
    const error = error(issue);
    expect(error).to.equal("Noma’lum kalitlar: abc");
  });

  it("should return the correct error message for invalid_key", () => {
    const issue = {
      code: "invalid_key",
      origin: "string",
    };
    const error = error(issue);
    expect(error).to.equal("abc dagi kalit noto‘g‘ri");
  });

  it("should return the correct error message for invalid_union", () => {
    const issue = {
      code: "invalid_union",
      origin: "string",
    };
    const error = error(issue);
    expect(error).to.equal("Noto‘g‘ri kirish");
  });

  it("should return the correct error message for invalid_element", () => {
    const issue = {
      code: "invalid_element",
      origin: "string",
    };
    const error = error(issue);
    expect(error).to.equal("abc da noto‘g‘ri qiymat");
  });
});