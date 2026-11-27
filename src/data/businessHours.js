export const WEEKLY_BUSINESS_HOURS = [
  { dayOfWeek: 'Sunday', opensAt: null, closesAt: null },
  { dayOfWeek: 'Monday', opensAt: null, closesAt: null },
  { dayOfWeek: 'Tuesday', opensAt: '10:00', closesAt: '15:00' },
  { dayOfWeek: 'Wednesday', opensAt: '10:00', closesAt: '20:00' },
  { dayOfWeek: 'Thursday', opensAt: '10:00', closesAt: '20:30' },
  { dayOfWeek: 'Friday', opensAt: '10:00', closesAt: '15:00' },
  { dayOfWeek: 'Saturday', opensAt: '08:00', closesAt: '17:00' },
];

const HOURS_IN_HALF_DAY = 12;

export function isClosedAllDay({ opensAt, closesAt }) {
  return opensAt === null || closesAt === null;
}

export function formatTwentyFourHourTimeForDisplay(twentyFourHourTime) {
  const [hourText, minuteText] = twentyFourHourTime.split(':');
  const hourOfDay = Number(hourText);
  const meridiemSuffix = hourOfDay >= HOURS_IN_HALF_DAY ? 'pm' : 'am';
  const twelveHourClockHour = hourOfDay % HOURS_IN_HALF_DAY || HOURS_IN_HALF_DAY;

  return `${twelveHourClockHour}:${minuteText}${meridiemSuffix}`;
}

export function formatOpeningHoursForDisplay({ opensAt, closesAt }) {
  return `${formatTwentyFourHourTimeForDisplay(opensAt)} - ${formatTwentyFourHourTimeForDisplay(closesAt)}`;
}
