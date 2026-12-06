import { Language, WeddingEvent } from '../data/weddingData';

export interface RsvpEntry {
  id: string;
  guestName: string;
  mobile: string;
  guestCount: number;
  status: 'confirmed' | 'declined';
  attendingEvents: string[];
  message: string;
  submittedAt: string;
}

const STORAGE_KEY = 'ram_sita_vivah_rsvps_v1';

const INITIAL_SAMPLE_RSVPS: RsvpEntry[] = [
  {
    id: 'rsvp-seed-1',
    guestName: 'Shri Harshadbhai & Smt. Meenaben Desai',
    mobile: '+91 98251 44210',
    guestCount: 4,
    status: 'confirmed',
    attendingEvents: ['ganesh', 'sangeet', 'vivah', 'reception'],
    message: 'Shubh Vivah! Heartfelt blessings from Vadodara for Raghav and Vaidehi.',
    submittedAt: '2026-12-01T10:15:00.000Z',
  },
  {
    id: 'rsvp-seed-2',
    guestName: 'Dr. Kavita & Nileshbhai Trivedi',
    mobile: '+91 98980 77312',
    guestCount: 2,
    status: 'confirmed',
    attendingEvents: ['mehendi', 'haldi', 'vivah'],
    message: 'Looking forward to celebrating in sacred Ayodhya Dham.',
    submittedAt: '2026-12-02T14:40:00.000Z',
  },
  {
    id: 'rsvp-seed-3',
    guestName: 'Shri Bhupendrabhai Joshi',
    mobile: '+91 97240 11890',
    guestCount: 1,
    status: 'declined',
    attendingEvents: [],
    message: 'Sending warm blessings from London; wishing the couple eternal joy.',
    submittedAt: '2026-12-03T09:05:00.000Z',
  },
];

export function normalizePhone(raw: string): string {
  return raw.replace(/\D/g, '').slice(-10);
}

export function loadRsvps(): RsvpEntry[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_SAMPLE_RSVPS));
      return INITIAL_SAMPLE_RSVPS;
    }
    const parsed = JSON.parse(raw) as RsvpEntry[];
    return Array.isArray(parsed) ? parsed : INITIAL_SAMPLE_RSVPS;
  } catch {
    return INITIAL_SAMPLE_RSVPS;
  }
}

export function saveRsvp(entry: Omit<RsvpEntry, 'id' | 'submittedAt'>): {
  ok: boolean;
  reason?: 'duplicate';
  entries: RsvpEntry[];
  created?: RsvpEntry;
} {
  const existing = loadRsvps();
  const normalizedIncoming = normalizePhone(entry.mobile);

  const isDuplicate = existing.some(
    (item) => normalizePhone(item.mobile) === normalizedIncoming && normalizedIncoming.length >= 8
  );

  if (isDuplicate) {
    return { ok: false, reason: 'duplicate', entries: existing };
  }

  const created: RsvpEntry = {
    ...entry,
    id: `rsvp-${Date.now()}`,
    submittedAt: new Date().toISOString(),
  };

  const updated = [created, ...existing];
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // Ignore quota errors in private browsing
  }
  return { ok: true, entries: updated, created };
}

export function resetSampleRsvps(): RsvpEntry[] {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_SAMPLE_RSVPS));
  } catch {
    // Ignore
  }
  return INITIAL_SAMPLE_RSVPS;
}

export function exportRsvpsToCsv(
  entries: RsvpEntry[],
  events: WeddingEvent[],
  language: Language
) {
  const eventMap = new Map(events.map((e) => [e.id, e.title[language]]));
  const headers = ['Guest Name', 'Mobile', 'Status', 'Guests', 'Ceremonies', 'Blessing Message', 'Submitted At'];

  const escapeCell = (val: string | number) => {
    const str = String(val ?? '').replace(/"/g, '""');
    return `"${str}"`;
  };

  const rows = entries.map((entry) => [
    escapeCell(entry.guestName),
    escapeCell(entry.mobile),
    escapeCell(entry.status),
    escapeCell(entry.status === 'confirmed' ? entry.guestCount : 0),
    escapeCell(entry.attendingEvents.map((id) => eventMap.get(id) ?? id).join(' | ')),
    escapeCell(entry.message),
    escapeCell(entry.submittedAt),
  ]);

  const csvContent = '\uFEFF' + [headers.map(escapeCell).join(','), ...rows.map((r) => r.join(','))].join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.download = 'raghav-vaidehi-rsvp-guests.csv';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
