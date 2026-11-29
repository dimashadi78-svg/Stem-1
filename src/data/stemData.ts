import {
  DiagnosticQuestion,
  FilterMaterial,
  MaterialId,
  MaterialMatchItem,
  QuizQuestion,
  SimulationOutcome,
  WaterSample,
} from '../types/mission';

export const HERO_IMAGE_PATH = '/src/assets/images/hero_river_investigation_1795917299446.jpg';

export const MISSION_PARTS = [
  {
    id: 'bagian1' as const,
    number: '01',
    title: 'Misteri Air Keruh',
    shortLabel: '1. Misteri',
    subtitle: 'Investigasi pencemar fisik, kimia, dan biologis pada air sungai sekolah.',
    stemFocus: 'Sains & Observasi',
  },
  {
    id: 'bagian2' as const,
    number: '02',
    title: 'Kenali Lapisan Filter',
    shortLabel: '2. Lapisan',
    subtitle: 'Pelajari fungsi, ukuran pori, dan biaya bahan penyaring murah di sekitar kita.',
    stemFocus: 'Teknologi Material',
  },
  {
    id: 'bagian3' as const,
    number: '03',
    title: 'Rancang Filtermu',
    shortLabel: '3. Rancang',
    subtitle: 'Susun urutan lapisan botol filter dan uji aliran air keruh secara langsung.',
    stemFocus: 'Rekayasa (Engineering)',
  },
  {
    id: 'bagian4' as const,
    number: '04',
    title: 'Kuis Air Jernih',
    shortLabel: '4. Kuis',
    subtitle: 'Uji pemahamanmu tentang pencemaran air dan prinsip pemisahan campuran.',
    stemFocus: 'Evaluasi Konsep',
  },
];

export const WATER_SAMPLES: WaterSample[] = [
  {
    id: 'sampel-a',
    code: 'Sampel A',
    title: 'Lumpur & Pasir Halus',
    category: 'Fisika',
    source: 'Aliran air hujan dari tanah terbuka di tebing sungai',
    turbidityNtu: 92,
    phLevel: 7.0,
    odor: 'Bau tanah basah',
    visualColor: '#9A6B3F',
    microViewTitle: 'Partikel Sedimen Tersuspensi (10–200 µm)',
    microViewDesc:
      'Terlihat butiran tanah liat, lanau, dan pasir halus yang melayang sehingga cahaya matahari sulit menembus air.',
    impact:
      'Menghambat fotosintesis tumbuhan air dan menyumbat insang ikan yang hidup di sungai.',
    removableBySimpleFilter: true,
    filterNote: 'Dapat disaring oleh lapisan kerikil, ijuk, dan pasir halus (filtrasi mekanis).',
  },
  {
    id: 'sampel-b',
    code: 'Sampel B',
    title: 'Busa Detergen & Minyak Kantin',
    category: 'Kimia',
    source: 'Saluran pembuangan cucian piring dan limbah rumah tangga warga',
    turbidityNtu: 58,
    phLevel: 8.9,
    odor: 'Bau sabun menyengat dan tengik',
    visualColor: '#CBD5E1',
    microViewTitle: 'Lapisan Surfaktan & Emulsi Lemak',
    microViewDesc:
      'Molekul sabun membentuk lapisan tipis di permukaan air dan mengikat molekul bau serta minyak.',
    impact:
      'Menaikkan pH air menjadi basa dan menghalangi difusi oksigen dari udara ke dalam air.',
    removableBySimpleFilter: true,
    filterNote: 'Bau dan warna kimianya dapat dikurangi oleh pori mikro arang aktif (adsorpsi).',
  },
  {
    id: 'sampel-c',
    code: 'Sampel C',
    title: 'Sisa Organik & Bakteri Pengurai',
    category: 'Biologi',
    source: 'Pembusukan sisa makanan dan limbah organik di tepi sungai',
    turbidityNtu: 74,
    phLevel: 6.2,
    odor: 'Bau busuk menyengat (gas belerang)',
    visualColor: '#78716C',
    microViewTitle: 'Koloni Mikroorganisme & Serat Organik',
    microViewDesc:
      'Di bawah pembesaran mikroskop terlihat bakteri pengurai yang berkembang biak cepat di sekitar serpihan organik.',
    impact:
      'Menghabiskan oksigen terlarut (DO rendah) dan berisiko menyebabkan penyakit diare jika tertelan.',
    removableBySimpleFilter: false,
    filterNote:
      'Serpihan organiknya tersaring, tetapi bakteri berukuran sangat kecil (< 2 µm) masih lolos sehingga air hasil filter wajib direbus sebelum diminum.',
  },
  {
    id: 'sampel-d',
    code: 'Sampel D',
    title: 'Serpihan Plastik & Daun Kering',
    category: 'Fisika',
    source: 'Sampah bungkus makanan dan dedaunan yang hanyut di belakang sekolah',
    turbidityNtu: 65,
    phLevel: 6.9,
    odor: 'Bau apek daun membusuk',
    visualColor: '#A16207',
    microViewTitle: 'Makro-Partikel Padat & Serat Kasar',
    microViewDesc:
      'Potongan plastik, serat daun, dan serpihan kayu berukuran milimeter mengapung di permukaan.',
    impact:
      'Menyumbat aliran air sungai dan berpotensi terpecah menjadi mikroplastik berbahaya.',
    removableBySimpleFilter: true,
    filterNote: 'Mudah tertahan oleh lapisan paling atas seperti batu kerikil dan ijuk.',
  },
];

