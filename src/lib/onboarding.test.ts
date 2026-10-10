import { describe, it, expect } from "vitest";
import { stageStartIndex } from "./onboarding";

const ids = ["jamb-caps", "acceptance-fee", "course-registration", "school-fees", "begin-classes", "examination"];

describe("stageStartIndex", () => {
  it("just admitted starts at the first task", () => expect(stageStartIndex("admitted", ids)).toBe(0));
  it("registering starts at course registration", () => expect(stageStartIndex("registering", ids)).toBe(2));
  it("already in class starts at begin classes", () => expect(stageStartIndex("in_class", ids)).toBe(4));
  it("falls back to the first task when the school's guide lacks that task", () =>
    expect(stageStartIndex("in_class", ["a", "b"])).toBe(0));
});
