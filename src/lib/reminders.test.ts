import { describe, it, expect } from "vitest";
import { daysUntil, filterUpcomingDeadlineAlerts, shouldRemind } from "./reminders";

describe("reminders", () => {
  const now = new Date("2026-10-03T10:00:00");
  it("counts days until a due date", () => {
    expect(daysUntil("2026-10-05", now)).toBe(2);
    expect(daysUntil("2026-10-01", now)).toBe(-2);
  });
  it("reminds within 2 days or overdue, not later", () => {
    expect(shouldRemind(2)).toBe(true);
    expect(shouldRemind(-1)).toBe(true);
    expect(shouldRemind(3)).toBe(false);
  });
  it("keeps current and future general deadlines but hides past ones", () => {
    const alerts = [
      { id: "past", date: "2026-10-02" },
      { id: "today", date: "2026-10-03" },
      { id: "future", date: "2026-10-04" },
    ];

    expect(filterUpcomingDeadlineAlerts(alerts, now).map((alert) => alert.id)).toEqual(["today", "future"]);
  });
});