export const DIAGNOSTIC_QUESTIONS: DiagnosticQuestion[] = [
  {
    id: 'diag-1',
    prompt:
      'Berdasarkan pengamatanmu, pencemar manakah yang menyebabkan air sungai menjadi cokelat keruh dan menghalangi cahaya matahari?',
    options: [
      'Lumpur dan partikel tanah tersuspensi (pencemar fisika)',
      'Gas oksigen yang larut dari udara',
      'Batu besar di dasar sungai yang diam',
    ],
    correctIndex: 0,
    explanation:
      'Benar! Partikel lumpur dan tanah halus melayang di dalam air (tersuspensi) sehingga meningkatkan kekeruhan (NTU) dan menghalangi cahaya.',
  },
  {
    id: 'diag-2',
    prompt:
      'Mengapa Sampel B memiliki pH 8,9 (basa) dan berbau menyengat?',
    options: [
      'Karena bercampur air hujan murni',
      'Karena mengandung limbah kimia detergen dan sisa minyak cucian',
      'Karena terlalu banyak batu kerikil di dasar sungai',
    ],
    correctIndex: 1,
    explanation:
      'Tepat! Detergen bersifat basa sehingga menaikkan pH air di atas netral (pH 7) dan menimbulkan bau serta busa.',
  },
  {
    id: 'diag-3',
    prompt:
      'Jika kita membuat filter air sederhana dari botol dan bahan murah, apakah air hasil penyaringan langsung aman diminum tanpa dimasak?',
    options: [
      'Ya, karena semua bakteri otomatis mati oleh batu kerikil',
      'Belum tentu, karena bakteri mikroskopis masih bisa lolos dan harus dimatikan dengan perebusan',
      'Ya, asalkan airnya sudah terlihat bening',
    ],
    correctIndex: 1,
    explanation:
      'Tepat sekali! Filter sederhana efektif menjernihkan partikel fisik dan menyerap bau, namun bakteri biologis tetap perlu dimatikan dengan cara direbus hingga mendidih.',
  },
];

