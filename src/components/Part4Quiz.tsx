import { useState } from 'react';
import { Award, CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/stemData';
import { SectionHeaderBar } from './SectionHeaderBar';

interface Part4QuizProps {
  isCompleted: boolean;
  bestScore: number | null;
  onComplete: (scorePercent: number) => void;
  onBackHome: () => void;
}

export function Part4Quiz({
  isCompleted,
  bestScore,
  onComplete,
  onBackHome,
}: Part4QuizProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const currentQuestion = QUIZ_QUESTIONS[currentIndex];
  const chosenOption = selectedAnswers[currentQuestion.id];
  const hasChosenCurrent = chosenOption !== undefined;
  const answeredCount = Object.keys(selectedAnswers).length;

  const handleSelectOption = (optionIndex: number) => {
    if (isSubmitted) return;
    setSelectedAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: optionIndex,
    }));
  };

  const handleFinishQuiz = () => {
    setIsSubmitted(true);
    const correctCount = QUIZ_QUESTIONS.filter(
      (q) => selectedAnswers[q.id] === q.correctIndex
    ).length;
    const scorePercent = Math.round((correctCount / QUIZ_QUESTIONS.length) * 100);
    onComplete(scorePercent);
  };

  const handleRetry = () => {
    setSelectedAnswers({});
    setCurrentIndex(0);
    setIsSubmitted(false);
  };

  const correctTotal = QUIZ_QUESTIONS.filter(
    (q) => selectedAnswers[q.id] === q.correctIndex
  ).length;
  const finalPercent = Math.round((correctTotal / QUIZ_QUESTIONS.length) * 100);

  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-16">
      <SectionHeaderBar
        partNumber="04"
        title="4. Kuis Air Jernih"
        subtitle="Uji pemahamanmu mengenai indikator pencemaran air, prinsip pemisahan campuran, dan rekayasa filter bahan murah."
        isCompleted={isCompleted}
        onBackHome={onBackHome}
      />

      <main className="max-w-[920px] mx-auto px-4 sm:px-6 pt-8 space-y-6">
        {!isSubmitted ? (
          <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
            {/* Progress Row */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
              <div className="text-xs font-medium text-slate-500">
                Soal {currentIndex + 1} dari {QUIZ_QUESTIONS.length} · Topik:{' '}
                {currentQuestion.topic}
              </div>
              <div className="flex items-center gap-1.5">
                {QUIZ_QUESTIONS.map((q, idx) => {
                  const answered = selectedAnswers[q.id] !== undefined;
                  const active = idx === currentIndex;
                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => setCurrentIndex(idx)}
                      aria-label={`Pindah ke soal ${idx + 1}`}
                      className={`w-7 h-7 rounded-lg font-mono text-xs font-semibold transition-colors cursor-pointer ${
                        active
                          ? 'bg-sky-600 text-white'
                          : answered
                          ? 'bg-emerald-50 border border-emerald-300 text-emerald-800'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Question Stem */}
            <div className="space-y-4">
              <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900 leading-snug">
                {currentQuestion.question}
              </h2>

              <div className="space-y-2.5">
                {currentQuestion.options.map((opt, idx) => {
                  const isSelected = chosenOption === idx;
                  const isRight = idx === currentQuestion.correctIndex;

                  let cardStyle =
                    'bg-slate-50 border-slate-200 text-slate-800 hover:bg-slate-100';
                  if (hasChosenCurrent) {
                    if (isSelected && isRight) {
                      cardStyle = 'bg-emerald-50 border-emerald-500 text-emerald-950';
                    } else if (isSelected && !isRight) {
                      cardStyle = 'bg-rose-50 border-rose-400 text-rose-950';
                    } else if (isRight) {
                      cardStyle = 'bg-emerald-50/50 border-emerald-300 text-emerald-900';
                    }
                  }

                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => handleSelectOption(idx)}
                      className={`w-full text-left px-4 py-3.5 rounded-xl border transition-colors flex items-start gap-3 cursor-pointer ${cardStyle}`}
                    >
                      <span className="font-mono text-xs font-bold mt-0.5 shrink-0">
                        {String.fromCharCode(65 + idx)}.
                      </span>
                      <span className="text-sm sm:text-base">{opt}</span>
                    </button>
                  );
                })}
              </div>

              {hasChosenCurrent && (
                <div
                  className={`p-4 rounded-xl border text-sm leading-relaxed ${
                    chosenOption === currentQuestion.correctIndex
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                      : 'bg-amber-50 border-amber-200 text-amber-950'
                  }`}
                >
                  <div className="font-semibold mb-1">
                    {chosenOption === currentQuestion.correctIndex
                      ? 'Jawaban Tepat!'
                      : 'Pembahasan Ilmiah:'}
                  </div>
                  {currentQuestion.explanation}
                </div>
              )}
            </div>

            {/* Footer Controls */}
            <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
                disabled={currentIndex === 0}
                className="px-4 py-2 text-sm font-semibold text-slate-700 bg-slate-100 rounded-lg hover:bg-slate-200 disabled:opacity-40 transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:cursor-not-allowed"
              >
                Sebelumnya
              </button>

              {currentIndex < QUIZ_QUESTIONS.length - 1 ? (
                <button
                  type="button"
                  onClick={() =>
                    setCurrentIndex((prev) =>
                      Math.min(QUIZ_QUESTIONS.length - 1, prev + 1)
                    )
                  }
                  className="px-5 py-2 text-sm font-semibold text-white bg-sky-600 rounded-lg hover:bg-sky-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Soal Berikutnya
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleFinishQuiz}
                  disabled={answeredCount < QUIZ_QUESTIONS.length}
                  className="px-5 py-2 text-sm font-semibold text-white bg-emerald-600 rounded-lg hover:bg-emerald-700 disabled:opacity-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:cursor-not-allowed"
                >
                  {answeredCount < QUIZ_QUESTIONS.length
                    ? `Jawab Semua (${answeredCount}/${QUIZ_QUESTIONS.length})`
                    : 'Selesai & Lihat Nilai'}
                </button>
              )}
            </div>
          </div>
        ) : (
          <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-sky-50 border border-sky-200 flex items-center justify-center shrink-0">
                  <Award className="w-6 h-6 text-sky-600" />
                </div>
                <div>
                  <div className="text-xs font-medium text-slate-500">
                    Hasil Evaluasi Kuis Air Jernih
                  </div>
                  <h2 className="font-display text-2xl font-bold text-slate-900 mt-0.5">
                    {finalPercent >= 75
                      ? 'Hebat! Pemahaman STEM Sangat Baik'
                      : 'Bagus! Terus Perkuat Konsep Pencemaran Air'}
                  </h2>
                  <p className="text-sm text-slate-600 mt-1">
                    Kamu menjawab benar {correctTotal} dari {QUIZ_QUESTIONS.length} soal.
                    {bestScore !== null && ` Nilai terbaik tersimpan: ${bestScore}%.`}
                  </p>
                </div>
              </div>

              <div className="text-left sm:text-right shrink-0">
                <div className="text-xs text-slate-500">Skor Akhir</div>
                <div className="font-mono text-3xl font-bold text-sky-700 tabular-nums">
                  {finalPercent}%
                </div>
              </div>
            </div>

            {/* Answer Review List */}
            <div className="space-y-3">
              <h3 className="font-display text-base font-bold text-slate-900">
                Ringkasan Jawaban
              </h3>
              {QUIZ_QUESTIONS.map((q, idx) => {
                const chosen = selectedAnswers[q.id];
                const isCorrect = chosen === q.correctIndex;
                return (
                  <div
                    key={q.id}
                    className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 space-y-1.5"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <p className="text-sm font-semibold text-slate-900">
                        {idx + 1}. {q.question}
                      </p>
                      {isCorrect ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                      ) : (
                        <XCircle className="w-5 h-5 text-rose-600 shrink-0" />
                      )}
                    </div>
                    <p className="text-xs text-slate-600">{q.explanation}</p>
                  </div>
                );
              })}
            </div>

            <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={handleRetry}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-slate-700 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4 shrink-0" />
                <span>Ulangi Kuis</span>
              </button>

              <button
                type="button"
                onClick={onBackHome}
                className="px-5 py-2.5 text-sm font-semibold text-white bg-sky-600 rounded-lg hover:bg-sky-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Kembali ke Beranda
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
