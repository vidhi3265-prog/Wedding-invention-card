import React, { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, Download, RotateCcw, Search, X, XCircle } from 'lucide-react';
import { Language, weddingData } from '../data/weddingData';
import { TranslationDictionary } from '../data/translations';
import { exportRsvpsToCsv, RsvpEntry } from '../utils/rsvpStorage';

interface OrganizerDashboardModalProps {
  isOpen: boolean;
  onClose: () => void;
  entries: RsvpEntry[];
  onResetSample: () => void;
  language: Language;
  t: TranslationDictionary;
}

export const OrganizerDashboardModal: React.FC<OrganizerDashboardModalProps> = ({
  isOpen,
  onClose,
  entries,
  onResetSample,
  language,
  t,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'confirmed' | 'declined'>('all');

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  const stats = useMemo(() => {
    const confirmedEntries = entries.filter((e) => e.status === 'confirmed');
    const declinedEntries = entries.filter((e) => e.status === 'declined');
    const confirmedHeadcount = confirmedEntries.reduce((sum, e) => sum + e.guestCount, 0);
    return {
      totalResponses: entries.length,
      confirmedHeadcount,
      declinedCount: declinedEntries.length,
    };
  }, [entries]);

  const filteredEntries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return entries.filter((entry) => {
      const matchesStatus = statusFilter === 'all' || entry.status === statusFilter;
      const matchesQuery =
        !q ||
        entry.guestName.toLowerCase().includes(q) ||
        entry.mobile.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [entries, searchQuery, statusFilter]);

  if (!isOpen) return null;

  const eventTitleMap = new Map(weddingData.events.map((evt) => [evt.id, evt.title[language]]));

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-3 sm:p-6 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="organizer-modal-title"
      onClick={onClose}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-[#B68938]/60 bg-[#FBF7EE] text-[#241816] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#DFCFAF] bg-[#FFFDF8] px-5 py-4 sm:px-7">
          <div>
            <h3 id="organizer-modal-title" className="font-display text-xl sm:text-2xl font-semibold text-[#3B0B13]">
              {t.rsvp.dashboard.title}
            </h3>
            <p className="text-xs sm:text-sm text-[#66514B]">{t.rsvp.dashboard.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.rsvp.dashboard.close}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#DFCFAF] bg-[#FBF7EE] text-[#5C1420] hover:border-[#B68938] transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Summary KPI Strip */}
        <div className="grid grid-cols-3 divide-x divide-[#DFCFAF] border-b border-[#DFCFAF] bg-[#F3EAD8]/55">
          <div className="px-4 py-3 text-center">
            <p className="font-display text-xl sm:text-2xl font-semibold text-[#3B0B13] tabular-nums">
              {stats.totalResponses}
            </p>
            <p className="text-xs text-[#66514B]">{t.rsvp.dashboard.totalResponses}</p>
          </div>
          <div className="px-4 py-3 text-center">
            <p className="font-display text-xl sm:text-2xl font-semibold text-[#1D5B44] tabular-nums">
              {stats.confirmedHeadcount}
            </p>
            <p className="text-xs text-[#66514B]">{t.rsvp.dashboard.confirmedGuests}</p>
          </div>
          <div className="px-4 py-3 text-center">
            <p className="font-display text-xl sm:text-2xl font-semibold text-[#5C1420] tabular-nums">
              {stats.declinedCount}
            </p>
            <p className="text-xs text-[#66514B]">{t.rsvp.dashboard.declinedResponses}</p>
          </div>
        </div>

        {/* Toolbar: Search, Filter Tabs, Export CSV */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#DFCFAF] bg-[#FFFDF8] px-5 py-3.5 sm:px-7">
          <div className="relative min-w-[220px] flex-1 max-w-sm">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#66514B]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.rsvp.dashboard.searchPlaceholder}
              className="w-full rounded-lg border border-[#DFCFAF] bg-[#FBF7EE] py-2 pl-9 pr-3 text-sm text-[#241816] focus:border-[#B68938] focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center rounded-lg border border-[#DFCFAF] bg-[#F3EAD8]/60 p-0.5">
              {(
                [
                  { id: 'all', label: t.rsvp.dashboard.filterAll },
                  { id: 'confirmed', label: t.rsvp.dashboard.filterConfirmed },
                  { id: 'declined', label: t.rsvp.dashboard.filterDeclined },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setStatusFilter(tab.id)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    statusFilter === tab.id
                      ? 'bg-[#5C1420] text-[#FBF7EE]'
                      : 'text-[#5C1420] hover:bg-white/60'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => exportRsvpsToCsv(filteredEntries, weddingData.events, language)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#5C1420] px-3.5 py-2 text-xs font-semibold text-[#FBF7EE] hover:bg-[#470E18] transition-colors whitespace-nowrap cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              <span>{t.rsvp.dashboard.exportCsv}</span>
            </button>

            <button
              type="button"
              onClick={onResetSample}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#DFCFAF] bg-[#FBF7EE] px-3 py-2 text-xs font-medium text-[#66514B] hover:border-[#B68938] hover:text-[#241816] transition-colors whitespace-nowrap cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>{t.rsvp.dashboard.clearDemo}</span>
            </button>
          </div>
        </div>

        {/* Table Body */}
        <div className="flex-1 overflow-auto p-4 sm:p-6 royal-scroll">
          {filteredEntries.length === 0 ? (
            <div className="py-12 text-center text-sm text-[#66514B]">
              {t.rsvp.dashboard.emptyState}
            </div>
          ) : (
            <div className="overflow-x-auto rounded-xl border border-[#DFCFAF] bg-[#FFFDF8]">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[#DFCFAF] bg-[#F3EAD8]/55 text-xs font-semibold text-[#5C1420]">
                    <th className="px-4 py-3">{t.rsvp.dashboard.columns.guest}</th>
                    <th className="px-4 py-3">{t.rsvp.dashboard.columns.mobile}</th>
                    <th className="px-4 py-3">{t.rsvp.dashboard.columns.status}</th>
                    <th className="px-4 py-3 text-right">{t.rsvp.dashboard.columns.headcount}</th>
                    <th className="px-4 py-3">{t.rsvp.dashboard.columns.ceremonies}</th>
                    <th className="px-4 py-3">{t.rsvp.dashboard.columns.message}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DFCFAF]/70">
                  {filteredEntries.map((entry) => (
                    <tr key={entry.id} className="hover:bg-[#FBF7EE]/80">
                      <td className="px-4 py-3 font-medium text-[#241816]">{entry.guestName}</td>
                      <td className="px-4 py-3 text-xs text-[#66514B] tabular-nums whitespace-nowrap">
                        {entry.mobile}
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        {entry.status === 'confirmed' ? (
                          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D5B44]">
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            {t.rsvp.dashboard.filterConfirmed}
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8C2D19]">
                            <XCircle className="h-3.5 w-3.5" />
                            {t.rsvp.dashboard.filterDeclined}
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3 text-right font-semibold tabular-nums text-[#241816]">
                        {entry.status === 'confirmed' ? entry.guestCount : 0}
                      </td>
                      <td className="px-4 py-3 text-xs text-[#463631]">
                        {entry.attendingEvents.length > 0
                          ? entry.attendingEvents.map((id) => eventTitleMap.get(id) ?? id).join(' · ')
                          : '—'}
                      </td>
                      <td className="px-4 py-3 text-xs text-[#66514B] max-w-xs">
                        {entry.message || '—'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