export const FILTER_MATERIALS: FilterMaterial[] = [
  {
    id: 'kerikil',
    name: 'Batu Kerikil',
    shortName: 'Kerikil',
    priceIdr: 1000,
    poreSize: '5 – 15 mm (Pori Besar)',
    processType: 'Filtrasi Fisik',
    layerColor: '#94A3B8',
    layerPatternColor: '#64748B',
    primaryRole: 'Penyaring kasar tahap pertama untuk menahan daun, ranting, dan kotoran besar.',
    targets: ['Serpihan daun & plastik', 'Gumpalan lumpur besar', 'Memperlambat arus air masuk'],
    limitations: 'Tidak bisa menyaring lumpur halus ataupun menghilangkan bau.',
    recommendedSlot: 1,
  },
  {
    id: 'ijuk',
    name: 'Ijuk / Serabut Kelapa',
    shortName: 'Ijuk / Sabut',
    priceIdr: 2000,
    poreSize: '1 – 3 mm (Serat Bersilang)',
    processType: 'Filtrasi Fisik',
    layerColor: '#78350F',
    layerPatternColor: '#451A03',
    primaryRole: 'Penyekat berserat yang menahan kotoran sedang dan menjaga lapisan di atas tidak bercampur.',
    targets: ['Kotoran organik sedang', 'Gumpalan busa & serat', 'Penyekat antar lapisan'],
    limitations: 'Belum cukup rapat untuk menahan partikel lempung yang sangat halus.',
    recommendedSlot: 2,
  },
  {
    id: 'pasir',
    name: 'Pasir Halus (Silika)',
    shortName: 'Pasir Halus',
    priceIdr: 2000,
    poreSize: '0,2 – 0,8 mm (Pori Kecil)',
    processType: 'Filtrasi Fisik',
    layerColor: '#EAB308',
    layerPatternColor: '#CA8A04',
    primaryRole: 'Menyaring partikel lumpur halus dan endapan penyebab kekeruhan air.',
    targets: ['Lumpur & lanau halus', 'Partikel koloid kecil', 'Kekeruhan fisik (NTU)'],
    limitations: 'Mudah tersumbat jika langsung terkena kotoran besar tanpa kerikil di atasnya.',
    recommendedSlot: 3,
  },
  {
    id: 'arang',
    name: 'Arang Aktif / Batok Kelapa',
    shortName: 'Arang Aktif',
    priceIdr: 4000,
    poreSize: 'Mikropori (< 0,002 mm)',
    processType: 'Adsorpsi Kimia',
    layerColor: '#1E293B',
    layerPatternColor: '#0F172A',
    primaryRole: 'Menyerap bau tak sedap, warna terlarut, dan zat kimia ringan melalui permukaan berpori.',
    targets: ['Bau busuk & bau sabun', 'Zat warna terlarut', 'Sisa klorin & polutan kimia ringan'],
    limitations: 'Jika tidak ditahan kapas di bawahnya, serpihan arang hitam bisa terbawa keluar.',
    recommendedSlot: 4,
  },
  {
    id: 'kapas',
    name: 'Kapas / Kain Kasa Bersih',
    shortName: 'Kapas / Kasa',
    priceIdr: 2000,
    poreSize: '0,05 – 0,1 mm (Serat Rapat)',
    processType: 'Filtrasi Fisik',
    layerColor: '#F1F5F9',
    layerPatternColor: '#CBD5E1',
    primaryRole: 'Penyaring akhir partikel mikro dan penahan agar pasir atau serbuk arang tidak lolos.',
    targets: ['Sisa partikel mikro', 'Menahan serbuk arang & pasir', 'Menjaga air keluaran tetap bening'],
    limitations: 'Akan langsung tersumbat (macet) bila diletakkan di lapisan paling atas.',
    recommendedSlot: 5,
  },
];

export const MATERIAL_MATCH_ITEMS: MaterialMatchItem[] = [
  {
    id: 'match-1',
    clue: 'Memiliki ribuan mikropori karbon yang bekerja secara adsorpsi untuk menghilangkan bau dan warna air.',
    correctMaterialId: 'arang',
    explanation: 'Arang aktif mengikat molekul penyebab bau dan zat warna pada permukaan mikroporinya (adsorpsi).',
  },
  {
    id: 'match-2',
    clue: 'Berukuran besar dan kuat, paling cocok di bagian paling atas untuk menahan daun, plastik, dan memecah aliran.',
    correctMaterialId: 'kerikil',
    explanation: 'Batu kerikil diletakkan di bagian atas agar sampah kasar tertahan lebih dulu sebelum mencapai pori halus.',
  },
  {
    id: 'match-3',
    clue: 'Butiran rapat berpori kecil yang bertugas menyaring partikel lumpur halus penyebab air keruh.',
    correctMaterialId: 'pasir',
    explanation: 'Pasir halus menyaring partikel lumpur berukuran kecil yang lolos dari kerikil dan ijuk.',
  },
  {
    id: 'match-4',
    clue: 'Diletakkan di bagian paling bawah dekat mulut botol untuk menahan serbuk arang dan menyaring sisa partikel mikro.',
    correctMaterialId: 'kapas',
    explanation: 'Kapas atau kain kasa menjaga agar pasir dan serbuk arang tidak hanyut ke dalam gelas penampung.',
  },
];

