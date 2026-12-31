const DAY_MS = 86_400_000;
const shown = new Intl.DateTimeFormat('en-US', {
  weekday: 'short',
  month: 'short',
  day: 'numeric',
  timeZone: 'UTC',
});

/** Next Monday to Friday, and the Tuesday after, as the app writes them: "Tue, Jan 12". */
export function nextWeek(now = Date.now()) {
  const untilMonday = (8 - new Date(now).getUTCDay()) % 7 || 7;
  const day = (i: number) => shown.format(now + (untilMonday + i) * DAY_MS);
  return { days: [0, 1, 2, 3, 4].map(day), followUp: day(8) };
}
