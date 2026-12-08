/* Helpers for the demo-slot picker (ported from the prototype). */
export const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
export const MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

export const toMinutes = (hhmm) => {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
};

/** Format minutes-from-midnight (may be negative or >= 1440) as 12h time plus day shift. */
export const formatMinutes = (input) => {
  let mins = input;
  let shift = 0;
  while (mins < 0) {
    mins += 1440;
    shift -= 1;
  }
  while (mins >= 1440) {
    mins -= 1440;
    shift += 1;
  }
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  const ap = h >= 12 ? 'PM' : 'AM';
  const hh = h % 12 === 0 ? 12 : h % 12;
  return { text: `${hh}:${m < 10 ? '0' : ''}${m} ${ap}`, shift };
};

export const nextDays = (count, from = new Date()) =>
  Array.from(
    { length: count },
    (_, i) => new Date(from.getFullYear(), from.getMonth(), from.getDate() + i + 1),
  );

export const shortDate = (d) => `${d.getDate()} ${MONTHS[d.getMonth()]}`;
export const dayLabel = (d) => `${WEEKDAYS[d.getDay()]}, ${shortDate(d)}`;
export const isWeekend = (d) => d.getDay() === 0 || d.getDay() === 6;
