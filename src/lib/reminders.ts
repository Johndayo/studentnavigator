export type ReminderItem = { key: string; title: string; body: string; days: number };

/** Steps due within this many days (or overdue) trigger a reminder. */
export const REMINDER_WINDOW_DAYS = 2;

export const daysUntil = (iso: string, now = new Date()) => {
  const today = new Date(now); today.setHours(0, 0, 0, 0);
  const target = new Date(iso + "T00:00:00");
  return Math.ceil((target.getTime() - today.getTime()) / 86400000);
};

/** Keep general deadline cards current while preserving deadlines due today. */
export function filterUpcomingDeadlineAlerts<T extends { date: string }>(alerts: T[], now = new Date()): T[] {
  return alerts.filter((alert) => daysUntil(alert.date, now) >= 0);
}

export const shouldRemind = (days: number) => days <= REMINDER_WINDOW_DAYS;

export const notificationsSupported = () => typeof window !== "undefined" && "Notification" in window;

/** Shows a browser notification for each item at most once per day. */
export function fireReminders(items: ReminderItem[]) {
  if (!notificationsSupported() || Notification.permission !== "granted") return;
  const today = new Date().toISOString().slice(0, 10);
  for (const it of items) {
    const k = `sn-reminded-${it.key}`;
    if (localStorage.getItem(k) === today) continue;
    try { new Notification(it.title, { body: it.body, icon: "/favicon.ico" }); } catch { /* ignore */ }
    localStorage.setItem(k, today);
  }
}
