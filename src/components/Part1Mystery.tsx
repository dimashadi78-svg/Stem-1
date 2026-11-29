import { useState } from 'react';
import {
  CheckCircle2,
  Eye,
  FlaskConical,
  Microscope,
  SearchCheck,
} from 'lucide-react';
import { DIAGNOSTIC_QUESTIONS, WATER_SAMPLES } from '../data/stemData';
import { SectionHeaderBar } from './SectionHeaderBar';

interface Part1MysteryProps {
  isCompleted: boolean;
  onComplete: () => void;
  onBackHome: () => void;
  onNextPart: () => void;
}

type LabTool = 'visual' | 'kimia' | 'mikroskop';

export function Part1Mystery({
  isCompleted,
  onComplete,
  onBackHome,
  onNextPart,
}: Part1MysteryProps) {
  const [selectedSampleId, setSelectedSampleId] = useState<string>(WATER_SAMPLES[0].id);
  const [inspectedIds, setInspectedIds] = useState<string[]>([WATER_SAMPLES[0].id]);
  const [activeTool, setActiveTool] = useState<LabTool>('visual');
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const activeSample =
    WATER_SAMPLES.find((s) => s.id === selectedSampleId) ?? WATER_SAMPLES[0];

  const handleSelectSample = (id: string) => {
    setSelectedSampleId(id);
    setInspectedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const handleAnswer = (qId: string, optionIndex: number) => {
    const updated = { ...answers, [qId]: optionIndex };
    setAnswers(updated);

    const allCorrect = DIAGNOSTIC_QUESTIONS.every(
      (q) => updated[q.id] === q.correctIndex
    );
    if (allCorrect && !isCompleted) {
      onComplete();
    }
  };

  const correctCount = DIAGNOSTIC_QUESTIONS.filter(
    (q) => answers[q.id] === q.correctIndex
  ).length;
  const allDiagnosticCorrect = correctCount === DIAGNOSTIC_QUESTIONS.length;

  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-16">
      <SectionHeaderBar
        partNumber="01"
        title="1. Misteri Air Keruh"
        subtitle="Gunakan alat uji laboratorium sederhana untuk mengidentifikasi jenis pencemar pada 4 sampel air sungai di belakang sekolah."
        isCompleted={isCompleted}
        onBackHome={onBackHome}
      />

      <main className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-8 space-y-8">
        {/* Interactive Sample Lab */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Sample Selector + Visual Beaker Stage */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-xl font-bold text-slate-900">
                  Meja Pengamatan Sampel Sungai
                </h2>
                <p className="text-sm text-slate-600">
                  Pilih ke-4 sampel air sungai dan ganti alat pengamatan untuk menemukan bukti pencemaran.
                </p>
              </div>
              <span className="font-mono text-xs font-semibold text-slate-600 tabular-nums shrink-0">
                Diperiksa: {inspectedIds.length}/4 Sampel
              </span>
            </div>

            {/* Sample Tabs */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {WATER_SAMPLES.map((sample) => {
                const isSelected = sample.id === activeSample.id;
                const wasInspected = inspectedIds.includes(sample.id);
                return (
                  <button
                    key={sample.id}
                    type="button"
                    onClick={() => handleSelectSample(sample.id)}
                    className={`px-3 py-2.5 rounded-xl border text-left transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-sky-50 border-sky-500 text-sky-900'
                        : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1 text-xs font-mono font-semibold">
                      <span>{sample.code}</span>
                      {wasInspected && (
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      )}
                    </div>
                    <div className="text-xs font-medium mt-1 truncate">
                      {sample.category}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Tool Switcher */}
            <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 rounded-xl w-fit">
              <button
                type="button"
                onClick={() => setActiveTool('visual')}
                className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeTool === 'visual'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Eye className="w-3.5 h-3.5" />
                <span>Pengamatan Visual</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTool('kimia')}
                className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeTool === 'kimia'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <FlaskConical className="w-3.5 h-3.5" />
                <span>Uji pH &amp; Bau</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTool('mikroskop')}
                className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeTool === 'mikroskop'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Microscope className="w-3.5 h-3.5" />
                <span>Lensa Mikroskop</span>
              </button>
            </div>

            {/* Interactive SVG Inspection Stage */}
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
              <div className="sm:col-span-5 flex justify-center">
                {activeTool === 'mikroskop' ? (
                  <svg
                    viewBox="0 0 180 180"
                    className="w-40 h-40"
                    role="img"
                    aria-label={`Tampilan mikroskop ${activeSample.title}`}
                  >
                    <circle
                      cx="90"
                      cy="90"
                      r="80"
                      fill="#0F172A"
                      stroke="#334155"
                      strokeWidth="6"
                    />
                    <circle
                      cx="90"
                      cy="90"
                      r="68"
                      fill={activeSample.visualColor}
                      fillOpacity="0.35"
                    />
                    {/* Dynamic pollutant particles by sample */}
                    {activeSample.id === 'sampel-a' && (
                      <g fill="#78350F">
                        <circle cx="62" cy="70" r="8" />
                        <circle cx="110" cy="84" r="11" />
                        <circle cx="80" cy="118" r="7" />
                        <circle cx="122" cy="58" r="5" />
                        <circle cx="58" cy="105" r="6" />
                      </g>
                    )}
                    {activeSample.id === 'sampel-b' && (
                      <g fill="none" stroke="#E2E8F0" strokeWidth="2.5">
                        <circle cx="68" cy="72" r="14" />
                        <circle cx="105" cy="78" r="18" />
                        <circle cx="88" cy="114" r="12" />
                        <circle cx="122" cy="108" r="9" />
                      </g>
                    )}
                    {activeSample.id === 'sampel-c' && (
                      <g fill="#34D399" opacity="0.9">
                        <ellipse cx="70" cy="74" rx="9" ry="4" transform="rotate(25 70 74)" />
                        <ellipse cx="110" cy="94" rx="10" ry="4" transform="rotate(-35 110 94)" />
                        <ellipse cx="84" cy="118" rx="8" ry="3.5" transform="rotate(15 84 118)" />
                        <circle cx="104" cy="64" r="4" />
                      </g>
                    )}
                    {activeSample.id === 'sampel-d' && (
                      <g fill="#F59E0B">
                        <polygon points="60,65 82,60 76,82" />
                        <rect x="96" y="88" width="24" height="10" rx="2" transform="rotate(20 96 88)" />
                        <polygon points="58,112 78,108 72,126" fill="#10B981" />
                      </g>
                    )}
                    <line x1="90" y1="22" x2="90" y2="158" stroke="#94A3B8" strokeWidth="0.7" strokeDasharray="3 3" />
                    <line x1="22" y1="90" x2="158" y2="90" stroke="#94A3B8" strokeWidth="0.7" strokeDasharray="3 3" />
                  </svg>
                ) : (
                  <svg
                    viewBox="0 0 180 180"
                    className="w-40 h-40"
                    role="img"
                    aria-label={`Gelas ukur ${activeSample.code}`}
                  >
                    {/* Beaker */}
                    <path
                      d="M45 32 L45 148 Q45 158 55 158 L125 158 Q135 158 135 148 L135 32"
                      fill="#FFFFFF"
                      stroke="#64748B"
                      strokeWidth="3"
                    />
                    {/* Liquid inside */}
                    <path
                      d="M47 68 L133 68 L133 148 Q133 156 125 156 L55 156 Q47 156 47 148 Z"
                      fill={activeSample.visualColor}
                      fillOpacity="0.65"
                    />
                    {/* Visual cue overlay */}
                    {activeSample.id === 'sampel-b' && (
                      <g fill="#FFFFFF" fillOpacity="0.75">
                        <circle cx="65" cy="68" r="5" />
                        <circle cx="82" cy="66" r="7" />
                        <circle cx="102" cy="68" r="5" />
                        <circle cx="118" cy="67" r="4" />
                      </g>
                    )}
                    {activeSample.id === 'sampel-a' && (
                      <g fill="#451A03" fillOpacity="0.6">
                        <circle cx="66" cy="135" r="4" />
                        <circle cx="88" cy="142" r="5" />
                        <circle cx="110" cy="130" r="3.5" />
                        <circle cx="76" cy="105" r="2.5" />
                      </g>
                    )}
                    {activeSample.id === 'sampel-d' && (
                      <g fill="#B45309">
                        <rect x="64" y="64" width="16" height="6" rx="1" />
                        <polygon points="96,65 112,63 108,73" fill="#0284C7" />
                      </g>
                    )}
                    {/* Graduation lines */}
                    <line x1="55" y1="88" x2="72" y2="88" stroke="#475569" strokeWidth="1.5" />
                    <line x1="55" y1="112" x2="72" y2="112" stroke="#475569" strokeWidth="1.5" />
                    <line x1="55" y1="136" x2="72" y2="136" stroke="#475569" strokeWidth="1.5" />
                    {/* pH strip if activeTool === 'kimia' */}
                    {activeTool === 'kimia' && (
                      <g>
                        <rect
                          x="104"
                          y="20"
                          width="14"
                          height="86"
                          rx="2"
                          fill="#FEF3C7"
                          stroke="#94A3B8"
                          strokeWidth="1.5"
                        />
                        <rect
                          x="104"
                          y="68"
                          width="14"
                          height="38"
                          rx="1"
                          fill={
                            activeSample.phLevel > 7.5
                              ? '#2563EB'
                              : activeSample.phLevel < 6.5
                              ? '#D97706'
                              : '#10B981'
                          }
                        />
                      </g>
                    )}
                  </svg>
                )}
              </div>

              <div className="sm:col-span-7 space-y-3">
                <div className="text-xs font-medium text-slate-500">
                  {activeSample.code} · Kategori Pencemar: {activeSample.category}
                </div>
                <h3 className="font-display text-lg font-bold text-slate-900">
                  {activeTool === 'mikroskop'
                    ? activeSample.microViewTitle
                    : activeSample.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {activeTool === 'mikroskop'
                    ? activeSample.microViewDesc
                    : activeTool === 'kimia'
                    ? `Sumber pencemar: ${activeSample.source}. Uji kertas pH menunjukkan nilai ${activeSample.phLevel} dan tercium ${activeSample.odor.toLowerCase()}.`
                    : `Sumber pencemar: ${activeSample.source}. Air tampak keruh dan berdampak langsung: ${activeSample.impact}`}
                </p>
                <div className="pt-2 border-t border-slate-200 text-xs text-slate-700">
                  <span className="font-semibold text-sky-800">Petunjuk Filter: </span>
                  {activeSample.filterNote}
                </div>
              </div>
            </div>
          </div>

          {/* Right: Telemetry Readout & Diagnostic Synthesis */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
              <h3 className="font-display text-base font-bold text-slate-900">
                Data Parameter Sampel Aktif
              </h3>
              <dl className="divide-y divide-slate-100 text-sm">
                <div className="py-2.5 flex items-center justify-between gap-4">
                  <dt className="text-slate-600">Tingkat Kekeruhan</dt>
                  <dd className="font-mono font-semibold text-amber-700 tabular-nums">
                    {activeSample.turbidityNtu} NTU (Keruh)
                  </dd>
                </div>
                <div className="py-2.5 flex items-center justify-between gap-4">
                  <dt className="text-slate-600">Nilai pH Air</dt>
                  <dd className="font-mono font-semibold text-slate-900 tabular-nums">
                    {activeSample.phLevel.toFixed(1)}{' '}
                    <span className="font-sans text-xs text-slate-500">
                      ({activeSample.phLevel > 7.5 ? 'Basa' : activeSample.phLevel < 6.5 ? 'Agak Asam' : 'Netral'})
                    </span>
                  </dd>
                </div>
                <div className="py-2.5 flex items-center justify-between gap-4">
                  <dt className="text-slate-600">Aroma / Bau</dt>
                  <dd className="font-medium text-slate-900 text-right">
                    {activeSample.odor}
                  </dd>
                </div>
                <div className="py-2.5 flex items-center justify-between gap-4">
                  <dt className="text-slate-600">Dampak Ekosistem</dt>
                  <dd className="text-slate-700 text-right max-w-[240px]">
                    {activeSample.impact}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <SearchCheck className="w-5 h-5 text-sky-600 shrink-0" />
                  <h3 className="font-display text-base font-bold text-slate-900">
                    Simpulkan Hasil Investigasi
                  </h3>
                </div>
                <span className="font-mono text-xs font-semibold text-slate-600 tabular-nums">
                  {correctCount}/{DIAGNOSTIC_QUESTIONS.length} Benar
                </span>
              </div>
              <p className="text-xs text-slate-600">
                Jawab 3 pertanyaan kesimpulan berikut dengan tepat untuk menandai Bagian 1 selesai.
              </p>

              <div className="space-y-5">
                {DIAGNOSTIC_QUESTIONS.map((q, qIdx) => {
                  const chosen = answers[q.id];
                  const isAnswered = chosen !== undefined;
                  const isRight = chosen === q.correctIndex;

                  return (
                    <div
                      key={q.id}
                      className="pt-4 border-t border-slate-100 space-y-2.5"
                    >
                      <p className="text-sm font-semibold text-slate-900">
                        {qIdx + 1}. {q.prompt}
                      </p>
                      <div className="space-y-1.5">
                        {q.options.map((opt, optIdx) => {
                          const selectedThis = chosen === optIdx;
                          let style =
                            'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100';
                          if (selectedThis) {
                            style = isRight
                              ? 'bg-emerald-50 border-emerald-500 text-emerald-900'
                              : 'bg-rose-50 border-rose-400 text-rose-900';
                          }
                          return (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => handleAnswer(q.id, optIdx)}
                              className={`w-full text-left px-3.5 py-2.5 text-xs sm:text-sm rounded-lg border transition-colors cursor-pointer ${style}`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>
                      {isAnswered && (
                        <p
                          className={`text-xs leading-relaxed ${
                            isRight ? 'text-emerald-700' : 'text-rose-700'
                          }`}
                        >
                          {isRight
                            ? q.explanation
                            : 'Kurang tepat. Coba periksa kembali data sampel di sebelah kiri lalu pilih jawaban yang sesuai.'}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>

              {(allDiagnosticCorrect || isCompleted) && (
                <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    Bagian 1 Selesai!
                  </span>
                  <button
                    type="button"
                    onClick={onNextPart}
                    className="px-4 py-2 text-sm font-semibold text-white bg-sky-600 rounded-lg hover:bg-sky-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Lanjut ke Bagian 2
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
