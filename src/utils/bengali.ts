const BENGALI_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];

export function toBengaliDigits(value: number | string): string {
  return String(value).replace(/\d/g, (digit) => BENGALI_DIGITS[Number(digit)] ?? digit);
}

export function padBengaliTwo(value: number): string {
  return toBengaliDigits(String(Math.max(0, Math.floor(value))).padStart(2, '0'));
}

export const EVENT_CONFIG = {
  organizer: 'আব্দুল কাদের ফাউন্ডেশন',
  headline: 'দেখা হবে, কথা হবে, আড্ডা হবে, হবে স্মৃতিচারণ',
  dateLabel: '২৬ ডিসেম্বর ২০২৬, শনিবার',
  shortDateLabel: '২৬ ডিসেম্বর, শনিবার',
  timeLabel: 'সকাল ৯:০০ টা থেকে সারাদিন',
  location: 'লেকশোর রিসোর্ট, কাপ্তাই',
  baseFare: 100,
  targetIso: '2026-12-26T09:00:00+06:00',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=' +
    encodeURIComponent('Lakeshore Resort Kaptai Bangladesh'),
} as const;

export function downloadEventIcs(): void {
  const icsLines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Abdul Kader Foundation//Picnic 2026//BN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    'UID:akf-kaptai-picnic-20261226@abdulkaderfoundation',
    'DTSTAMP:20261219T080000Z',
    'DTSTART:20261226T030000Z',
    'DTEND:20261226T120000Z',
    'SUMMARY:আব্দুল কাদের ফাউন্ডেশন — দিনব্যাপী পিকনিক',
    'LOCATION:লেকশোর রিসোর্ট, কাপ্তাই',
    'DESCRIPTION:দেখা হবে, কথা হবে, আড্ডা হবে, হবে স্মৃতিচারণ। বেইস ফেয়ার ১০০ টাকা জনপ্রতি (বেশি কন্ট্রিবিউট করতে চাইলে মোস্ট ওয়েলকাম)।',
    'STATUS:CONFIRMED',
    'END:VEVENT',
    'END:VCALENDAR',
  ];

  const blob = new Blob([icsLines.join('\r\n')], {
    type: 'text/calendar;charset=utf-8',
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'abdul-kader-foundation-picnic-kaptai.ics';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
