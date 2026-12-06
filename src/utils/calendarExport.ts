import { Language, weddingData } from '../data/weddingData';

function formatIcsDate(iso: string): string {
  return new Date(iso)
    .toISOString()
    .replace(/[-:]/g, '')
    .replace(/\.\d{3}Z$/, 'Z');
}

export function downloadWeddingCalendarEvent(language: Language) {
  const title = `${weddingData.groom.firstName[language]} & ${weddingData.bride.firstName[language]} — Shubh Vivah`;
  const location = `${weddingData.venue.name[language]}, ${weddingData.venue.addressLine1[language]}, ${weddingData.venue.cityStatePin[language]}`;
  const description = `${weddingData.muhuratTime[language]} | ${weddingData.tithi[language]}`;

  const icsLines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Royal Ram-Sita Vivah//Wedding Invitation//EN',
    'BEGIN:VEVENT',
    `UID:raghav-vaidehi-vivah-2027@raghavvaidehi.in`,
    `DTSTAMP:${formatIcsDate(new Date().toISOString())}`,
    `DTSTART:${formatIcsDate(weddingData.weddingDateISO)}`,
    `DTEND:${formatIcsDate(weddingData.weddingEndISO)}`,
    `SUMMARY:${title.replace(/\n/g, ' ')}`,
    `LOCATION:${location.replace(/\n/g, ' ')}`,
    `DESCRIPTION:${description.replace(/\n/g, ' ')}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsLines], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'raghav-vaidehi-shubh-vivah.ics';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
