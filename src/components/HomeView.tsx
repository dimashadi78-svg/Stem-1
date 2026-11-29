import { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Droplets,
  RotateCcw,
} from 'lucide-react';
import { HERO_IMAGE_PATH, MISSION_PARTS } from '../data/stemData';
import { CompletedSections, SectionId } from '../types/mission';

interface HomeViewProps {
  completed: CompletedSections;
  bestQuizScore: number | null;
  onNavigate: (section: SectionId) => void;
  onResetProgress: () => void;
}

export function HomeView({
  completed,
  bestQuizScore,
  onNavigate,
  onResetProgress,
}: HomeViewProps) {
  const [imgError, setImgError] = useState(false);

  const completedCount = Object.values(completed).filter(Boolean).length;
  const allCompleted = completedCount === 4;
  const nextPart =
    MISSION_PARTS.find((part) => !completed[part.id])?.id ?? 'bagian1';

  return (
    <main className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-12">
      {/* Hero Split Section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
              <span>MPI STEM</span>
              <span aria-hidden="true">·</span>
              <span>IPA SMP Kelas VII</span>
              <span aria-hidden="true">·</span>
              <span>Materi Pencemaran Air</span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-slate-900 leading-[1.12] text-balance">
              Misi Air Jernih
            </h1>

            <div className="p-4 sm:p-5 bg-sky-50/70 border border-sky-200 rounded-xl space-y-2">
              <p className="text-xs font-semibold text-sky-800">
                Masalah Nyata di Sekolah
              </p>
              <p className="text-base sm:text-lg font-semibold text-slate-900 leading-relaxed">
                &ldquo;Air sungai di belakang sekolah keruh dan berbau. Bisakah kita membuat filter air dari bahan murah?&rdquo;
              </p>
            </div>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Selidiki penyebab air sungai tercemar, pelajari fungsi bahan penyaring sederhana, rancang botol filter buatanmu sendiri, dan buktikan pemahamanmu melalui empat misi beruntun.
            </p>
          </div>

          <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="space-y-1">
              <div className="text-xs font-medium text-slate-500">
                Progres Misi Kamu
              </div>
              <div className="flex items-center gap-3">
                <span className="font-mono text-sm font-semibold text-slate-900 tabular-nums">
                  {completedCount}/4 Bagian Selesai
                </span>
                {bestQuizScore !== null && (
                  <span className="text-xs text-slate-500 font-mono tabular-nums">
                    · Nilai Kuis Terbaik: {bestQuizScore}%
                  </span>
                )}
              </div>
            </div>

            <button
              type="button"
              onClick={() => onNavigate(nextPart)}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-sky-600 rounded-xl hover:bg-sky-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
            >
              <span>
                {allCompleted
                  ? 'Tinjau Ulang Bagian 1'
                  : completedCount > 0
                  ? 'Lanjutkan Misi Berikutnya'
                  : 'Mulai Bagian 1: Misteri Air Keruh'}
              </span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col">
          <div className="relative flex-1 min-h-[260px] bg-slate-100">
            {!imgError ? (
              <img
                src={HERO_IMAGE_PATH}
                alt="Ilustrasi sungai keruh dan tercemar sampah di belakang halaman sekolah SMP"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-sky-50 to-slate-100 text-slate-600 gap-3">
                <Droplets className="w-10 h-10 text-sky-600" />
                <p className="text-sm font-medium text-slate-700">
                  Observasi Sungai di Belakang Sekolah
                </p>
              </div>
            )}
          </div>
          <div className="px-5 py-3.5 bg-white border-t border-slate-200 flex items-center justify-between gap-4 text-xs text-slate-600">
            <span>Lokasi Observasi: Sungai Belakang Sekolah</span>
            <span className="font-mono text-amber-700 font-medium tabular-nums shrink-0">
              Kekeruhan Awal: 90 NTU
            </span>
          </div>
        </div>
      </section>

      {/* Sequential 4-Part Menu */}
      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="font-display text-2xl font-bold text-slate-900">
              Menu 4 Bagian Beruntun
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Ikuti alur dari Bagian 1 hingga Bagian 4. Bagian yang sudah diselesaikan akan mendapat tanda centang.
            </p>
          </div>
          <div className="w-full sm:w-48 h-2 bg-slate-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-emerald-600 transition-all duration-300"
              style={{ width: `${(completedCount / 4) * 100}%` }}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {MISSION_PARTS.map((part, index) => {
            const isDone = completed[part.id];
            const isPreviousDone =
              index === 0 || completed[MISSION_PARTS[index - 1].id];
            const isRecommendedNext = !isDone && isPreviousDone;

            return (
              <button
                key={part.id}
                type="button"
                onClick={() => onNavigate(part.id)}
                className={`group text-left bg-white rounded-2xl p-6 border transition-all duration-150 flex flex-col justify-between gap-5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 ${
                  isDone
                    ? 'border-emerald-300 hover:border-emerald-400'
                    : isRecommendedNext
                    ? 'border-sky-300 hover:border-sky-500 shadow-sm'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-xs font-semibold text-slate-500 tabular-nums">
                      Bagian {part.number} · {part.stemFocus}
                    </span>
                    {isDone ? (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 shrink-0">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                        Selesai
                      </span>
                    ) : isRecommendedNext ? (
                      <span className="text-xs font-semibold text-sky-700 shrink-0">
                        Berikutnya
                      </span>
                    ) : (
                      <span className="text-xs text-slate-400 shrink-0">
                        Belum selesai
                      </span>
                    )}
                  </div>

                  <h3 className="font-display text-lg font-bold text-slate-900 group-hover:text-sky-700 transition-colors">
                    {part.number.replace(/^0/, '')}. {part.title}
                  </h3>

                  <p className="text-sm text-slate-600 leading-relaxed">
                    {part.subtitle}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-sm font-semibold">
                  <span
                    className={
                      isDone
                        ? 'text-emerald-700'
                        : isRecommendedNext
                        ? 'text-sky-700'
                        : 'text-slate-700'
                    }
                  >
                    {isDone ? 'Buka Kembali' : 'Masuk Bagian'}
                  </span>
                  <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-sky-600 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Kesimpulan & Penutup Standar */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-3xl">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
            <span>Kesimpulan &amp; Pesan Keamanan Air STEM</span>
            {allCompleted && (
              <>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1 text-emerald-700">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Seluruh Misi Telah Tuntas
                </span>
              </>
            )}
          </div>
          <h2 className="font-display text-xl font-bold text-slate-900">
            {allCompleted
              ? 'Selamat! Kamu Telah Menyelesaikan Misi Air Jernih'
              : 'Prinsip Utama Rekayasa Filter Air Murah'}
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Filter air bertingkat dari bahan murah (kerikil, ijuk, pasir halus, arang aktif, dan kapas) bekerja secara bertahap dari pori besar ke pori kecil untuk menyaring padatan penyebab keruh dan mengadsorpsi bau. Ingat selalu prinsip IPA: air hasil penyaringan sederhana sudah jernih untuk keperluan mencuci atau menyiram, namun tetap wajib direbus hingga mendidih sebelum diminum agar bebas bakteri.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          {completedCount > 0 && (
            <button
              type="button"
              onClick={onResetProgress}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-600 bg-slate-50 border border-slate-200 rounded-lg hover:bg-slate-100 hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4 shrink-0" />
              <span>Reset Progres</span>
            </button>
          )}
        </div>
      </section>
    </main>
  );
}
