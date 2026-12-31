import { nextWeek } from './nextWeek';

const on = (date: string) => nextWeek(Date.parse(`${date}T12:00:00Z`));

it.each([
  ['a Sunday', '2027-01-10', 'Mon, Jan 11', 'Fri, Jan 15', 'Tue, Jan 19'],
  ['a Monday', '2027-01-11', 'Mon, Jan 18', 'Fri, Jan 22', 'Tue, Jan 26'],
  ['the end of a year', '2026-12-31', 'Mon, Jan 4', 'Fri, Jan 8', 'Tue, Jan 12'],
])('on %s, shows only days still to come', (_, today, first, last, followUp) => {
  const week = on(today);
  expect(week.days).toHaveLength(5);
  expect([week.days[0], week.days[4], week.followUp]).toEqual([first, last, followUp]);
});