export const BUDGET_LIMIT_IDR = 15000;

export function getMaterialById(id: MaterialId | null): FilterMaterial | undefined {
  if (!id) return undefined;
  return FILTER_MATERIALS.find((m) => m.id === id);
}

/**
 * Evaluates a 5-slot top-to-bottom filter design (slot 0 = top, slot 4 = bottom).
 */
export function simulateFilter(slots: (MaterialId | null)[]): SimulationOutcome {
  const filledIndices = slots
    .map((mat, idx) => ({ mat, idx }))
    .filter((entry): entry is { mat: MaterialId; idx: number } => entry.mat !== null);

  const totalCostIdr = filledIndices.reduce((acc, item) => {
    const info = getMaterialById(item.mat);
    return acc + (info ? info.priceIdr : 0);
  }, 0);

  const budgetExceeded = totalCostIdr > BUDGET_LIMIT_IDR;

  if (filledIndices.length === 0) {
    return {
      passed: false,
      clarityPercent: 5,
      finalTurbidityNtu: 90,
      odorStatus: 'Masih Berbau Tajam',
      flowStatus: 'Terlalu Cepat & Bocor',
      totalCostIdr: 0,
      budgetExceeded: false,
      score: 0,
      layerFeedback: slots.map((_, idx) => ({
        slotIndex: idx,
        materialId: null,
        status: 'error',
        message: 'Lapisan kosong — air keruh langsung mengalir tanpa penyaringan.',
      })),
      summaryTitle: 'Filter Belum Terisi',
      summaryText: 'Pilih minimal beberapa bahan penyaring ke dalam botol sebelum menjalankan uji aliran air.',
    };
  }

  const hasKerikil = slots.includes('kerikil');
  const hasIjuk = slots.includes('ijuk');
  const hasPasir = slots.includes('pasir');
  const hasArang = slots.includes('arang');
  const hasKapas = slots.includes('kapas');

  const firstIndexOf = (id: MaterialId) => slots.indexOf(id);
  const lastIndexOf = (id: MaterialId) => slots.lastIndexOf(id);

  // Check clogging: kapas or pasir at top before kerikil/ijuk
  const topSlot = filledIndices[0]?.mat;
  const isTopClogged = topSlot === 'kapas' || topSlot === 'pasir';
  const kapasAboveCoarse =
    hasKapas &&
    ((hasKerikil && firstIndexOf('kapas') < firstIndexOf('kerikil')) ||
      (hasPasir && firstIndexOf('kapas') < firstIndexOf('pasir')) ||
      (hasIjuk && firstIndexOf('kapas') < firstIndexOf('ijuk')));

  // Check leakage: pasir or arang without kapas below them
  const bottomSlot = filledIndices[filledIndices.length - 1]?.mat;
  const fineMaterialLeaks =
    (hasPasir || hasArang) &&
    (!hasKapas ||
      (hasPasir && lastIndexOf('kapas') < lastIndexOf('pasir')) ||
      (hasArang && lastIndexOf('kapas') < lastIndexOf('arang')));

  // Calculate clarity
  let clarity = 12;
  if (hasKerikil) clarity += 14;
  if (hasIjuk) clarity += 14;
  if (hasPasir) clarity += 28;
  if (hasArang) clarity += 14;
  if (hasKapas) clarity += 14;

  if (isTopClogged) clarity -= 15;
  if (kapasAboveCoarse) clarity -= 12;
  if (fineMaterialLeaks) clarity -= 24;
  if (hasKerikil && hasPasir && firstIndexOf('kerikil') > firstIndexOf('pasir')) {
    clarity -= 10;
  }

  clarity = Math.max(8, Math.min(98, clarity));
  const finalTurbidityNtu = Math.max(2, Math.round(90 * (1 - clarity / 100)));

  // Odor status
  let odorStatus: SimulationOutcome['odorStatus'] = 'Masih Berbau Tajam';
  if (hasArang) {
    odorStatus = clarity >= 75 ? 'Tidak Berbau' : 'Sedikit Berbau';
  } else if (hasPasir && hasKapas) {
    odorStatus = 'Masih Berbau Tajam';
  }

  // Flow status
  let flowStatus: SimulationOutcome['flowStatus'] = 'Lancar';
  if (isTopClogged || kapasAboveCoarse) {
    flowStatus = topSlot === 'kapas' ? 'Tersumbat Parah' : 'Tersumbat Sebagian';
  } else if (fineMaterialLeaks || filledIndices.length <= 2) {
    flowStatus = 'Terlalu Cepat & Bocor';
  }

  // Layer-by-layer engineering feedback
  const layerFeedback = slots.map((mat, idx) => {
    if (!mat) {
      return {
        slotIndex: idx,
        materialId: null,
        status: 'warning' as const,
        message: 'Slot kosong. Mengisi seluruh 5 lapisan membantu filtrasi bertahap.',
      };
    }

    if (mat === 'kerikil') {
      if (idx <= 1) {
        return {
          slotIndex: idx,
          materialId: mat,
          status: 'optimal' as const,
          message: 'Posisi ideal di bagian atas: menahan sampah kasar & memecah aliran.',
        };
      }
      return {
        slotIndex: idx,
        materialId: mat,
        status: 'warning' as const,
        message: 'Kerikil lebih efektif ditempatkan di lapisan paling atas (Lapisan 1).',
      };
    }

    if (mat === 'ijuk') {
      if (idx >= 1 && idx <= 2) {
        return {
          slotIndex: idx,
          materialId: mat,
          status: 'optimal' as const,
          message: 'Menahan kotoran sedang & mencegah pasir di bawahnya cepat tersumbat.',
        };
      }
      return {
        slotIndex: idx,
        materialId: mat,
        status: 'warning' as const,
        message: 'Ijuk bekerja baik di antara kerikil dan pasir (Lapisan 2).',
      };
    }

    if (mat === 'pasir') {
      if (idx === 0) {
        return {
          slotIndex: idx,
          materialId: mat,
          status: 'error' as const,
          message: 'Terlalu halus untuk posisi paling atas! Lumpur besar menyumbat permukaan pasir.',
        };
      }
      if (!hasKapas || lastIndexOf('kapas') < idx) {
        return {
          slotIndex: idx,
          materialId: mat,
          status: 'error' as const,
          message: 'Butuh kapas/kasa di bawahnya agar butiran pasir tidak hanyut ke air hasil.',
        };
      }
      return {
        slotIndex: idx,
        materialId: mat,
        status: 'optimal' as const,
        message: 'Menyaring lumpur halus dengan baik sehingga kekeruhan turun drastis.',
      };
    }

    if (mat === 'arang') {
      if (!hasKapas || lastIndexOf('kapas') < idx) {
        return {
          slotIndex: idx,
          materialId: mat,
          status: 'error' as const,
          message: 'Tambahkan kapas/kasa di bawah arang agar serbuk hitam tidak ikut keluar.',
        };
      }
      return {
        slotIndex: idx,
        materialId: mat,
        status: 'optimal' as const,
        message: 'Pori mikro arang aktif menyerap bau sabun dan zat warna terlarut.',
      };
    }

    // kapas
    if (idx === 0) {
      return {
        slotIndex: idx,
        materialId: mat,
        status: 'error' as const,
        message: 'Kapas di lapisan atas langsung mampet terkena lumpur kasar dan daun!',
      };
    }
    if (idx === 4 || idx === filledIndices[filledIndices.length - 1]?.idx) {
      return {
        slotIndex: idx,
        materialId: mat,
        status: 'optimal' as const,
        message: 'Posisi penahan akhir yang tepat: menjaga air keluaran tetap bersih.',
      };
    }
    return {
      slotIndex: idx,
      materialId: mat,
      status: 'warning' as const,
      message: 'Kapas paling efektif di lapisan paling bawah (Lapisan 5) sebagai penahan akhir.',
    };
  });

  const passed =
    clarity >= 85 &&
    odorStatus === 'Tidak Berbau' &&
    flowStatus === 'Lancar' &&
    !budgetExceeded;

  let summaryTitle = 'Filter Perlu Disempurnakan';
  let summaryText =
    'Periksa catatan tiap lapisan. Prinsip filter air bertingkat: susun dari bahan berpori besar di atas hingga berpori paling halus di bawah.';

  if (passed) {
    summaryTitle = 'Rancangan Filter Berhasil!';
    summaryText =
      'Air keruh dan berbau berhasil dijernihkan secara bertahap dengan biaya bahan murah dan aliran lancar.';
  } else if (isTopClogged || kapasAboveCoarse) {
    summaryTitle = 'Filter Tersumbat di Bagian Atas';
    summaryText =
      'Bahan berpori halus (pasir/kapas) diletakkan terlalu atas sehingga langsung tertutup lumpur kasar. Letakkan kerikil dan ijuk di atas.';
  } else if (fineMaterialLeaks) {
    summaryTitle = 'Butiran Pasir/Arang Bocor ke Gelas';
    summaryText =
      'Air masih membawa serbuk pasir atau arang karena belum ada kapas/kain kasa di lapisan paling bawah.';
  } else if (!hasArang) {
    summaryTitle = 'Air Sudah Lebih Jernih, Tapi Masih Berbau';
    summaryText =
      'Pasir dan kerikil hanya menyaring padatan fisik. Tambahkan arang aktif untuk mengadsorpsi bau tak sedap.';
  } else if (budgetExceeded) {
    summaryTitle = 'Anggaran Bahan Melebihi Batas Murah';
    summaryText = `Total biaya Rp ${totalCostIdr.toLocaleString('id-ID')} melebihi batas hemat Rp ${BUDGET_LIMIT_IDR.toLocaleString('id-ID')}. Kurangi bahan berulang.`;
  }

  return {
    passed,
    clarityPercent: clarity,
    finalTurbidityNtu,
    odorStatus,
    flowStatus,
    totalCostIdr,
    budgetExceeded,
    score: clarity,
    layerFeedback,
    summaryTitle,
    summaryText,
  };
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    topic: 'Indikator Pencemaran Air',
    question:
      'Air sungai di belakang sekolah tampak berwarna cokelat pekat, memiliki nilai kekeruhan 90 NTU, dan berbau busuk. Sifat pencemaran yang ditunjukkan oleh warna keruh tersebut termasuk parameter...',
    options: ['Parameter fisika', 'Parameter kimia', 'Parameter biologi', 'Parameter radioaktif'],
    correctIndex: 0,
    explanation:
      'Kekeruhan, warna, suhu, dan padatan tersuspensi termasuk parameter fisika pencemaran air yang dapat diamati langsung.',
  },
  {
    id: 'q2',
    topic: 'Dampak Limbah Detergen',
    question:
      'Limbah busa detergen dari cucian yang masuk ke sungai menaikkan pH air menjadi 8,9. Dampak utama limbah detergen terhadap ekosistem ikan sungai adalah...',
    options: [
      'Menambah oksigen terlarut bagi ikan',
      'Menghalangi difusi oksigen dari udara dan merusak insang ikan',
      'Membuat air sungai menjadi lebih jernih secara alami',
      'Mengubah pH air menjadi sangat asam',
    ],
    correctIndex: 1,
    explanation:
      'Busa surfaktan detergen menutupi permukaan air sehingga oksigen dari udara sulit masuk, serta dapat mengiritasi sel insang ikan.',
  },
  {
    id: 'q3',
    topic: 'Prinsip Pemisahan Campuran',
    question:
      'Pembuatan filter air menggunakan kerikil, ijuk, pasir, dan kapas memanfaatkan metode pemisahan campuran berdasarkan perbedaan ukuran partikel yang disebut...',
    options: ['Destilasi (penyulingan)', 'Kristalisasi', 'Filtrasi (penyaringan)', 'Sublimasi'],
    correctIndex: 2,
    explanation:
      'Filtrasi adalah metode pemisahan campuran heterogen antara zat padat tersuspensi dan cairan menggunakan media berpori.',
  },
  {
    id: 'q4',
    topic: 'Fungsi Arang Aktif',
    question:
      'Siswa sudah menyaring air sungai dengan kerikil dan pasir hingga air tampak bening, namun bau sabun masih tercium. Bahan murah apa yang paling tepat ditambahkan untuk menghilangkan bau?',
    options: [
      'Menambah batu kerikil lebih banyak',
      'Menambahkan lapisan arang aktif / arang tempurung kelapa',
      'Menambahkan tanah liat basah',
      'Menambah potongan plastik',
    ],
    correctIndex: 1,
    explanation:
      'Arang aktif bekerja dengan proses adsorpsi melalui mikropori karbonnya untuk mengikat molekul bau dan zat warna terlarut.',
  },
  {
    id: 'q5',
    topic: 'Urutan Lapisan Filter',
    question:
      'Manakah urutan susunan lapisan filter air dari PALING ATAS ke PALING BAWAH yang paling tepat agar aliran lancar dan tidak cepat tersumbat?',
    options: [
      'Kapas -> Pasir Halus -> Arang -> Ijuk -> Kerikil',
      'Pasir Halus -> Kerikil -> Kapas -> Arang -> Ijuk',
      'Kerikil -> Ijuk -> Pasir Halus -> Arang Aktif -> Kapas',
      'Arang Aktif -> Kapas -> Kerikil -> Pasir Halus -> Ijuk',
    ],
    correctIndex: 2,
    explanation:
      'Susunan dari berpori besar (kerikil & ijuk) ke berpori kecil (pasir, arang, kapas) mencegah penyumbatan dini dan menahan serbuk halus agar tidak bocor.',
  },
  {
    id: 'q6',
    topic: 'Analisis Kegagalan Rekayasa',
    question:
      'Kelompok Budi meletakkan lapisan kapas di bagian paling atas botol filter. Setelah dituang air sungai yang berlumpur, air berhenti mengalir dalam 10 detik. Mengapa hal ini terjadi?',
    options: [
      'Kapas bereaksi secara kimia dengan oksigen',
      'Pori kapas yang sangat rapat langsung tersumbat oleh lumpur kasar dan serpihan daun',
      'Kapas tidak mampu menyerap air sama sekali',
      'Tekanan udara mendorong air naik kembali ke atas',
    ],
    correctIndex: 1,
    explanation:
      'Kapas memiliki serat yang sangat rapat; bila diletakkan di paling atas tanpa penyaring kasar (kerikil/ijuk), lumpur langsung menutup porinya (clogging).',
  },
  {
    id: 'q7',
    topic: 'Peran Lapisan Penahan Akhir',
    question:
      'Mengapa lapisan kapas atau kain kasa bersih perlu ditempatkan di bagian paling bawah di bawah lapisan pasir dan arang?',
    options: [
      'Untuk menaikkan suhu air agar bakteri mati',
      'Untuk menahan butiran pasir halus dan serbuk arang agar tidak ikut terbawa ke wadah penampung',
      'Untuk menambah rasa manis pada air hasil penyaringan',
      'Agar ukuran pori filter menjadi semakin besar',
    ],
    correctIndex: 1,
    explanation:
      'Kapas/kasa di dasar botol menjadi penyekat akhir agar butiran pasir dan serbuk arang hitam tetap tertahan di dalam tabung filter.',
  },
  {
    id: 'q8',
    topic: 'Keamanan Air Minum',
    question:
      'Setelah disaring dengan filter buatan siswa, air sungai berubah menjadi jernih dan tidak berbau. Apakah air tersebut sudah boleh langsung diminum?',
    options: [
      'Boleh, karena jernih berarti bebas 100% dari segala zat berbahaya',
      'Belum boleh, karena mikroorganisme patogen seperti bakteri masih bisa lolos dan perlu direbus hingga mendidih',
      'Boleh, selama menggunakan botol plastik bekas baru',
      'Tidak boleh digunakan bahkan untuk menyiram tanaman',
    ],
    correctIndex: 1,
    explanation:
      'Filter bahan murah hanya menghilangkan kotoran fisik dan bau, namun belum mensterilkan bakteri mikroskopis. Air harus direbus atau didisinfeksi sebelum diminum.',
  },
];
