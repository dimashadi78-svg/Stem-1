export type SectionId = 'home' | 'bagian1' | 'bagian2' | 'bagian3' | 'bagian4';

export type MissionPartKey = 'bagian1' | 'bagian2' | 'bagian3' | 'bagian4';

export interface CompletedSections {
  bagian1: boolean;
  bagian2: boolean;
  bagian3: boolean;
  bagian4: boolean;
}

export interface WaterSample {
  id: string;
  code: string;
  title: string;
  category: 'Fisika' | 'Kimia' | 'Biologi';
  source: string;
  turbidityNtu: number;
  phLevel: number;
  odor: string;
  visualColor: string;
  microViewTitle: string;
  microViewDesc: string;
  impact: string;
  removableBySimpleFilter: boolean;
  filterNote: string;
}

export interface DiagnosticQuestion {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export type MaterialId = 'kerikil' | 'ijuk' | 'pasir' | 'arang' | 'kapas';

export interface FilterMaterial {
  id: MaterialId;
  name: string;
  shortName: string;
  priceIdr: number;
  poreSize: string;
  processType: 'Filtrasi Fisik' | 'Adsorpsi Kimia';
  layerColor: string;
  layerPatternColor: string;
  primaryRole: string;
  targets: string[];
  limitations: string;
  recommendedSlot: number; // 1 = top, 5 = bottom
}

export interface MaterialMatchItem {
  id: string;
  clue: string;
  correctMaterialId: MaterialId;
  explanation: string;
}

export interface SimulationOutcome {
  passed: boolean;
  clarityPercent: number;
  finalTurbidityNtu: number;
  odorStatus: 'Tidak Berbau' | 'Sedikit Berbau' | 'Masih Berbau Tajam';
  flowStatus: 'Lancar' | 'Tersumbat Sebagian' | 'Tersumbat Parah' | 'Terlalu Cepat & Bocor';
  totalCostIdr: number;
  budgetExceeded: boolean;
  score: number;
  layerFeedback: {
    slotIndex: number;
    materialId: MaterialId | null;
    status: 'optimal' | 'warning' | 'error';
    message: string;
  }[];
  summaryTitle: string;
  summaryText: string;
}

export interface QuizQuestion {
  id: string;
  topic: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}
