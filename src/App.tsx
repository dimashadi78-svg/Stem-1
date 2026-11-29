import { useEffect, useState } from 'react';
import { HomeView } from './components/HomeView';
import { Part1Mystery } from './components/Part1Mystery';
import { Part2Layers } from './components/Part2Layers';
import { Part3Designer } from './components/Part3Designer';
import { Part4Quiz } from './components/Part4Quiz';
import { TopNav } from './components/TopNav';
import {
  CompletedSections,
  MaterialId,
  MissionPartKey,
  SectionId,
} from './types/mission';

const STORAGE_KEY = 'misi_air_jernih_progress_v1';

interface StoredProgress {
  completed: CompletedSections;
  bestQuizScore: number | null;
  savedFilterSlots: (MaterialId | null)[];
}

const DEFAULT_PROGRESS: StoredProgress = {
  completed: {
    bagian1: false,
    bagian2: false,
    bagian3: false,
    bagian4: false,
  },
  bestQuizScore: null,
  savedFilterSlots: [null, null, null, null, null],
};

function loadProgress(): StoredProgress {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<StoredProgress>;
    return {
      completed: {
        ...DEFAULT_PROGRESS.completed,
        ...(parsed.completed ?? {}),
      },
      bestQuizScore:
        typeof parsed.bestQuizScore === 'number' ? parsed.bestQuizScore : null,
      savedFilterSlots:
        Array.isArray(parsed.savedFilterSlots) &&
        parsed.savedFilterSlots.length === 5
          ? parsed.savedFilterSlots
          : DEFAULT_PROGRESS.savedFilterSlots,
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export default function App() {
  const [activeSection, setActiveSection] = useState<SectionId>('home');
  const [progress, setProgress] = useState<StoredProgress>(() => loadProgress());

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage write errors in restricted environments
    }
  }, [progress]);

  const handleNavigate = (section: SectionId) => {
    setActiveSection(section);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleMarkComplete = (part: MissionPartKey) => {
    setProgress((prev) => ({
      ...prev,
      completed: {
        ...prev.completed,
        [part]: true,
      },
    }));
  };

  const handleCompleteQuiz = (scorePercent: number) => {
    setProgress((prev) => ({
      ...prev,
      completed: {
        ...prev.completed,
        bagian4: true,
      },
      bestQuizScore:
        prev.bestQuizScore === null
          ? scorePercent
          : Math.max(prev.bestQuizScore, scorePercent),
    }));
  };

  const handleSaveSlots = (slots: (MaterialId | null)[]) => {
    setProgress((prev) => ({
      ...prev,
      savedFilterSlots: slots,
    }));
  };

  const handleResetProgress = () => {
    setProgress(DEFAULT_PROGRESS);
    setActiveSection('home');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-slate-900">
      <TopNav
        activeSection={activeSection}
        completed={progress.completed}
        onNavigate={handleNavigate}
      />

      <div className="flex-1">
        {activeSection === 'home' && (
          <HomeView
            completed={progress.completed}
            bestQuizScore={progress.bestQuizScore}
            onNavigate={handleNavigate}
            onResetProgress={handleResetProgress}
          />
        )}

        {activeSection === 'bagian1' && (
          <Part1Mystery
            isCompleted={progress.completed.bagian1}
            onComplete={() => handleMarkComplete('bagian1')}
            onBackHome={() => handleNavigate('home')}
            onNextPart={() => handleNavigate('bagian2')}
          />
        )}

        {activeSection === 'bagian2' && (
          <Part2Layers
            isCompleted={progress.completed.bagian2}
            onComplete={() => handleMarkComplete('bagian2')}
            onBackHome={() => handleNavigate('home')}
            onNextPart={() => handleNavigate('bagian3')}
          />
        )}

        {activeSection === 'bagian3' && (
          <Part3Designer
            isCompleted={progress.completed.bagian3}
            savedSlots={progress.savedFilterSlots}
            onSaveSlots={handleSaveSlots}
            onComplete={() => handleMarkComplete('bagian3')}
            onBackHome={() => handleNavigate('home')}
            onNextPart={() => handleNavigate('bagian4')}
          />
        )}

        {activeSection === 'bagian4' && (
          <Part4Quiz
            isCompleted={progress.completed.bagian4}
            bestScore={progress.bestQuizScore}
            onComplete={handleCompleteQuiz}
            onBackHome={() => handleNavigate('home')}
          />
        )}
      </div>

      {/* Clean Standard Footer */}
      <footer className="border-t border-slate-200 bg-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <span>Misi Air Jernih · Media Pembelajaran Interaktif STEM IPA SMP Kelas VII</span>
          <span>Topik Pencemaran Air &amp; Teknologi Filtrasi Sederhana</span>
        </div>
      </footer>
    </div>
  );
}
