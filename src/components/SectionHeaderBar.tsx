import { ArrowLeft, CheckCircle2 } from 'lucide-react';

interface SectionHeaderBarProps {
  partNumber: string;
  title: string;
  subtitle: string;
  isCompleted: boolean;
  onBackHome: () => void;
}

export function SectionHeaderBar({
  partNumber,
  title,
  subtitle,
  isCompleted,
  onBackHome,
}: SectionHeaderBarProps) {
  return (
    <div className="border-b border-slate-200 bg-white">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
            <span>Bagian {partNumber} dari 04</span>
            <span aria-hidden="true">·</span>
            <span>IPA SMP Kelas VII</span>
            {isCompleted && (
              <>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  Bagian Selesai
                </span>
              </>
            )}
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance">
            {title}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl">{subtitle}</p>
        </div>

        <button
          type="button"
          onClick={onBackHome}
          className="self-start sm:self-auto inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-slate-700 bg-slate-50 border border-slate-200 rounded-lg hover:bg-slate-100 hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
        >
          <ArrowLeft className="w-4 h-4 shrink-0" />
          <span>Kembali ke Beranda</span>
        </button>
      </div>
    </div>
  );
}
