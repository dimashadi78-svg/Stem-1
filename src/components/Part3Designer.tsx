import { useState } from 'react';
import {
  AlertTriangle,
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  Play,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import {
  BUDGET_LIMIT_IDR,
  FILTER_MATERIALS,
  getMaterialById,
  simulateFilter,
} from '../data/stemData';
import { MaterialId, SimulationOutcome } from '../types/mission';
import { SectionHeaderBar } from './SectionHeaderBar';

interface Part3DesignerProps {
  isCompleted: boolean;
  savedSlots: (MaterialId | null)[];
  onSaveSlots: (slots: (MaterialId | null)[]) => void;
  onComplete: () => void;
  onBackHome: () => void;
  onNextPart: () => void;
}

export function Part3Designer({
  isCompleted,
  savedSlots,
  onSaveSlots,
  onComplete,
  onBackHome,
  onNextPart,
}: Part3DesignerProps) {
  const [slots, setSlots] = useState<(MaterialId | null)[]>(savedSlots);
  const [isSimulating, setIsSimulating] = useState(false);
  const [outcome, setOutcome] = useState<SimulationOutcome | null>(() =>
    savedSlots.some(Boolean) ? simulateFilter(savedSlots) : null
  );

  const updateSlots = (next: (MaterialId | null)[]) => {
    setSlots(next);
    onSaveSlots(next);
    setOutcome(null);
  };

  const handleSetSlot = (index: number, value: string) => {
    const next = [...slots];
    next[index] = value === '' ? null : (value as MaterialId);
    updateSlots(next);
  };

  const handleMoveSlot = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= slots.length) return;
    const next = [...slots];
    const temp = next[index];
    next[index] = next[target];
    next[target] = temp;
    updateSlots(next);
  };

  const handleReset = () => {
    updateSlots([null, null, null, null, null]);
    setIsSimulating(false);
  };

  const handleRunTest = () => {
    setIsSimulating(true);
    window.setTimeout(() => {
      const result = simulateFilter(slots);
      setOutcome(result);
      setIsSimulating(false);
      if (result.passed && !isCompleted) {
        onComplete();
      }
    }, 900);
  };

  const currentCost = slots.reduce((sum, id) => {
    const mat = getMaterialById(id);
    return sum + (mat ? mat.priceIdr : 0);
  }, 0);

  // Output water color in beaker based on simulation outcome
  const getBeakerWaterColor = () => {
    if (!outcome) return '#CBD5E1';
    if (outcome.clarityPercent >= 85 && outcome.odorStatus === 'Tidak Berbau') {
      return '#0EA5E9';
    }
    if (outcome.clarityPercent >= 60) {
      return '#94A3B8';
    }
    return '#92400E';
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-16">
      <SectionHeaderBar
        partNumber="03"
        title="3. Rancang Filtermu"
        subtitle="Susun urutan bahan penyaring murah ke dalam botol filter terbalik, jaga biaya tetap hemat, lalu uji aliran air keruhnya."
        isCompleted={isCompleted}
        onBackHome={onBackHome}
      />

      <main className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-8 space-y-8">
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Zone: Live Bottle Simulation Stage */}
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-lg font-bold text-slate-900">
                Simulasi Botol Filter 1,5 L
              </h2>
              <span className="font-mono text-xs font-semibold text-slate-600 tabular-nums">
                Air Masuk: 90 NTU
              </span>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex flex-col items-center">
              <svg
                viewBox="0 0 280 420"
                className="w-full max-w-[270px] h-auto"
                role="img"
                aria-label="Simulasi botol filter air 5 lapisan"
              >
                {/* Pouring Dirty Water Stream */}
                <path
                  d="M128 8 L152 8 L148 56 L132 56 Z"
                  fill="#92400E"
                  fillOpacity={isSimulating ? '0.85' : '0.45'}
                />
                <text
                  x="140"
                  y="24"
                  textAnchor="middle"
                  fontSize="10"
                  fontWeight="600"
                  fill="#FFFFFF"
                >
                  Air Keruh
                </text>

                {/* Inverted Plastic Bottle Body */}
                <path
                  d="M65 56 L215 56 L215 270 Q215 292 162 310 L162 328 L118 328 L118 310 Q65 292 65 270 Z"
                  fill="#FFFFFF"
                  stroke="#64748B"
                  strokeWidth="3"
                />

                {/* Dirty Water Pool at top */}
                <rect
                  x="68"
                  y="58"
                  width="144"
                  height="20"
                  fill="#92400E"
                  fillOpacity="0.65"
                />

                {/* 5 Filter Layer Slots inside bottle (y from 80 to 270 -> 38px each) */}
                {slots.map((matId, idx) => {
                  const mat = getMaterialById(matId);
                  const y = 82 + idx * 38;
                  const feedback = outcome?.layerFeedback[idx];
                  const borderStroke =
                    feedback?.status === 'error'
                      ? '#DC2626'
                      : feedback?.status === 'optimal'
                      ? '#059669'
                      : '#CBD5E1';

                  return (
                    <g key={idx}>
                      <rect
                        x="70"
                        y={y}
                        width="140"
                        height="34"
                        rx="4"
                        fill={mat ? mat.layerColor : '#F8FAFC'}
                        fillOpacity={mat ? 0.9 : 1}
                        stroke={borderStroke}
                        strokeWidth={feedback ? '2' : '1'}
                        strokeDasharray={mat ? undefined : '4 3'}
                      />
                      <text
                        x="140"
                        y={y + 21}
                        textAnchor="middle"
                        fontSize="11"
                        fontWeight="600"
                        fill={
                          mat
                            ? mat.id === 'arang' || mat.id === 'ijuk'
                              ? '#FFFFFF'
                              : '#0F172A'
                            : '#64748B'
                        }
                      >
                        {mat ? `${idx + 1}. ${mat.shortName}` : `Lapisan ${idx + 1} (Kosong)`}
                      </text>
                    </g>
                  );
                })}

                {/* Animated droplets during simulation */}
                {isSimulating && (
                  <g fill="#38BDF8">
                    <circle cx="132" cy="76" r="3.5" className="animate-droplet" />
                    <circle
                      cx="146"
                      cy="76"
                      r="3.5"
                      className="animate-droplet"
                      style={{ animationDelay: '0.35s' }}
                    />
                    <circle
                      cx="140"
                      cy="76"
                      r="3.5"
                      className="animate-droplet"
                      style={{ animationDelay: '0.7s' }}
                    />
                  </g>
                )}

                {/* Bottle neck & drip */}
                {outcome && outcome.flowStatus !== 'Tersumbat Parah' && (
                  <g fill={getBeakerWaterColor()}>
                    <circle cx="140" cy="340" r="4" />
                    <circle cx="140" cy="356" r="3.5" />
                  </g>
                )}

                {/* Collection Beaker at bottom */}
                <path
                  d="M88 348 L88 406 Q88 414 96 414 L184 414 Q192 414 192 406 L192 348"
                  fill="#FFFFFF"
                  stroke="#64748B"
                  strokeWidth="2.5"
                />
                {outcome && (
                  <path
                    d="M90 374 L190 374 L190 406 Q190 412 184 412 L96 412 Q90 412 90 406 Z"
                    fill={getBeakerWaterColor()}
                    fillOpacity={outcome.clarityPercent >= 85 ? '0.65' : '0.8'}
                  />
                )}
                <text
                  x="140"
                  y="397"
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="700"
                  fill={outcome && outcome.clarityPercent < 60 ? '#FFFFFF' : '#0F172A'}
                >
                  {outcome
                    ? `${outcome.clarityPercent}% Jernih`
                    : 'Wadah Penampung'}
                </text>
              </svg>
            </div>

            {/* Budget Summary Bar */}
            <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-between gap-4">
              <div>
                <div className="text-xs text-slate-500">Total Biaya Bahan</div>
                <div
                  className={`font-mono text-base font-bold tabular-nums ${
                    currentCost > BUDGET_LIMIT_IDR ? 'text-rose-700' : 'text-slate-900'
                  }`}
                >
                  Rp {currentCost.toLocaleString('id-ID')}
                </div>
              </div>
              <div className="text-right">
                <div className="text-xs text-slate-500">Batas Anggaran Murah</div>
                <div className="font-mono text-sm font-semibold text-slate-700 tabular-nums">
                  Maks Rp {BUDGET_LIMIT_IDR.toLocaleString('id-ID')}
                </div>
              </div>
            </div>
          </div>

          {/* Right Zone: Controls & Engineering Evaluation */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h2 className="font-display text-lg font-bold text-slate-900">
                    Susun Lapisan dari Atas ke Bawah
                  </h2>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Pilih bahan di setiap lapisan atau tukar urutannya dengan tombol panah.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-600 bg-slate-50 border border-slate-200 rounded-lg hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Kosongkan</span>
                </button>
              </div>

              <div className="space-y-2.5">
                {slots.map((matId, idx) => {
                  const mat = getMaterialById(matId);
                  return (
                    <div
                      key={idx}
                      className="p-3 rounded-xl border border-slate-200 bg-slate-50/70 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="font-mono text-xs font-semibold text-slate-500 w-24 shrink-0">
                          Lapisan {idx + 1}
                          {idx === 0 ? ' (Atas)' : idx === 4 ? ' (Bawah)' : ''}
                        </span>
                        <select
                          aria-label={`Pilih bahan untuk Lapisan ${idx + 1}`}
                          value={matId ?? ''}
                          onChange={(e) => handleSetSlot(idx, e.target.value)}
                          className="w-full sm:w-64 px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-2 focus:outline-sky-600 cursor-pointer"
                        >
                          <option value="">-- Kosong --</option>
                          {FILTER_MATERIALS.map((option) => (
                            <option key={option.id} value={option.id}>
                              {option.name} (Rp {option.priceIdr.toLocaleString('id-ID')})
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="flex items-center justify-between sm:justify-end gap-2 shrink-0">
                        <span className="font-mono text-xs text-slate-600 tabular-nums">
                          {mat ? `Rp ${mat.priceIdr.toLocaleString('id-ID')}` : 'Rp 0'}
                        </span>
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => handleMoveSlot(idx, -1)}
                            disabled={idx === 0}
                            aria-label={`Naikkan Lapisan ${idx + 1}`}
                            className="p-1.5 rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
                          >
                            <ArrowUp className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleMoveSlot(idx, 1)}
                            disabled={idx === slots.length - 1}
                            aria-label={`Turunkan Lapisan ${idx + 1}`}
                            className="p-1.5 rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
                          >
                            <ArrowDown className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleSetSlot(idx, '')}
                            disabled={!matId}
                            aria-label={`Hapus bahan Lapisan ${idx + 1}`}
                            className="p-1.5 rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-rose-50 hover:text-rose-700 disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs text-slate-500">
                  Target lulus: Kejernihan &ge; 85%, Tidak Berbau, Aliran Lancar, Biaya &le; Rp 15.000.
                </span>
                <button
                  type="button"
                  onClick={handleRunTest}
                  disabled={isSimulating}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-sky-600 rounded-xl hover:bg-sky-700 disabled:opacity-60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Play className="w-4 h-4 shrink-0" />
                  <span>{isSimulating ? 'Menguji Aliran...' : 'Uji Aliran Air'}</span>
                </button>
              </div>
            </div>

            {/* Simulation Result Panel */}
            {outcome && (
              <div
                className={`bg-white rounded-2xl p-6 border space-y-5 ${
                  outcome.passed ? 'border-emerald-300' : 'border-amber-300'
                }`}
              >
                <div className="flex items-start gap-3">
                  {outcome.passed ? (
                    <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
                  ) : (
                    <AlertTriangle className="w-6 h-6 text-amber-600 shrink-0 mt-0.5" />
                  )}
                  <div className="space-y-1">
                    <h3 className="font-display text-lg font-bold text-slate-900">
                      {outcome.summaryTitle}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {outcome.summaryText}
                    </p>
                  </div>
                </div>

                {/* 4 Metric Readout Strip */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <div className="text-xs text-slate-500">Kejernihan</div>
                    <div className="font-mono text-base font-bold text-slate-900 tabular-nums mt-0.5">
                      {outcome.clarityPercent}%
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <div className="text-xs text-slate-500">Kekeruhan Akhir</div>
                    <div className="font-mono text-base font-bold text-slate-900 tabular-nums mt-0.5">
                      {outcome.finalTurbidityNtu} NTU
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <div className="text-xs text-slate-500">Status Bau</div>
                    <div className="text-sm font-bold text-slate-900 mt-0.5">
                      {outcome.odorStatus}
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <div className="text-xs text-slate-500">Laju Aliran</div>
                    <div className="text-sm font-bold text-slate-900 mt-0.5">
                      {outcome.flowStatus}
                    </div>
                  </div>
                </div>

                {/* Layer-by-layer engineering feedback */}
                <div className="space-y-2 pt-2 border-t border-slate-100">
                  <div className="text-xs font-semibold text-slate-500">
                    Evaluasi Tiap Lapisan
                  </div>
                  <ul className="space-y-1.5 text-xs">
                    {outcome.layerFeedback.map((fb) => {
                      const mat = getMaterialById(fb.materialId);
                      return (
                        <li
                          key={fb.slotIndex}
                          className="flex items-start gap-2 text-slate-700"
                        >
                          <span
                            className={`font-mono font-semibold shrink-0 ${
                              fb.status === 'optimal'
                                ? 'text-emerald-700'
                                : fb.status === 'error'
                                ? 'text-rose-700'
                                : 'text-amber-700'
                            }`}
                          >
                            L{fb.slotIndex + 1} ({mat ? mat.shortName : 'Kosong'}):
                          </span>
                          <span>{fb.message}</span>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                {(outcome.passed || isCompleted) && (
                  <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700">
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                      Bagian 3 Selesai! Rancangan filtermu lolos uji rekayasa.
                    </span>
                    <button
                      type="button"
                      onClick={onNextPart}
                      className="px-4 py-2 text-sm font-semibold text-white bg-sky-600 rounded-lg hover:bg-sky-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Lanjut ke Bagian 4 (Kuis)
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
