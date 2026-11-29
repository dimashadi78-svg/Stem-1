import { useState } from 'react';
import { CheckCircle2, Layers } from 'lucide-react';
import {
  FILTER_MATERIALS,
  MATERIAL_MATCH_ITEMS,
  getMaterialById,
} from '../data/stemData';
import { MaterialId } from '../types/mission';
import { SectionHeaderBar } from './SectionHeaderBar';

interface Part2LayersProps {
  isCompleted: boolean;
  onComplete: () => void;
  onBackHome: () => void;
  onNextPart: () => void;
}

export function Part2Layers({
  isCompleted,
  onComplete,
  onBackHome,
  onNextPart,
}: Part2LayersProps) {
  const [selectedMaterialId, setSelectedMaterialId] =
    useState<MaterialId>('kerikil');
  const [exploredIds, setExploredIds] = useState<MaterialId[]>(['kerikil']);
  const [matchAnswers, setMatchAnswers] = useState<Record<string, MaterialId>>({});

  const activeMaterial =
    getMaterialById(selectedMaterialId) ?? FILTER_MATERIALS[0];

  const handleSelectMaterial = (id: MaterialId) => {
    setSelectedMaterialId(id);
    setExploredIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const handleMatchSelect = (itemId: string, matId: MaterialId) => {
    const updated = { ...matchAnswers, [itemId]: matId };
    setMatchAnswers(updated);

    const allMatched = MATERIAL_MATCH_ITEMS.every(
      (item) => updated[item.id] === item.correctMaterialId
    );
    if (allMatched && !isCompleted) {
      onComplete();
    }
  };

  const correctMatchCount = MATERIAL_MATCH_ITEMS.filter(
    (item) => matchAnswers[item.id] === item.correctMaterialId
  ).length;
  const allMatched = correctMatchCount === MATERIAL_MATCH_ITEMS.length;

  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-16">
      <SectionHeaderBar
        partNumber="02"
        title="2. Kenali Lapisan Filter"
        subtitle="Klik setiap lapisan bahan murah pada diagram botol untuk memahami ukuran pori, mekanisme kerja, dan jenis kotoran yang disaring."
        isCompleted={isCompleted}
        onBackHome={onBackHome}
      />

      <main className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-8 space-y-8">
        {/* Interactive Cross-Section Workbench */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Interactive Bottle Layer Diagram */}
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Layers className="w-5 h-5 text-sky-600 shrink-0" />
                <h2 className="font-display text-lg font-bold text-slate-900">
                  Penampang Filter Bertingkat
                </h2>
              </div>
              <span className="font-mono text-xs text-slate-500 tabular-nums">
                {exploredIds.length}/5 Dipelajari
              </span>
            </div>

            <p className="text-xs text-slate-600">
              Susunan ideal bergerak dari berpori besar (atas) menuju berpori sangat rapat (bawah). Klik lapisan mana saja untuk melihat detailnya.
            </p>

            <div className="flex flex-col gap-2 py-2">
              {FILTER_MATERIALS.map((mat, index) => {
                const isSelected = mat.id === activeMaterial.id;
                const isExplored = exploredIds.includes(mat.id);
                return (
                  <button
                    key={mat.id}
                    type="button"
                    onClick={() => handleSelectMaterial(mat.id)}
                    className={`w-full rounded-xl border p-3.5 flex items-center justify-between gap-3 transition-all cursor-pointer ${
                      isSelected
                        ? 'border-sky-500 bg-sky-50/70 ring-1 ring-sky-500'
                        : 'border-slate-200 bg-slate-50 hover:bg-slate-100'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className="w-9 h-9 rounded-lg border border-slate-300 shrink-0 flex items-center justify-center font-mono text-xs font-bold"
                        style={{
                          backgroundColor: mat.layerColor,
                          color:
                            mat.id === 'arang' || mat.id === 'ijuk'
                              ? '#FFFFFF'
                              : '#0F172A',
                        }}
                      >
                        L{index + 1}
                      </span>
                      <div className="text-left min-w-0">
                        <div className="text-sm font-bold text-slate-900 truncate">
                          {mat.name}
                        </div>
                        <div className="text-xs text-slate-500 truncate">
                          {mat.poreSize}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="font-mono text-xs font-semibold text-slate-700 tabular-nums">
                        Rp {mat.priceIdr.toLocaleString('id-ID')}
                      </span>
                      {isExplored && (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Detailed Material Inspector */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
                <div>
                  <div className="text-xs font-medium text-slate-500">
                    Posisi Rekomendasi: Lapisan {activeMaterial.recommendedSlot} ·{' '}
                    {activeMaterial.processType}
                  </div>
                  <h3 className="font-display text-2xl font-bold text-slate-900 mt-1">
                    {activeMaterial.name}
                  </h3>
                </div>
                <div className="text-right">
                  <div className="text-xs text-slate-500">Perkiraan Harga</div>
                  <div className="font-mono text-lg font-bold text-sky-700 tabular-nums">
                    Rp {activeMaterial.priceIdr.toLocaleString('id-ID')}
                  </div>
                </div>
              </div>

              {/* Micro-pore visual diagram */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center bg-slate-50 border border-slate-200 rounded-xl p-4">
                <div className="sm:col-span-4 flex justify-center">
                  <svg
                    viewBox="0 0 140 110"
                    className="w-36 h-28 rounded-lg border border-slate-200 bg-white"
                    role="img"
                    aria-label={`Struktur pori ${activeMaterial.name}`}
                  >
                    {activeMaterial.id === 'kerikil' && (
                      <g fill="#94A3B8" stroke="#475569" strokeWidth="1.5">
                        <ellipse cx="34" cy="32" rx="20" ry="15" />
                        <ellipse cx="82" cy="28" rx="22" ry="14" />
                        <ellipse cx="115" cy="54" rx="16" ry="18" />
                        <ellipse cx="56" cy="70" rx="24" ry="16" />
                        <ellipse cx="102" cy="88" rx="19" ry="13" />
                      </g>
                    )}
                    {activeMaterial.id === 'ijuk' && (
                      <g stroke="#78350F" strokeWidth="3" strokeLinecap="round">
                        <line x1="12" y1="20" x2="128" y2="50" />
                        <line x1="18" y1="55" x2="125" y2="25" />
                        <line x1="10" y1="80" x2="130" y2="68" />
                        <line x1="25" y1="15" x2="95" y2="95" />
                        <line x1="115" y1="15" x2="45" y2="98" />
                        <line x1="15" y1="95" x2="125" y2="90" />
                      </g>
                    )}
                    {activeMaterial.id === 'pasir' && (
                      <g fill="#EAB308">
                        {Array.from({ length: 42 }).map((_, i) => {
                          const x = 15 + ((i * 19) % 112);
                          const y = 14 + Math.floor(i / 6) * 14;
                          return <circle key={i} cx={x} cy={y} r="4.5" />;
                        })}
                      </g>
                    )}
                    {activeMaterial.id === 'arang' && (
                      <g>
                        <rect x="14" y="14" width="112" height="82" rx="10" fill="#1E293B" />
                        <g fill="#38BDF8" opacity="0.8">
                          <circle cx="38" cy="38" r="2.5" />
                          <circle cx="66" cy="30" r="2" />
                          <circle cx="98" cy="42" r="2.5" />
                          <circle cx="52" cy="64" r="2.5" />
                          <circle cx="82" cy="72" r="2" />
                          <circle cx="108" cy="76" r="2.5" />
                        </g>
                      </g>
                    )}
                    {activeMaterial.id === 'kapas' && (
                      <g fill="none" stroke="#94A3B8" strokeWidth="2">
                        {Array.from({ length: 9 }).map((_, i) => (
                          <path
                            key={i}
                            d={`M 10 ${14 + i * 10} Q 45 ${8 + i * 10}, 70 ${14 + i * 10} T 130 ${14 + i * 10}`}
                          />
                        ))}
                      </g>
                    )}
                  </svg>
                </div>
                <div className="sm:col-span-8 space-y-2">
                  <div className="text-xs font-mono font-semibold text-slate-500">
                    Ukuran Pori: {activeMaterial.poreSize}
                  </div>
                  <p className="text-sm font-medium text-slate-900 leading-relaxed">
                    {activeMaterial.primaryRole}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl border border-slate-200 space-y-2">
                  <h4 className="text-xs font-semibold text-emerald-700">
                    Zat yang Berhasil Disaring / Diserap
                  </h4>
                  <ul className="space-y-1.5 text-sm text-slate-700">
                    {activeMaterial.targets.map((target) => (
                      <li key={target} className="flex items-start gap-2">
                        <span className="text-emerald-600 font-bold" aria-hidden="true">
                          ·
                        </span>
                        <span>{target}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 rounded-xl border border-slate-200 space-y-2">
                  <h4 className="text-xs font-semibold text-amber-700">
                    Batasan &amp; Catatan Rekayasa
                  </h4>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {activeMaterial.limitations}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Material Matching Mini-Challenge */}
        <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="font-display text-xl font-bold text-slate-900">
                Uji Pemahaman Fungsi Lapisan
              </h2>
              <p className="text-sm text-slate-600">
                Pasangkan 4 deskripsi berikut dengan bahan filter yang tepat untuk menyelesaikan Bagian 2.
              </p>
            </div>
            <span className="font-mono text-sm font-semibold text-slate-700 tabular-nums shrink-0">
              {correctMatchCount}/{MATERIAL_MATCH_ITEMS.length} Tepat
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {MATERIAL_MATCH_ITEMS.map((item, idx) => {
              const selected = matchAnswers[item.id];
              const isCorrect = selected === item.correctMaterialId;
              return (
                <div
                  key={item.id}
                  className="p-4 rounded-xl border border-slate-200 bg-slate-50/60 space-y-3"
                >
                  <p className="text-sm font-semibold text-slate-900">
                    {idx + 1}. {item.clue}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {FILTER_MATERIALS.map((mat) => {
                      const isThis = selected === mat.id;
                      let btnStyle =
                        'bg-white border-slate-200 text-slate-700 hover:bg-slate-100';
                      if (isThis) {
                        btnStyle = isCorrect
                          ? 'bg-emerald-50 border-emerald-500 text-emerald-900 font-semibold'
                          : 'bg-rose-50 border-rose-400 text-rose-900 font-semibold';
                      }
                      return (
                        <button
                          key={mat.id}
                          type="button"
                          onClick={() => handleMatchSelect(item.id, mat.id)}
                          className={`px-3 py-1.5 text-xs rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${btnStyle}`}
                        >
                          {mat.shortName}
                        </button>
                      );
                    })}
                  </div>
                  {selected && (
                    <p
                      className={`text-xs ${
                        isCorrect ? 'text-emerald-700' : 'text-rose-700'
                      }`}
                    >
                      {isCorrect
                        ? item.explanation
                        : 'Belum tepat. Periksa kembali ukuran pori dan posisi bahan pada panel di atas.'}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          {(allMatched || isCompleted) && (
            <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                Bagian 2 Selesai! Kamu siap merancang filter buatanmu.
              </span>
              <button
                type="button"
                onClick={onNextPart}
                className="px-4 py-2 text-sm font-semibold text-white bg-sky-600 rounded-lg hover:bg-sky-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Lanjut ke Bagian 3
              </button>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
