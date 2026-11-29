import { Check } from 'lucide-react';
import { MISSION_PARTS } from '../data/stemData';
import { CompletedSections, SectionId } from '../types/mission';

interface TopNavProps {
  activeSection: SectionId;
  completed: CompletedSections;
  onNavigate: (section: SectionId) => void;
}

export function TopNav({ activeSection, completed, onNavigate }: TopNavProps) {
  const nextIncompletePart =
    MISSION_PARTS.find((part) => !completed[part.id])?.id ?? 'bagian1';

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="font-display text-lg font-bold tracking-tight text-slate-900 hover:text-sky-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 rounded"
        >
          Misi Air Jernih
        </button>

        {/* Zone 2: Concise single-line nav links */}
        <nav
          aria-label="Navigasi modul"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
        >
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeSection === 'home'
                ? 'border-sky-600 text-slate-900 font-semibold'
                : 'border-transparent hover:text-slate-900 hover:border-slate-300'
            }`}
          >
            Beranda
          </button>
          {MISSION_PARTS.map((part) => {
            const isActive = activeSection === part.id;
            const isDone = completed[part.id];
            return (
              <button
                key={part.id}
                type="button"
                onClick={() => onNavigate(part.id)}
                className={`inline-flex items-center gap-1.5 py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'border-sky-600 text-slate-900 font-semibold'
                    : 'border-transparent hover:text-slate-900 hover:border-slate-300'
                }`}
              >
                <span>{part.shortLabel}</span>
                {isDone && (
                  <Check
                    className="w-3.5 h-3.5 text-emerald-600 shrink-0"
                    aria-label="Selesai"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center shrink-0">
          {activeSection === 'home' ? (
            <button
              type="button"
              onClick={() => onNavigate(nextIncompletePart)}
              className="px-4 py-2 text-sm font-semibold text-white bg-sky-600 rounded-lg hover:bg-sky-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
            >
              {Object.values(completed).some(Boolean) ? 'Lanjutkan Misi' : 'Mulai Misi'}
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="px-4 py-2 text-sm font-semibold text-slate-800 bg-slate-100 border border-slate-200 rounded-lg hover:bg-slate-200 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
            >
              Kembali ke Beranda
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
