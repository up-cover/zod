import { describe, it, expect } from "vitest";
import * as subject from "./doc.js";

describe("Doc", () => {
  describe("constructor", () => {
    it("should create a Doc with default empty args", () => {
      const doc = new subject.Doc();
      expect(doc.args).toEqual([]);
      expect(doc.content).toEqual([]);
      expect(doc.indent).toBe(0);
    });

    it("should create a Doc with provided args", () => {
      const doc = new subject.Doc(["a", "b"]);
      expect(doc.args).toEqual(["a", "b"]);
    });
  });

  describe("write", () => {
    it("should write a simple string line", () => {
      const doc = new subject.Doc();
      doc.write("hello");
      expect(doc.content).toEqual(["hello"]);
    });

    it("should write multiple lines from a single string", () => {
      const doc = new subject.Doc();
      doc.write("line1\nline2\nline3");
      expect(doc.content).toEqual(["line1", "line2", "line3"]);
    });

    it("should filter out empty lines", () => {
      const doc = new subject.Doc();
      doc.write("line1\n\nline2\n\n");
      expect(doc.content).toEqual(["line1", "line2"]);
    });

    it("should dedent lines based on minimum indentation", () => {
      const doc = new subject.Doc();
      doc.write("  line1\n    line2\n  line3");
      expect(doc.content).toEqual(["line1", "  line2", "line3"]);
    });

    it("should apply current indent level when writing", () => {
      const doc = new subject.Doc();
      doc.indent = 2;
      doc.write("hello");
      expect(doc.content).toEqual(["    hello"]);
    });

    it("should handle a ModeWriter function", () => {
      const doc = new subject.Doc();
      const calls: Array<{ execution: string }> = [];
      const writer = (_doc: subject.Doc, modes: { execution: "sync" | "async" }) => {
        calls.push({ execution: modes.execution });
        _doc.write(`mode: ${modes.execution}`);
      };
      doc.write(writer);
      expect(calls).toEqual([{ execution: "sync" }, { execution: "async" }]);
      expect(doc.content).toEqual(["mode: sync", "mode: async"]);
    });

    it("should handle lines with no indentation", () => {
      const doc = new subject.Doc();
      doc.write("no indent");
      expect(doc.content).toEqual(["no indent"]);
    });

    it("should handle a single line with indentation", () => {
      const doc = new subject.Doc();
      doc.write("    indented");
      expect(doc.content).toEqual(["indented"]);
    });
  });

  describe("indented", () => {
    it("should increase and decrease indent around callback", () => {
      const doc = new subject.Doc();
      expect(doc.indent).toBe(0);
      doc.indented((d) => {
        expect(d.indent).toBe(1);
        d.write("inside");
      });
      expect(doc.indent).toBe(0);
      expect(doc.content).toEqual(["  inside"]);
    });

    it("should support nested indentation", () => {
      const doc = new subject.Doc();
      doc.write("level0");
      doc.indented((d) => {
        d.write("level1");
        d.indented((d2) => {
          d2.write("level2");
        });
      });
      expect(doc.content).toEqual(["level0", "  level1", "    level2"]);
    });
  });

  describe("compile", () => {
    it("should compile a function with no args and no content", () => {
      const doc = new subject.Doc();
      const fn = doc.compile();
      expect(typeof fn).toBe("function");
      expect(fn()).toBeUndefined();
    });

    it("should compile a function that returns a value", () => {
      const doc = new subject.Doc();
      doc.write("return 42");
      const fn = doc.compile();
      expect(fn()).toBe(42);
    });

    it("should compile a function with args", () => {
      const doc = new subject.Doc(["a", "b"]);
      doc.write("return a + b");
      const fn = doc.compile();
      expect(fn(3, 4)).toBe(7);
    });

    it("should compile a function with multiple lines", () => {
      const doc = new subject.Doc(["x"]);
      doc.write("const y = x * 2");
      doc.write("return y + 1");
      const fn = doc.compile();
      expect(fn(5)).toBe(11);
    });

    it("should compile with indented content", () => {
      const doc = new subject.Doc(["x"]);
      doc.write("if (x > 0) {");
      doc.indented((d) => {
        d.write("return true");
      });
      doc.write("}");
      doc.write("return false");
      const fn = doc.compile();
      expect(fn(1)).toBe(true);
      expect(fn(-1)).toBe(false);
    });
  });

  describe("edge cases", () => {
    it("should handle write with dedenting multiline strings with varying indentation", () => {
      const doc = new subject.Doc();
      doc.write("      a\n        b\n      c");
      expect(doc.content).toEqual(["a", "  b", "c"]);
    });

    it("should handle ModeWriter that does nothing", () => {
      const doc = new subject.Doc();
      const noop = (_d: subject.Doc, _modes: { execution: "sync" | "async" }) => {};
      doc.write(noop);
      expect(doc.content).toEqual([]);
    });

    it("should handle write with single indented line and indent level", () => {
      const doc = new subject.Doc();
      doc.indent = 1;
      doc.write("    code");
      expect(doc.content).toEqual(["  code"]);
    });

    it("should handle compile with empty content array", () => {
      const doc = new subject.Doc(["x"]);
      const fn = doc.compile();
      expect(fn(42)).toBeUndefined();
    });

    it("should export Doc class", () => {
      expect(subject.Doc).toBeDefined();
      expect(typeof subject.Doc).toBe("function");
    });
  });
});