import {
  BabFlowchart,
  BabInfo,
  BabVideoLesson,
  IKTPTraceabilityRow,
  SubbabTP,
  UnitMaterial,
} from '../types/mpi';
import bab1Img from '../assets/images/bab1_lokomotor_lari_1796718909047.jpg';
import bab2Img from '../assets/images/bab2_nonlokomotor_ayun_1796718910681.jpg';
import bab3Img from '../assets/images/bab3_manipulatif_bola_1796718909644.jpg';
import bab4Img from '../assets/images/bab4_senam_keseimbangan_1796718909498.jpg';

export const SCHOOL_IDENTITY = {
  subject: 'Pendidikan Jasmani, Olahraga, dan Kesehatan',
  phase: 'Fase B / SD',
  grade: 'Kelas 3 (Semester Gasal)',
  schoolName: 'SD Negeri Pagebarang 01',
  teachers: 'GURU FA - GURU IY',
  academicYear: '2026/2027',
  mpiTitle: 'Ulangan Akhir Semester',
  sourceBook: 'Modul Pembelajaran Pendidikan Jasmani, Olahraga, dan Kesehatan untuk SD/MI Kelas III - Semester Gasal (Kurikulum Merdeka)',
  modelName: 'Pembelajaran Mendalam (Deep Learning) dengan Model 5E + Experiential Movement Learning',
  modelRationale:
    'Model 5E (Engage, Explore, Explain, Elaborate, Evaluate) dipadukan dengan Experiential Movement Learning dipilih karena anak kelas 3 SD (usia 8–9 tahun) belajar gerak paling efektif melalui pengamatan visual, simulasi interaktif sebelum praktik fisik, permainan berkelompok, dan refleksi sadar tubuh.',
};

export const SOURCE_AUDIT = {
  availablePages: [
    'Halaman 1 (Kata Pengantar & Daftar Isi)',
    'Halaman 2 (Sampul Bab 1: Elemen, CP, TP, Profil Pelajar Pancasila, Peta Konsep)',
    'Halaman 12–15 (Refleksi Bab 1, Asesmen Sumatif A/B/C, Tugas Proyek, Perbaikan, Pengayaan)',
    'Halaman 16 (Sampul Bab 2: Elemen, CP, TP, Profil Pelajar Pancasila, Peta Konsep)',
    'Halaman 28–31 (Refleksi Bab 2, Asesmen Sumatif A/B/C, Tugas Proyek, Perbaikan, Pengayaan)',
    'Halaman 32–35 (Mid Sumatif A/B/C)',
    'Halaman 36 (Sampul Bab 3: Elemen, CP, TP, Profil Pelajar Pancasila, Peta Konsep)',
    'Halaman 47–49 (Asesmen Sumatif Bab 3 A/B/C, Tugas Proyek, Perbaikan, Pengayaan)',
    'Halaman 50 (Sampul Bab 4: Elemen, CP, TP, Profil Pelajar Pancasila, Peta Konsep)',
    'Halaman 57–60 (Refleksi Bab 4, Asesmen Sumatif A/B/C, Tugas Proyek, Perbaikan, Pengayaan)',
    'Halaman 61–63 (Final Sumatif A/B/C)',
  ],
  missingPages: [
    'Halaman 3–11 (Uraian materi inti Bab 1 Subbab A & B)',
    'Halaman 17–27 (Uraian materi inti Bab 2 Subbab A, B, & C)',
    'Halaman 37–46 (Uraian materi inti Bab 3 Subbab A & B)',
    'Halaman 51–56 (Uraian materi inti Bab 4 Subbab A & B, serta bagian awal C nomor 1–2 di hal 56)',
    'Halaman 64 (Daftar Pustaka)',
  ],
  assumptionNote:
    'Rumusan TP dan IKTP pada prompt awal berstatus belum diisi, serta halaman uraian materi inti belum terlampir. Seluruh rumusan TP/IKTP dan pengayaan langkah gerak disusun secara transparan dari bukti CP, Daftar Isi, soal Asesmen Sumatif, Refleksi, Perbaikan, Pengayaan, Mid Sumatif, dan Final Sumatif pada modul terlampir.',
};

const FASE_B_ELEMENTS = [
  {
    element: 'Elemen Keterampilan Gerak',
    description:
      'Pada akhir fase B, peserta didik menunjukkan kemampuan dalam mempraktikkan variasi dan kombinasi aktivitas pola gerak dasar dan keterampilan gerak secara mandiri (tanpa meniru contoh) berupa permainan dan olahraga, aktivitas senam, aktivitas gerak berirama, dan aktivitas permainan dan olahraga air (kondisional).',
  },
  {
    element: 'Elemen Pengetahuan Gerak',
    description:
      'Pada akhir fase B, peserta didik menerapkan prosedur variasi dan kombinasi pola gerak dasar dan keterampilan gerak berupa permainan dan olahraga, aktivitas senam, aktivitas gerak berirama, dan aktivitas permainan dan olahraga air (kondisional).',
  },
  {
    element: 'Elemen Pemanfaatan Gerak',
    description:
      'Pada akhir fase B, peserta didik dapat menerapkan prosedur dan mempraktikkan latihan pengembangan kebugaran jasmani sesuai ukuran dan intensitas aktivitas jasmani (ringan hingga sedang), menunjukkan kemampuan dalam menerapkan pola perilaku hidup sehat berupa perlunya aktivitas jasmani, istirahat, pengisian waktu luang, serta memilih makanan bergizi dan seimbang.',
  },
  {
    element: 'Elemen Pengembangan Karakter dan Internalisasi Nilai-Nilai Gerak',
    description:
      'Pada akhir fase B, peserta didik dapat menunjukkan perilaku bertanggung jawab untuk belajar mengarahkan diri dalam proses pembelajaran, menerima dan mengimplementasikan arahan dan umpan balik yang diberikan guru, serta mendukung adanya keceriaan di dalam aktivitas jasmani.',
  },
];

const PROFIL_PANCASILA = [
  'Beriman, bertakwa kepada Tuhan Yang Maha Esa, dan berakhlak mulia',
  'Gotong royong',
  'Berkebinekaan global',
  'Mandiri',
  'Bernalar kritis',
  'Kreatif',
];

export const BABS: BabInfo[] = [
  {
    id: 'bab1',
    number: 1,
    title: 'Aktivitas Pola Gerak Dasar Lokomotor',
    cpStatement:
      'Setelah mempelajari materi berikut diharapkan peserta didik mampu: 1. Memahami berbagai aktivitas gerak dasar lokomotor. 2. Menjelaskan cara melakukan berbagai aktivitas gerak dasar lokomotor. 3. Mempraktikkan berbagai aktivitas gerak dasar lokomotor.',
    cpElements: FASE_B_ELEMENTS,
    profilPelajarPancasila: PROFIL_PANCASILA,
    imageUrl: bab1Img,
    accentColor: 'sky',
    sourcePages: 'Hal. 1–2, 12–15, 32–33, 61–62',
    missingPages: 'Hal. 3–11 (uraian materi inti belum terlampir)',
  },
  {
    id: 'bab2',
    number: 2,
    title: 'Aktivitas Pola Gerak Dasar Nonlokomotor',
    cpStatement:
      'Setelah mempelajari materi berikut diharapkan peserta didik mampu: 1. Memahami berbagai aktivitas gerak dasar nonlokomotor. 2. Menjelaskan cara melakukan berbagai gerak dasar nonlokomotor. 3. Mempraktikkan berbagai aktivitas gerak dasar nonlokomotor.',
    cpElements: FASE_B_ELEMENTS,
    profilPelajarPancasila: PROFIL_PANCASILA,
    imageUrl: bab2Img,
    accentColor: 'emerald',
    sourcePages: 'Hal. 1, 16, 28–35, 61–63',
    missingPages: 'Hal. 17–27 (uraian materi inti belum terlampir)',
  },
  {
    id: 'bab3',
    number: 3,
    title: 'Aktivitas Pola Gerak Dasar Manipulatif',
    cpStatement:
      'Setelah mempelajari materi berikut diharapkan peserta didik mampu: 1. Memahami berbagai aktivitas gerak dasar manipulatif. 2. Menjelaskan cara melakukan aktivitas gerak dasar manipulatif. 3. Mempraktikkan berbagai aktivitas gerak dasar manipulatif.',
    cpElements: FASE_B_ELEMENTS,
    profilPelajarPancasila: PROFIL_PANCASILA,
    imageUrl: bab3Img,
    accentColor: 'amber',
    sourcePages: 'Hal. 1, 36, 47–49, 61–63',
    missingPages: 'Hal. 37–46 (uraian materi inti belum terlampir)',
  },
  {
    id: 'bab4',
    number: 4,
    title: 'Aktivitas Gerak Dominan Senam',
    cpStatement:
      'Setelah mempelajari materi berikut diharapkan peserta didik mampu: 1. Memahami berbagai aktivitas gerak dasar senam lantai. 2. Menjelaskan cara melakukan berbagai gerak dominan senam. 3. Mempraktikkan berbagai aktivitas gerak dasar senam lantai.',
    cpElements: FASE_B_ELEMENTS,
    profilPelajarPancasila: PROFIL_PANCASILA,
    imageUrl: bab4Img,
    accentColor: 'indigo',
    sourcePages: 'Hal. 1, 50, 57–63',
    missingPages: 'Hal. 51–56 (uraian materi inti belum terlampir)',
  },
];

export const SUBBABS: SubbabTP[] = [
  {
    id: 'tp-1-1',
    babId: 'bab1',
    code: 'Subbab 1.1',
    title: 'Variasi Pola Gerak Dasar Berjalan dan Berlari.',
    recommendedTpStatement:
      '[Asumsi TP berbasis CP Bab 1 & Modul Hal. 12–14] Peserta didik mampu memahami, menjelaskan prosedur, dan mempraktikkan variasi pola gerak dasar berjalan dan berlari (jalan ke depan, belakang, berkelok, dengan ujung kaki, lari mengangkat paha, lari tumit menyentuh pantat, serta lomba masuk simpai).',
    iktpCode: 'IKTP 1.1.1',
    iktpStatement:
      '[Asumsi IKTP] Peserta didik mampu membedakan gerak berjalan dan berlari, menyebutkan sikap tubuh (pandangan, ayunan tangan, langkah kaki), peralatan/lintasan (simpai, kotak, balok), serta mempraktikkannya dengan benar.',
    isTpAssumed: true,
  },
  {
    id: 'tp-1-2',
    babId: 'bab1',
    code: 'Subbab 1.2',
    title: 'Variasi Pola Gerak Dasar Berjalan, Berlari, dan Melompat dalam Bentuk Permainan Sederhana.',
    recommendedTpStatement:
      '[Asumsi TP berbasis CP Bab 1 & Modul Hal. 12–15] Peserta didik mampu memahami, menjelaskan aturan, dan mempraktikkan kombinasi berjalan, berlari, dan melompat dalam permainan sederhana secara sportif dan kompak.',
    iktpCode: 'IKTP 1.2.1',
    iktpStatement:
      '[Asumsi IKTP] Peserta didik mampu menjelaskan aturan permainan sederhana (melompati garis rintangan, melompati gawang kecil/garang, permainan bola warna, lompat katak/tali), manfaat kelincahan, serta menunjukkan sikap kerja sama beregu.',
    isTpAssumed: true,
  },
  {
    id: 'tp-2-1',
    babId: 'bab2',
    code: 'Subbab 2.1',
    title: 'Variasi Pola Gerak Dasar Memutar dan Mengayun.',
    recommendedTpStatement:
      '[Asumsi TP berbasis CP Bab 2 & Modul Hal. 28–31] Peserta didik mampu memahami, menjelaskan prosedur, dan mempraktikkan variasi gerak memutar dan mengayun lengan (di depan dada/samping badan menggunakan gelang raja, serta mengayun satu atau dua lengan) tanpa berpindah tempat.',
    iktpCode: 'IKTP 2.1.1',
    iktpStatement:
      '[Asumsi IKTP] Peserta didik mampu menjelaskan sikap awal, arah putaran/ayunan, hitungan latihan (2 × 8), penggunaan alat gelang raja, serta manfaatnya bagi kekuatan dan kelenturan otot tangan/bahu.',
    isTpAssumed: true,
  },
  {
    id: 'tp-2-2',
    babId: 'bab2',
    code: 'Subbab 2.2',
    title: 'Variasi Pola Gerak Dasar Menekuk.',
    recommendedTpStatement:
      '[Asumsi TP berbasis CP Bab 2 & Modul Hal. 28–35] Peserta didik mampu memahami, menjelaskan prosedur, dan mempraktikkan variasi gerak menekuk (menekuk tangan di depan dada, menekuk lutut di depan badan, membungkuk sambil duduk mencium lutut, duduk sila, serta meliukkan badan).',
    iktpCode: 'IKTP 2.2.1',
    iktpStatement:
      '[Asumsi IKTP] Peserta didik mampu membedakan gerak menekuk tangan, menekuk lutut, membungkuk, dan meliukkan badan (sendi pinggang), serta menjelaskan bagian otot yang dilatih kelenturannya.',
    isTpAssumed: true,
  },
  {
    id: 'tp-2-3',
    babId: 'bab2',
    code: 'Subbab 2.3',
    title: 'Variasi Pola Gerak Dasar Memutar, Mengayun, dan Menekuk dalam Permainan Sederhana.',
    recommendedTpStatement:
      '[Asumsi TP berbasis CP Bab 2 & Modul Hal. 28–31] Peserta didik mampu menggabungkan variasi gerak nonlokomotor memutar, mengayun, dan menekuk dalam permainan sederhana berpasangan maupun berkelompok dengan sportif.',
    iktpCode: 'IKTP 2.3.1',
    iktpStatement:
      '[Asumsi IKTP] Peserta didik mampu mengidentifikasi gerak nonlokomotor dalam permainan menirukan gajah/katak, saling mendorong/tarik-menarik untuk melatih otot bahu, serta permainan engklek secara kompak.',
    isTpAssumed: true,
  },
  {
    id: 'tp-3-1',
    babId: 'bab3',
    code: 'Subbab 3.1',
    title: 'Variasi Pola Gerak Dasar Melempar dan Menangkap Bola.',
    recommendedTpStatement:
      '[Asumsi TP berbasis CP Bab 3 & Modul Hal. 47–49] Peserta didik mampu memahami, menjelaskan teknik, dan mempraktikkan variasi melempar dan menangkap bola (satu tangan, dua tangan, melambung, mendatar, menyusur tanah) dalam formasi berpasangan, segitiga, atau segi empat.',
    iktpCode: 'IKTP 3.1.1',
    iktpStatement:
      '[Asumsi IKTP] Peserta didik mampu membedakan tiga arah lemparan/tangkapan bola, menjelaskan posisi badan/tangan/pandangan saat menangkap bola, serta mengaitkannya dengan permainan bola kecil seperti kasti.',
    isTpAssumed: true,
  },
  {
    id: 'tp-3-2',
    babId: 'bab3',
    code: 'Subbab 3.2',
    title: 'Variasi Pola Gerak Dasar Menendang dan Menahan Bola.',
    recommendedTpStatement:
      '[Asumsi TP berbasis CP Bab 3 & Modul Hal. 47–49] Peserta didik mampu memahami, menjelaskan teknik, dan mempraktikkan variasi menendang, menahan/menghentikan, serta menggiring/memantulkan bola secara individu maupun beregu.',
    iktpCode: 'IKTP 3.2.1',
    iktpStatement:
      '[Asumsi IKTP] Peserta didik mampu menyebutkan bagian kaki untuk menendang (dalam, luar, punggung kaki) dan menahan bola (telapak kaki, kaki bagian dalam), serta teknik menggiring/memantulkan bola pada sepak bola dan basket.',
    isTpAssumed: true,
  },
  {
    id: 'tp-4-1',
    babId: 'bab4',
    code: 'Subbab 4.1',
    title: 'Pola Gerak Keseimbangan.',
    recommendedTpStatement:
      '[Asumsi TP berbasis CP Bab 4 & Modul Hal. 57–60] Peserta didik mampu memahami, menjelaskan sikap tubuh, dan mempraktikkan pola gerak keseimbangan statis maupun dinamis (berdiri satu kaki, sikap pesawat terbang, sikap lilin, duduk simpuh, serta berjalan di atas balok kayu/titian).',
    iktpCode: 'IKTP 4.1.1',
    iktpStatement:
      '[Asumsi IKTP] Peserta didik mampu mengenali berbagai sikap keseimbangan senam lantai, menjelaskan posisi tangan dan pandangan agar tubuh seimbang, serta menyebutkan alat yang digunakan (balok kayu/matras).',
    isTpAssumed: true,
  },
  {
    id: 'tp-4-2',
    babId: 'bab4',
    code: 'Subbab 4.2',
    title: 'Pola Gerak Lompat Kangkang.',
    recommendedTpStatement:
      '[Asumsi TP berbasis CP Bab 4 & Modul Hal. 57–60] Peserta didik mampu memahami, menjelaskan tahapan awalan-tolakan-melayang-mendarat, dan mempraktikkan pola gerak lompat kangkang serta senam ketangkasan dengan atau tanpa alat secara aman.',
    iktpCode: 'IKTP 4.2.1',
    iktpStatement:
      '[Asumsi IKTP] Peserta didik mampu menjelaskan alat lompat kangkang (peti lompat/bangku rendah dan matras), fungsi mendarat dengan kedua kaki dan lutut mengeper, serta membedakan senam ketangkasan dengan alat dan tanpa alat.',
    isTpAssumed: true,
  },
];

export const TRACEABILITY_MATRIX: IKTPTraceabilityRow[] = [
  {
    iktpCode: 'IKTP 1.1.1',
    babTitle: 'Bab 1: Aktivitas Pola Gerak Dasar Lokomotor',
    tpTitle: 'Subbab 1.1: Variasi Pola Gerak Dasar Berjalan dan Berlari',
    iktpStatement: 'Membedakan gerak berjalan dan berlari, menjelaskan sikap tubuh dan peralatan lintasan, serta mempraktikkannya.',
    prerequisite: 'Mengenal arah depan, belakang, kanan, kiri dan kesiapan gerak dasar.',
    coreMaterial: 'Pengertian lokomotor (berpindah tempat), variasi jalan (ke depan, berkelok melewati balok, ujung kaki/berjinjit, menyusuri kotak), variasi lari (angkat paha, tumit menyentuh pantat, jarak pendek aba-aba bersedia-siap-ya, lomba masuk simpai 15 m).',
    contextExample: 'Lomba berjalan dan berlari berkelompok 5 anak memasukkan kaki lebih dulu ke simpai berjarak 15 meter.',
    memahamiActivity: 'Membaca konsep lokomotor & membandingkan gerak jalan vs lari di modul + Lab Simulasi Lintasan.',
    mengaplikasiActivity: 'Mencoba simulasi kecepatan langkah & jarak 10–15 m, serta praktik jalan berkelok dengan teman.',
    merefleksiActivity: 'Mengisi ceklis refleksi pemahaman variasi berjalan, berlari, dan alat yang digunakan.',
    assessmentForm: 'PG Tunggal, PG Kompleks, Benar/Salah, Menjodohkan, Isian Singkat',
    questionIds: ['Q01', 'Q02', 'Q19', 'Q28', 'Q37', 'Q46'],
    successCriteria: 'Skor IKTP >= 75% (minimal menjawab tepat konsep berpindah tempat, sikap pandangan/ayunan tangan, dan alat simpai).',
    remedialPlan: 'Ulangi Lab Virtual Bab 1 dengan kecepatan lambat dan amati perbedaan posisi kaki saat berjalan dan berlari.',
    enrichmentPlan: 'Rancang lintasan variasi jalan-lari berbelok sepanjang 15 meter bersama kelompok dan catat waktu tempuhnya.',
  },
  {
    iktpCode: 'IKTP 1.2.1',
    babTitle: 'Bab 1: Aktivitas Pola Gerak Dasar Lokomotor',
    tpTitle: 'Subbab 1.2: Variasi Pola Gerak Dasar Berjalan, Berlari, dan Melompat dalam Bentuk Permainan Sederhana',
    iktpStatement: 'Menjelaskan prosedur kombinasi jalan, lari, dan lompat dalam permainan sederhana serta sikap kerja sama beregu.',
    prerequisite: 'Menguasai gerak dasar berjalan dan berlari seimbang.',
    coreMaterial: 'Kombinasi jalan-lari-lompat, melompati garis rintangan (gugur jika menginjak garis), melompati gawang kecil/garang secara beregu, permainan bola warna, lompat katak/kodok, lompat tali, dan manfaat kelincahan.',
    contextExample: 'Permainan beregu melompati gawang kecil di lapangan sekolah dan permainan tim "bola warna".',
    memahamiActivity: 'Mengamati gambar permainan bola warna & rintangan gawang serta miskonsepsi melompat vs meloncat.',
    mengaplikasiActivity: 'Memainkan Game Tangkap & Lompat Rintangan + menghitung jumlah kelompok dan gawang (numerasi).',
    merefleksiActivity: 'Merefleksikan kekompakan regu dan keselamatan saat melompati rintangan.',
    assessmentForm: 'PG Tunggal, PG Kompleks, Benar/Salah, Menjodohkan, Isian Singkat',
    questionIds: ['Q03', 'Q04', 'Q20', 'Q29', 'Q38', 'Q47'],
    successCriteria: 'Skor IKTP >= 75% (mampu mengidentifikasi aturan gugur, manfaat kelincahan, dan sikap kerja sama tim).',
    remedialPlan: 'Pelajari Flowchart Bab 1 langkah demi langkah dan ulangi kuis latihan khusus IKTP 1.2.1.',
    enrichmentPlan: 'Lakukan peragaan kombinasi jalan, lari, dan lompat lalu tuliskan manfaat serta kendala yang dialami.',
  },
  {
    iktpCode: 'IKTP 2.1.1',
    babTitle: 'Bab 2: Aktivitas Pola Gerak Dasar Nonlokomotor',
    tpTitle: 'Subbab 2.1: Variasi Pola Gerak Dasar Memutar dan Mengayun',
    iktpStatement: 'Menjelaskan pengertian nonlokomotor serta teknik memutar dan mengayun lengan dengan hitungan dan gelang raja.',
    prerequisite: 'Mengenal posisi berdiri tegak dan keseimbangan dasar di tempat.',
    coreMaterial: 'Pengertian nonlokomotor (tanpa berpindah tempat), memutar lengan di depan dada & samping badan dengan gelang raja (2 buah), mengayun satu/dua lengan ke depan-belakang dan atas-bawah dengan hitungan 2 × 8.',
    contextExample: 'Berdiri tegak di halaman sekolah sambil memutar kedua lengan memegang gelang raja dengan hitungan 2 × 8.',
    memahamiActivity: 'Mempelajari perbedaan lokomotor vs nonlokomotor & mengamati simulasi sudut ayun/putar lengan.',
    mengaplikasiActivity: 'Mengatur sudut putaran 360° dan hitungan 2 × 8 pada Lab Virtual Bab 2 serta mengikuti Video Belajar.',
    merefleksiActivity: 'Menilai diri apakah sudah memahami variasi memutar dan mengayun serta manfaatnya bagi otot bahu/tangan.',
    assessmentForm: 'PG Tunggal, PG Kompleks, Benar/Salah, Menjodohkan, Isian Singkat',
    questionIds: ['Q05', 'Q06', 'Q21', 'Q30', 'Q39', 'Q48'],
    successCriteria: 'Skor IKTP >= 75% (tepat menyebutkan sifat nonlokomotor, hitungan 2 × 8, dan fungsi gelang raja).',
    remedialPlan: 'Gunakan Simulasi Putar & Ayun Bab 2 untuk membedakan gerakan di tempat dan gerakan berpindah.',
    enrichmentPlan: 'Praktikkan rangkaian ayunan 1 lengan dan 2 lengan dengan irama hitungan 2 × 8 bersama teman.',
  },
  {
    iktpCode: 'IKTP 2.2.1',
    babTitle: 'Bab 2: Aktivitas Pola Gerak Dasar Nonlokomotor',
    tpTitle: 'Subbab 2.2: Variasi Pola Gerak Dasar Menekuk',
    iktpStatement: 'Menjelaskan cara menekuk tangan, menekuk lutut, membungkuk sambil duduk, duduk sila, dan meliukkan badan.',
    prerequisite: 'Menguasai gerak memutar dan mengayun ringan untuk pemanasan sendi.',
    coreMaterial: 'Menekuk tangan di depan dada hingga otot pundak tertarik, menekuk lutut di depan badan (sikap berdiri tegak, tangan rapat di samping), membungkuk sambil duduk mencium lutut berpasangan, serta meliukkan badan memutar sendi pinggang.',
    contextExample: 'Latihan berpasangan: satu anak membungkuk mencium lutut sambil duduk, teman lainnya menghitung.',
    memahamiActivity: 'Mengidentifikasi bagian sendi/otot yang dilatih (pundak, tangan, pinggang) lewat ilustrasi & flowchart.',
    mengaplikasiActivity: 'Eksplorasi kelenturan sendi pada Lab Virtual dan menyusun urutan langkah membungkuk yang aman.',
    merefleksiActivity: 'Mengecek bagian tubuh mana yang terasa tertarik saat menekuk dan meliuk.',
    assessmentForm: 'PG Tunggal, PG Kompleks, Benar/Salah, Menjodohkan, Isian Singkat',
    questionIds: ['Q07', 'Q08', 'Q22', 'Q31', 'Q40', 'Q49'],
    successCriteria: 'Skor IKTP >= 75% (mampu mengaitkan gerak menekuk/meliuk dengan sendi pinggang/tangan dan sikap awal).',
    remedialPlan: 'Baca kembali bagian miskonsepsi pada Subbab 2.2 dan praktikkan peregangan ringan sesuai panduan.',
    enrichmentPlan: 'Kombinasikan gerakan menekuk lutut dan memutar badan seperti Proyek Profil Pelajar Pancasila hal. 30.',
  },
  {
    iktpCode: 'IKTP 2.3.1',
    babTitle: 'Bab 2: Aktivitas Pola Gerak Dasar Nonlokomotor',
    tpTitle: 'Subbab 2.3: Variasi Pola Gerak Dasar Memutar, Mengayun, dan Menekuk dalam Permainan Sederhana',
    iktpStatement: 'Mengidentifikasi dan mempraktikkan kombinasi gerak nonlokomotor dalam permainan menirukan hewan, saling mendorong, dan engklek.',
    prerequisite: 'Menguasai dasar memutar, mengayun, dan menekuk.',
    coreMaterial: 'Permainan menirukan gajah (merangkak/membungkuk), menirukan katak (tangan di atas kepala/jongkok), gerakan saling mendorong & tarik-menarik tangan (melatih otot bahu, pandangan ke depan), dan permainan tradisional engklek.',
    contextExample: 'Bermain saling mendorong berpasangan dengan pandangan ke depan dan bermain engklek secara sportif.',
    memahamiActivity: 'Mengamati gambar permainan saling mendorong, meniru gajah/katak, dan engklek dari modul hal. 28–31.',
    mengaplikasiActivity: 'Bermain Game Pilah Gerak & diskusi 4C cara menjaga sportivitas saat bermain tarik-menarik/engklek.',
    merefleksiActivity: 'Mengisi refleksi kemampuan mempraktikkan permainan nonlokomotor bersama teman.',
    assessmentForm: 'PG Tunggal, PG Kompleks, Benar/Salah, Menjodohkan, Isian Singkat',
    questionIds: ['Q09', 'Q10', 'Q23', 'Q32', 'Q41', 'Q50'],
    successCriteria: 'Skor IKTP >= 75% (tepat menentukan otot yang dilatih, arah pandangan, dan jenis permainan nonlokomotor).',
    remedialPlan: 'Ulangi video pembelajaran Bab 2 untuk mengenali perbedaan gerakan mendorong, tarik-menarik, dan engklek.',
    enrichmentPlan: 'Ajak teman bermain engklek di halaman sekolah dengan aturan bergiliran yang adil dan sportif.',
  },
  {
    iktpCode: 'IKTP 3.1.1',
    babTitle: 'Bab 3: Aktivitas Pola Gerak Dasar Manipulatif',
    tpTitle: 'Subbab 3.1: Variasi Pola Gerak Dasar Melempar dan Menangkap Bola',
    iktpStatement: 'Membedakan arah lemparan/tangkapan bola serta menjelaskan sikap tubuh, pandangan, dan formasi latihan.',
    prerequisite: 'Koordinasi mata-tangan dan gerak mengayun lengan (Bab 2).',
    coreMaterial: 'Pengertian manipulatif (memainkan benda/alat), melempar satu/dua tangan, 3 arah datang bola (melambung, mendatar, menyusur tanah), menangkap bola dengan dua tangan (melemaskan jari/tangan, tidak menutup tangan), formasi segitiga & segi empat.',
    contextExample: 'Berdiri berpasangan atau formasi segitiga melempar dan menangkap bola kasti dengan jarak terukur.',
    memahamiActivity: 'Melihat simulasi lintasan parabola bola (melambung, mendatar, menyusur tanah) di Lab Virtual Bab 3.',
    mengaplikasiActivity: 'Menguji sudut lemparan & posisi tangkap pada Lab Virtual serta mengurutkan 5 langkah menangkap bola menyusur tanah.',
    merefleksiActivity: 'Mengevaluasi ketepatan pandangan mata dan kelenturan tangan saat menangkap bola.',
    assessmentForm: 'PG Tunggal, PG Kompleks, Benar/Salah, Menjodohkan, Isian Singkat',
    questionIds: ['Q11', 'Q12', 'Q24', 'Q33', 'Q42', 'Q51'],
    successCriteria: 'Skor IKTP >= 75% (mampu membedakan 3 arah bola dan menyebutkan kesalahan yang harus dihindari saat menangkap).',
    remedialPlan: 'Pelajari Flowchart Menangkap Bola Menyusur Tanah dan ulangi simulasi sudut lemparan.',
    enrichmentPlan: 'Praktikkan melempar dan menangkap bola dalam formasi segi empat bersama 3 teman.',
  },
  {
    iktpCode: 'IKTP 3.2.1',
    babTitle: 'Bab 3: Aktivitas Pola Gerak Dasar Manipulatif',
    tpTitle: 'Subbab 3.2: Variasi Pola Gerak Dasar Menendang dan Menahan Bola',
    iktpStatement: 'Menyebutkan bagian kaki untuk menendang dan menahan bola serta teknik menggiring/memantulkan bola.',
    prerequisite: 'Keseimbangan satu kaki saat mengayunkan kaki penendang.',
    coreMaterial: 'Menendang bola dengan kaki bagian dalam, luar, dan punggung kaki; menahan/menghentikan bola dengan telapak kaki atau kaki bagian dalam; menggiring/mendribble bola (basket: memantulkan bola ke bawah; sepak bola: menggiring bola plastik); pendinginan di akhir latihan.',
    contextExample: 'Latihan beregu 2 tim @5 anak menendang dan menahan bola plastik di lapangan sekolah.',
    memahamiActivity: 'Membandingkan fungsi kaki bagian dalam, luar, punggung kaki, dan telapak kaki pada modul hal. 47–48.',
    mengaplikasiActivity: 'Mencoba simulasi tendangan & pantulan bola serta mengidentifikasi olahraga yang memakai bola kecil vs bola besar.',
    merefleksiActivity: 'Merefleksikan pentingnya pemanasan di awal dan pendinginan di akhir latihan bola.',
    assessmentForm: 'PG Tunggal, PG Kompleks, Benar/Salah, Menjodohkan, Isian Singkat',
    questionIds: ['Q13', 'Q14', 'Q25', 'Q34', 'Q43', 'Q52'],
    successCriteria: 'Skor IKTP >= 75% (mampu membedakan teknik menendang, menahan, mendribble, serta jenis bola).',
    remedialPlan: 'Review tabel perbandingan teknik kaki dan ulangi kuis adaptif IKTP 3.2.1.',
    enrichmentPlan: 'Lakukan permainan beregu 5 vs 5 menggunakan bola plastik dengan aturan kerja sama mengoper bola.',
  },
  {
    iktpCode: 'IKTP 4.1.1',
    babTitle: 'Bab 4: Aktivitas Gerak Dominan Senam',
    tpTitle: 'Subbab 4.1: Pola Gerak Keseimbangan',
    iktpStatement: 'Mengenali dan menjelaskan berbagai pola gerak keseimbangan statis dan dinamis serta alat pendukungnya.',
    prerequisite: 'Kekuatan otot tungkai dan kesadaran posisi tubuh.',
    coreMaterial: 'Pengertian keseimbangan, berdiri satu kaki (menekuk ke belakang dengan menahan kaki/keseimbangan), sikap pesawat terbang (bungkukkan badan hingga kaki dan tangan lurus sejajar), sikap lilin (tangan di pinggang), berjalan di atas balok kayu/titian (rentangkan tangan lurus ke samping).',
    contextExample: 'Menjaga sikap pesawat terbang selama beberapa detik dan berjalan seimbang di atas balok kayu.',
    memahamiActivity: 'Mengamati pusat keseimbangan pada Lab Virtual Bab 4 dan gambar sikap lilin/pesawat terbang hal. 57–60.',
    mengaplikasiActivity: 'Mengatur posisi lengan dan sudut badan pada Lab Keseimbangan agar indikator seimbang tercapai.',
    merefleksiActivity: 'Mengisi ceklis refleksi penguasaan pola gerak keseimbangan dan kesulitan saat meniti balok.',
    assessmentForm: 'PG Tunggal, PG Kompleks, Benar/Salah, Menjodohkan, Isian Singkat',
    questionIds: ['Q15', 'Q16', 'Q26', 'Q35', 'Q44', 'Q53'],
    successCriteria: 'Skor IKTP >= 75% (tepat mengenali sikap pesawat terbang, sikap lilin, posisi tangan di balok kayu, dan manfaatnya).',
    remedialPlan: 'Gunakan Simulasi Keseimbangan Bab 4 untuk melihat pengaruh rentangan tangan terhadap kestabilan.',
    enrichmentPlan: 'Cobalah berjalan di garis lurus halaman sekolah dengan merentangkan tangan lalu evaluasi kesulitannya.',
  },
  {
    iktpCode: 'IKTP 4.2.1',
    babTitle: 'Bab 4: Aktivitas Gerak Dominan Senam',
    tpTitle: 'Subbab 4.2: Pola Gerak Lompat Kangkang',
    iktpStatement: 'Menjelaskan prosedur lompat kangkang di atas peti/bangku rendah, teknik mendarat aman, serta senam ketangkasan dengan/tanpa alat.',
    prerequisite: 'Tolakan kaki yang kuat (Bab 1) dan keseimbangan tubuh saat mendarat (Subbab 4.1).',
    coreMaterial: 'Lompat kangkang di atas kotak/bangku rendah atau peti lompat, tolakan kaki sekuat mungkin, mendarat dengan kedua kaki secara bersamaan dan lutut mengeper (mencegah cedera), senam ketangkasan dengan alat (peti lompat, tali, egrang, matras guling depan/belakang) dan tanpa alat (melompat memutar, lompat lubang ban, lompat satu kaki).',
    contextExample: 'Melompati peti lompat/bangku rendah berkelompok 3 siswa secara bergantian dengan matras pengaman.',
    memahamiActivity: 'Mempelajari Flowchart 4 tahap lompat kangkang dan pentingnya matras serta lutut mengeper.',
    mengaplikasiActivity: 'Mengatur kecepatan awalan dan kekuatan tolakan pada Lab Lompat Kangkang agar mendarat aman di matras.',
    merefleksiActivity: 'Mengisi ceklis refleksi alat keselamatan senam lantai dan keberanian melakukan lompat kangkang.',
    assessmentForm: 'PG Tunggal, PG Kompleks, Benar/Salah, Menjodohkan, Isian Singkat',
    questionIds: ['Q17', 'Q18', 'Q27', 'Q36', 'Q45', 'Q54'],
    successCriteria: 'Skor IKTP >= 75% (mampu menjelaskan alat peti lompat & matras, teknik lutut mengeper, serta contoh dengan/tanpa alat).',
    remedialPlan: 'Tinjau ulang Flowchart Lompat Kangkang dan perhatikan tahap pendaratan pada animasi Lab Virtual.',
    enrichmentPlan: 'Bandingkan senam ketangkasan menggunakan alat dan tanpa alat dalam tabel ringkas di buku tugasmu.',
  },
];

export const UNIT_MATERIALS: UnitMaterial[] = [
  {
    iktpCode: 'IKTP 1.1.1',
    babId: 'bab1',
    title: 'Variasi Pola Gerak Dasar Berjalan dan Berlari',
    apersepsi:
      'Setiap pagi saat berangkat ke sekolah atau bermain kejar-kejaran di halaman SD Negeri Pagebarang 01, kamu pasti melangkahkan kaki. Kadang pelan, kadang cepat!',
    pemantikQuestion:
      'Apa bedanya gerakan kaki dan tubuhmu saat berjalan santai menuju kelas dengan saat berlari mengejar teman?',
    learningGoal:
      'Kamu dapat memahami konsep gerak lokomotor, menjelaskan cara melakukan variasi berjalan dan berlari dengan aman, serta mempraktikkannya dengan posisi tubuh yang benar.',
    prerequisite: 'Mengenal arah depan, belakang, samping kanan-kiri, serta siap bergerak di tempat aman.',
    sourceFacts: [
      'Gerak berpindah tempat disebut gerak lokomotor (Modul Mid Sumatif Hal. 32 No. 5).',
      'Berjalan adalah gerakan melangkahkan kaki secara bergantian (Modul Hal. 13 No. 11 & Hal. 61 No. 4).',
      'Saat berjalan, tangan harus diayunkan secara bergantian/seirama dengan langkah kaki; saat berlari ke depan, pandangan mata lurus ke depan (Modul Hal. 13 No. 12 & 14).',
      'Variasi berjalan di modul: jalan ke depan, jalan ke belakang, jalan di tempat, jalan maju-mundur, jalan berkelok-kelok melewati balok, jalan dengan ujung kaki (berjinjit) sambil mengangkat lutut dengan 3 garis, serta jalan menyusuri kotak kardus (Hal. 13, 33, 61).',
      'Variasi berlari di modul: lari mengangkat paha, lari tumit menyentuh pantat, lari jarak pendek dengan aba-aba "bersedia – siap – ya!", serta lomba berjalan dan berlari masuk lingkaran rotan/simpai berjarak 15 meter dengan 5 anggota kelompok dan kaki masuk lebih dulu (Hal. 12–14, 32–33, 62).',
      'Jalan dan lari merupakan gerak dasar cabang olahraga atletik (Modul Hal. 32 No. 4).',
    ],
    pedagogicalEnrichment: [
      '[Pengayaan & Asumsi — Hal. 3–6 belum terlampir] Perbedaan utama jalan dan lari terletak pada fase melayang: saat berjalan selalu ada satu kaki yang menempel di tanah, sedangkan saat berlari ada saat kedua kaki sesaat melayang di udara.',
      '[Pengayaan] Posisi tubuh tegak rileks, siku ditekuk sekitar 90 derajat saat berlari agar ayunan lengan membantu dorongan ke depan.',
    ],
    missingPageNotice:
      'Catatan transparansi: Uraian lengkap buku halaman 3–6 (Subbab 1.1) belum terlampir dalam berkas. Poin inti di atas diambil langsung dari Daftar Isi, Sampul Bab 1, Asesmen Sumatif Hal. 12–14, Mid Sumatif Hal. 32–33, dan Final Sumatif Hal. 61–62.',
    concreteExamples: [
      {
        title: 'Lomba Lari Membawa Simpai ke Patok',
        detail:
          'Satu kelompok berisi 5 siswa berdiri di belakang garis start. Saat aba-aba dimulai, siswa berlari sejauh 15 meter menuju patok dan memasukkan simpai dimulai dari bagian kaki terlebih dahulu.',
        numeracyOrLiteracyNote: 'Numerasi: Menghitung jarak 15 meter dan membagi 5 orang per kelompok secara adil.',
      },
      {
        title: 'Jalan Jinjit Melewati 3 Garis & Jalan Berkelok',
        detail:
          'Berjalan dengan ujung/jari-jari kaki sambil mengangkat lutut melewati 3 garis berjarak sama, atau berjalan berkelok-kelok di samping balok-balok untuk melatih kekuatan otot kaki.',
        numeracyOrLiteracyNote: 'Literasi Gerak: Memahami arti kata "berkelok-kelok" (zig-zag) dan "berjinjit" (ujung jari kaki).',
      },
    ],
    misconceptions: [
      {
        myth: 'Berjalan di tempat sama saja dengan berlari karena kakinya bergerak.',
        correction:
          'Gerak lokomotor menuntut adanya perpindahan tempat. Jalan ke depan dan lari berpindah posisi, sedangkan diam atau gerakan tanpa berpindah tempat bukan lokomotor.',
      },
      {
        myth: 'Saat memasukkan simpai dalam lomba, kepala dimasukkan lebih dulu.',
        correction:
          'Berdasarkan Modul Hal. 12 No. 8, bagian tubuh yang pertama kali dimasukkan ke dalam simpai adalah kaki agar lebih aman dan cepat.',
      },
    ],
    interactive4CTask: {
      title: 'Tantangan Lintasan 10 Meter (4C & Numerasi)',
      instructions: [
        'Buatlah kelompok berisi 3–4 teman (Sesuai Tugas Proyek Hal. 14).',
        'Ukur lintasan garis start sampai finis berjarak 10 meter dengan tali atau kapur.',
        'Diskusikan strategi agar seluruh anggota kelompok dapat berjalan lurus dengan ayunan tangan benar tanpa menyentuh rintangan.',
      ],
      skillFocus: 'Collaboration & Critical Thinking: Mengatur strategi kelompok dan mengukur jarak lintasan.',
    },
    reflectionChecklist: [
      'Saya mampu memahami variasi pola gerak dasar berjalan dan berlari.',
      'Saya mampu mengetahui alat-alat yang digunakan dalam gerak dasar lokomotor (simpai, kotak, balok, tali).',
      'Saya mampu memahami manfaat melakukan gerak dasar lokomotor untuk kekuatan otot kaki.',
    ],
    summaryPoints: [
      'Gerak lokomotor adalah gerak berpindah tempat dari satu titik ke titik lain.',
      'Jalan melangkahkan kaki bergantian dengan pandangan ke depan dan tangan diayun seirama.',
      'Lari jarak pendek menggunakan aba-aba "bersedia – siap – ya!" dan merupakan dasar cabang olahraga atletik.',
    ],
    remedialTip:
      'Jika masih tertukar antara bagian tubuh yang masuk simpai atau jarak lintasan, buka kembali Lab Simulasi Bab 1 dan amati gerakan kaki saat berlari.',
    enrichmentChallenge:
      'Praktikkan lari jarak pendek bersama kelompok, lalu catat di buku tugas manfaat berlari dan kendala yang kamu rasakan saat berlatih.',
  },
  {
    iktpCode: 'IKTP 1.2.1',
    babId: 'bab1',
    title: 'Variasi Pola Gerak Dasar Berjalan, Berlari, dan Melompat dalam Bentuk Permainan Sederhana',
    apersepsi:
      'Pernahkah kamu bermain lompat tali, lompat kodok, atau berlomba melompati gawang kecil bersama teman sekelas? Bermain terasa seru sekaligus membuat tubuh sehat!',
    pemantikQuestion:
      'Mengapa saat bermain beregu seperti permainan bola warna atau lomba melompati rintangan kita harus tetap kompak dan mematuhi aturan garis?',
    learningGoal:
      'Kamu dapat menggabungkan gerak berjalan, berlari, dan melompat dalam berbagai permainan sederhana dengan kelincahan dan kekompakan tim.',
    prerequisite: 'Mampu menjaga keseimbangan saat berjalan cepat dan berlari lurus.',
    sourceFacts: [
      'Permainan diciptakan tidak hanya untuk menyenangkan hati, tetapi harus membuat tubuh kita sehat (Modul Hal. 13 No. 16).',
      'Manfaat melompat berkali-kali adalah melatih kelincahan tubuh (Modul Hal. 13 No. 17).',
      'Saat melompat dengan dua kaki, kita melangkahkan/menolakkan kedua kaki secara bersamaan (Modul Hal. 13 No. 15).',
      'Dalam permainan beregu, hal utama yang diperlukan adalah kekompakan (Modul Hal. 13 No. 13).',
      'Contoh permainan di modul: lomba melompati gawang kecil/garang secara berkelompok, lompat melewati garis rintangan (jika menginjak garis dinyatakan gugur), permainan "bola warna" secara tim, lompat tali, dan lompat kodok (Hal. 13–15, 33–34).',
      'Berjalan lalu berlari sejauh-jauhnya dan mendarat dengan kedua kaki merupakan latihan dasar cabang olahraga lompat jauh (Modul Hal. 62 No. 11 & 13).',
    ],
    pedagogicalEnrichment: [
      '[Pengayaan & Asumsi — Hal. 7–11 belum terlampir] Perbedaan istilah dalam PJOK: melompat biasanya bertumpu dengan satu kaki (seperti lompat jauh melewati rintangan), sedangkan meloncat bertumpu dengan dua kaki bersamaan (seperti lompat kodok). Saat mendarat, tekuk kedua lutut agar tidak sakit.',
    ],
    missingPageNotice:
      'Catatan transparansi: Uraian lengkap buku halaman 7–11 (Subbab 1.2) belum terlampir. Materi dirangkum dari Asesmen Sumatif Hal. 12–15, Mid Sumatif Hal. 33–34, dan Final Sumatif Hal. 62.',
    concreteExamples: [
      {
        title: 'Lomba Melompati Garis Rintangan & Gawang Kecil',
        detail:
          'Siswa berlari lalu melompati beberapa garis rintangan atau gawang kecil per kelompok lintasan. Pemain dinyatakan gugur jika menginjak garis rintangan.',
        numeracyOrLiteracyNote: 'Numerasi: Menghitung jumlah gawang per lintasan dan jumlah kelompok yang bertanding.',
      },
      {
        title: 'Permainan Tim "Bola Warna"',
        detail:
          'Permainan tim yang menggabungkan berjalan, berlari, dan melompat sejauh-jauhnya untuk melatih kelincahan dan kerja sama.',
        numeracyOrLiteracyNote: '4C Collaboration: Mengatur giliran dan menyemangati anggota tim tanpa curang.',
      },
    ],
    misconceptions: [
      {
        myth: 'Permainan olahraga boleh dimainkan sendiri tanpa aturan agar lebih cepat menang.',
        correction:
          'Permainan beregu menuntut kekompakan dan kepatuhan aturan. Jika menginjak garis pada lompat rintangan, pemain dinyatakan gugur.',
      },
      {
        myth: 'Push up dan berguling termasuk gerakan melompat dengan kaki.',
        correction:
          'Lompat tali, lari cepat, dan lompat kodok digerakkan oleh kaki, sedangkan push up bertumpu pada otot lengan.',
      },
    ],
    interactive4CTask: {
      title: 'Desain Permainan Rintangan Mini (4C Creativity)',
      instructions: [
        'Bayangkan kamu membuat 3 pos rintangan di halaman sekolah: Pos 1 jalan zig-zag, Pos 2 lari 10 meter, Pos 3 melompati 3 garis berjarak sama.',
        'Tentukan aturan supaya permainan aman dan tidak ada teman yang bertabrakan.',
        'Uji refleks melompati rintangan pada menu Game Arena Gerak Ceria!',
      ],
      skillFocus: 'Creativity & Communication: Menyusun aturan permainan yang adil dan mudah dipahami teman.',
    },
    reflectionChecklist: [
      'Saya mampu memahami variasi pola gerak dasar berjalan, berlari, dan melompat dalam permainan sederhana.',
      'Saya mampu mempraktikkan berbagai gerak dasar lokomotor dengan kompak dan sportif.',
    ],
    summaryPoints: [
      'Melompat berkali-kali melatih kelincahan tubuh dan kekuatan otot tungkai.',
      'Mendarat pada latihan lompat jauh menggunakan dua kaki secara bersamaan dengan lutut mengeper.',
      'Permainan beregu seperti bola warna dan estafet gawang melatih kekompakan serta kesehatan tubuh.',
    ],
    remedialTip:
      'Perhatikan perbedaan gerakan kaki pada soal latihan: bedakan mana kegiatan gerak kaki (lompat tali, lari, lompat kodok) dan mana gerak bertumpu tangan (push up).',
    enrichmentChallenge:
      'Amati permainan tradisional lompat tali di lingkungan rumahmu, lalu jelaskan manfaatnya bagi kebugaran tubuh.',
  },
  {
    iktpCode: 'IKTP 2.1.1',
    babId: 'bab2',
    title: 'Variasi Pola Gerak Dasar Memutar dan Mengayun',
    apersepsi:
      'Sebelum berolahraga di lapangan, Guru FA dan Guru IY selalu mengajak melakukan pemanasan di tempat—seperti memutar lengan dan mengayunkan tangan. Tubuh belum berpindah ke mana-mana, tetapi sendi sudah bergerak!',
    pemantikQuestion:
      'Mengapa gerakan memutar lengan di depan dada dan mengayunkan lengan ke atas-bawah tidak disebut gerak lokomotor?',
    learningGoal:
      'Kamu dapat menjelaskan pengertian gerak nonlokomotor serta melakukan variasi gerak memutar dan mengayun lengan menggunakan hitungan yang tepat.',
    prerequisite: 'Dapat berdiri tegak dengan kedua kaki terbuka selebar bahu secara stabil.',
    sourceFacts: [
      'Gerak di tempat atau tanpa perpindahan fisik disebut gerak nonlokomotor (Modul Hal. 33 No. 16 & Hal. 62 No. 23).',
      'Memutar, mengayun, dan meliukkan badan termasuk gerakan nonlokomotor (Modul Hal. 29 No. 12).',
      'Gerak memutar lengan melatih kekuatan dan kelenturan otot tangan/bahu (Modul Hal. 29 No. 16 & Hal. 33 No. 11).',
      'Gerak mengayun lengan dilakukan dengan posisi berdiri, dengan latihan mengayun satu lengan ke depan dan belakang atau ke atas dan bawah dengan hitungan 2 × 8 (Modul Hal. 33–34).',
      'Latihan memutar lengan di depan dada dan di samping badan menggunakan alat bernama gelang raja; langkah kedua memutar lengan di depan dada yaitu kedua lengan direntangkan lurus ke samping (Modul Hal. 30–31, 34).',
    ],
    pedagogicalEnrichment: [
      '[Pengayaan & Asumsi — Hal. 17–21 belum terlampir] Hitungan 2 × 8 berarti melakukan hitungan 1 sampai 8 sebanyak dua kali ulangan (total 16 ketukan) agar otot kanan dan kiri terlatih seimbang.',
      '[Pengayaan] Saat memegang gelang raja, genggaman tidak perlu terlalu kaku agar pergelangan tangan dan bahu dapat berputar leluasa.',
    ],
    missingPageNotice:
      'Catatan transparansi: Uraian lengkap buku halaman 17–21 (Subbab 2.1) belum terlampir. Penjelasan dirangkum dari Asesmen Sumatif Hal. 28–31, Mid Sumatif Hal. 33–34, dan Final Sumatif Hal. 62.',
    concreteExamples: [
      {
        title: 'Memutar Lengan dengan Gelang Raja',
        detail:
          'Siswa berdiri tegak memegang gelang raja, merentangkan kedua lengan lurus ke samping atau di depan dada, lalu memutar kedua lengan ke kiri dan ke depan sesuai hitungan.',
        numeracyOrLiteracyNote: 'Numerasi: Menghitung irama gerakan 1–8 lalu diulang 2 × 8 = 16 hitungan.',
      },
      {
        title: 'Mengayun Satu dan Dua Lengan',
        detail:
          'Berdiri tegak, ayunkan satu lengan ke depan dan ke belakang secara bergantian, atau ke atas dan ke bawah, kemudian lanjutkan mengayun dua lengan bersama.',
        numeracyOrLiteracyNote: 'Literasi: Memahami perbedaan arah putar (melingkar penuh) vs ayun (maju-mundur / atas-bawah).',
      },
    ],
    misconceptions: [
      {
        myth: 'Semua gerakan olahraga yang menggerakkan tangan adalah gerak manipulatif.',
        correction:
          'Memutar dan mengayun lengan tanpa memainkan/melempar benda adalah gerak nonlokomotor. Alat gelang raja hanya dipegang sebagai beban/penanda latihan kelenturan, bukan dilempar atau ditendang.',
      },
    ],
    interactive4CTask: {
      title: 'Irama Hitungan 2 × 8 (Numerasi & 4C)',
      instructions: [
        'Buka Lab Virtual Bab 2 dan atur slider hitungan hingga 2 × 8.',
        'Praktikkan berdiri di samping meja belajarmu (pastikan ruang aman!), lalu putar lengan 8 kali ke depan dan 8 kali ke belakang.',
        'Hitung berapa total putaran yang kamu lakukan dalam 2 × 8 hitungan.',
      ],
      skillFocus: 'Critical Thinking & Numeracy: Menghubungkan pola perkalian sederhana 2 × 8 dengan keseimbangan gerak kanan-kiri.',
    },
    reflectionChecklist: [
      'Saya mampu memahami variasi pola gerak dasar memutar dan mengayun.',
      'Saya mampu mengetahui alat yang digunakan dalam gerak nonlokomotor seperti gelang raja.',
    ],
    summaryPoints: [
      'Gerak nonlokomotor adalah gerak yang dilakukan di tempat tanpa berpindah posisi.',
      'Memutar lengan dan mengayun lengan dilakukan dalam posisi berdiri dengan hitungan teratur seperti 2 × 8.',
      'Latihan memutar dan mengayun melatih kekuatan serta kelenturan otot dan sendi tangan/bahu.',
    ],
    remedialTip:
      'Coba ingat kata kunci: LOKOmotor = pindah LOKAsi; NONlokomotor = NON-pindah (tetap di tempat).',
    enrichmentChallenge:
      'Buatlah rangkaian pemanasan pribadi gabungan memutar lengan (1 × 8) dan mengayun lengan (1 × 8) sebelum berolahraga di rumah.',
  },
  {
    iktpCode: 'IKTP 2.2.1',
    babId: 'bab2',
    title: 'Variasi Pola Gerak Dasar Menekuk',
    apersepsi:
      'Saat mengikat tali sepatu, duduk bersila di kelas, atau membungkuk mengambil pensil yang jatuh, tubuh kita menekuk sendi lutut, siku, dan pinggang!',
    pemantikQuestion:
      'Bagian tubuh dan sendi mana saja yang menjadi lebih lentur saat kita berlatih menekuk tangan, menekuk lutut, dan meliukkan badan?',
    learningGoal:
      'Kamu dapat menjelaskan variasi gerak menekuk (tangan, lutut, duduk membungkuk, duduk sila) serta gerak meliukkan badan untuk menjaga kelenturan sendi.',
    prerequisite: 'Memahami konsep gerak di tempat (nonlokomotor).',
    sourceFacts: [
      'Gerak menekuk tangan dilakukan untuk melatih kelenturan sendi tangan, dilakukan di depan dada hingga otot pundak tertarik (Modul Hal. 34 No. 25 & Isian No. 3).',
      'Sikap awal gerak menekuk lutut di depan badan yaitu berdiri tegak dengan kedua tangan rapat di samping badan (Modul Hal. 63 B No. 5).',
      'Membungkuk sambil duduk dilakukan dengan gerakan menunduk ke depan hingga berusaha mencium lutut; dapat dilakukan berpasangan di mana satu anak menghitung saat temannya membungkuk (Modul Hal. 33 No. 13 & Hal. 63 B No. 1, 4).',
      'Gerakan meliuk dilakukan dengan memutar sendi pinggang; sikap awalnya berdiri tegak dan bermanfaat melatih kelenturan otot pinggang (Modul Hal. 29 No. 11, 19 & Hal. 30 No. 18, 20).',
      'Variasi lain: duduk sila (pandangan ke depan), duduk menekuk satu kaki, kombinasi menekuk lutut dan memutar badan (Hal. 30 Proyek & Hal. 63 C).',
    ],
    pedagogicalEnrichment: [
      '[Pengayaan & Asumsi — Hal. 22–24 belum terlampir] Membungkuk dan meliukkan badan harus dilakukan perlahan tanpa menghentak secara paksa agar otot pinggang dan punggung tidak cedera.',
    ],
    missingPageNotice:
      'Catatan transparansi: Uraian lengkap buku halaman 22–24 (Subbab 2.2) belum terlampir. Seluruh istilah gerakan diambil dari Asesmen Sumatif Hal. 29–30, Mid Sumatif Hal. 33–34, dan Final Sumatif Hal. 62–63.',
    concreteExamples: [
      {
        title: 'Membungkuk Sambil Duduk Mencium Lutut',
        detail:
          'Duduk dengan kedua kaki lurus ke depan, lalu bungkukkan badan pelan-pelan ke depan hingga wajah mendekati atau mencium lutut sementara teman menghitung.',
        numeracyOrLiteracyNote: 'Numerasi: Menahan posisi selama 8 hitungan bersama pasangan.',
      },
      {
        title: 'Meliukkan Badan Memutar Sendi Pinggang',
        detail:
          'Berdiri tegak (boleh memegang gelang raja), lalu liukkan badan ke samping kanan dan kiri secara bergantian untuk melatih kelenturan pinggang.',
        numeracyOrLiteracyNote: 'Literasi Tubuh: Mengenali letak sendi tangan, lutut, dan pinggang.',
      },
    ],
    misconceptions: [
      {
        myth: 'Saat membungkuk mencium lutut, lutut harus ditekuk tinggi agar cepat sampai.',
        correction:
          'Dalam latihan membungkuk sambil duduk maupun berdiri (Hal. 30 Proyek), lutut tetap lurus agar otot paha belakang dan pinggang benar-benar meregang.',
      },
    ],
    interactive4CTask: {
      title: 'Cek Kelenturan Aman Berpasangan (4C Communication)',
      instructions: [
        'Bekerjalah bersama teman atau anggota keluarga di rumah.',
        'Lakukan gerakan menekuk lutut di depan badan selama 8 hitungan, bergantian sebagai pelaku dan penghitung.',
        'Komunikasikan dengan sopan jika otot terasa terlalu tegang agar tidak memaksakan gerakan.',
      ],
      skillFocus: 'Communication & Collaboration: Memberi aba-aba hitungan yang jelas dan menjaga keselamatan pasangan.',
    },
    reflectionChecklist: [
      'Saya mampu memahami variasi pola gerak dasar menekuk (tangan, lutut, membungkuk, dan meliuk).',
      'Saya mampu menjaga lutut tetap lurus saat latihan membungkuk mencium lutut.',
    ],
    summaryPoints: [
      'Menekuk tangan melatih kelenturan sendi tangan dan menarik otot pundak.',
      'Menekuk lutut dimulai dari sikap berdiri tegak dengan kedua tangan rapat di samping badan.',
      'Meliukkan badan memutar sendi pinggang dan melatih kelenturan tubuh.',
    ],
    remedialTip:
      'Ingat pasangan gerak dan sendinya: Menekuk tangan -> sendi tangan/pundak; Meliukkan badan -> sendi pinggang; Membungkuk -> kelenturan pinggang.',
    enrichmentChallenge:
      'Coba lakukan kombinasi Proyek Hal. 30: bungkukkan badan menyentuh lantai lalu putar badan ke samping kiri, belakang, dan kanan dalam hitungan 1–8.',
  },
  {
    iktpCode: 'IKTP 2.3.1',
    babId: 'bab2',
    title: 'Variasi Pola Gerak Dasar Memutar, Mengayun, dan Menekuk dalam Permainan Sederhana',
    apersepsi:
      'Latihan nonlokomotor makin seru jika diubah menjadi permainan menirukan hewan atau adu dorong bersama teman!',
    pemantikQuestion:
      'Bagaimana cara bermain saling mendorong dan tarik-menarik tangan agar otot bahu terlatih namun tetap aman bagi kedua teman?',
    learningGoal:
      'Kamu dapat menerapkan variasi memutar, mengayun, dan menekuk dalam permainan meniru hewan, saling mendorong/tarik-menarik, serta permainan engklek.',
    prerequisite: 'Menguasai gerak dasar memutar, mengayun, dan menekuk secara aman.',
    sourceFacts: [
      'Gerakan saling mendorong dan tarik-menarik tangan dilakukan berpasangan untuk melatih kekuatan otot bahu (Modul Hal. 28 No. 2 & 3).',
      'Pandangan mata saat melakukan gerakan saling mendorong adalah lurus ke depan ke arah pasangan (Modul Hal. 28 No. 4).',
      'Permainan menirukan hewan: berdiri seperti gajah badan harus merangkak/membungkuk; menirukan katak posisi tangan di atas kepala atau jongkok (Modul Hal. 28 No. 6 & 7).',
      'Permainan tradisional engklek tercantum pada tugas Pengayaan Bab 2 (Modul Hal. 31), dilakukan dengan melompat satu kaki pada kotak sambil menjaga keseimbangan dan sportivitas.',
      'Olahraga yang dilakukan secara beregu melatih kekompakan (Modul Hal. 29 No. 17).',
    ],
    pedagogicalEnrichment: [
      '[Pengayaan & Asumsi — Hal. 25–27 belum terlampir] Sebelum bermain saling mendorong atau tarik-menarik, pastikan pasangan memiliki tinggi/tenaga yang seimbang dan lapangan tidak licin.',
    ],
    missingPageNotice:
      'Catatan transparansi: Uraian lengkap buku halaman 25–27 (Subbab 2.3) belum terlampir. Materi dirangkum dari Refleksi & Asesmen Sumatif Bab 2 Hal. 28–31.',
    concreteExamples: [
      {
        title: 'Permainan Saling Mendorong & Tarik-Menarik',
        detail:
          'Berdiri berhadapan dengan satu kaki di depan dan satu kaki di belakang agar kokoh. Kedua telapak tangan saling bertemu mendorong atau berpegangan menarik sambil memandang ke depan.',
        numeracyOrLiteracyNote: '4C Collaboration: Mengontrol tenaga agar tidak menjatuhkan teman secara tiba-tiba.',
      },
      {
        title: 'Meniru Hewan (Gajah & Katak) dan Engklek',
        detail:
          'Meniru gajah dengan posisi merangkak dan meniru katak dengan menekuk lutut. Pada permainan engklek, siswa bermain bergantian secara sportif diawasi guru.',
        numeracyOrLiteracyNote: 'Numerasi: Menghitung kotak engklek (1–8) dan melatih urutan giliran.',
      },
    ],
    misconceptions: [
      {
        myth: 'Saat saling mendorong, kepala harus menunduk melihat tanah.',
        correction:
          'Sesuai Modul Hal. 28 No. 4, pandangan mata saat saling mendorong harus ke depan agar menjaga keseimbangan dan memperhatikan gerakan pasangan.',
      },
    ],
    interactive4CTask: {
      title: 'Refleksi Sportivitas Bermain (4C Critical Thinking)',
      instructions: [
        'Bandingkan permainan saling mendorong dan permainan engklek.',
        'Tuliskan 2 aturan keselamatan agar tidak ada teman yang terjatuh saat bermain.',
        'Uji pemahamanmu memilah gerak lokomotor vs nonlokomotor di Game Arena Gerak Ceria!',
      ],
      skillFocus: 'Critical Thinking: Mengidentifikasi risiko keselamatan dan solusi aturan bermain yang adil.',
    },
    reflectionChecklist: [
      'Saya mampu memadukan gerak memutar, mengayun, dan menekuk dalam permainan sederhana.',
      'Saya mampu bermain saling mendorong dan engklek dengan sikap sportif.',
    ],
    summaryPoints: [
      'Gerakan saling mendorong dan tarik-menarik tangan melatih kekuatan otot bahu dengan pandangan mata ke depan.',
      'Permainan meniru gajah (merangkak) dan katak memadukan gerak menekuk dan kelincahan.',
      'Permainan beregu melatih kekompakan dan sportivitas.',
    ],
    remedialTip:
      'Hafalkan pasangan latihan otot: saling mendorong & tarik-menarik = otot bahu; meliuk = otot pinggang; lari/jalan = otot kaki.',
    enrichmentChallenge:
      'Lakukan permainan engklek bersama teman di sekolah atau rumah dengan menerapkan sikap jujur dan sportif.',
  },
  {
    iktpCode: 'IKTP 3.1.1',
    babId: 'bab3',
    title: 'Variasi Pola Gerak Dasar Melempar dan Menangkap Bola',
    apersepsi:
      'Dalam permainan bola kasti atau bola basket, bola harus dilempar tepat ke teman dan ditangkap dengan sigap agar tidak jatuh ke tanah!',
    pemantikQuestion:
      'Mengapa cara posisi tangan kita berbeda saat menangkap bola yang datang tinggi (melambung) dibandingkan bola yang menggelinding di tanah?',
    learningGoal:
      'Kamu dapat memahami gerak manipulatif, membedakan tiga arah datang bola, serta menjelaskan cara melempar dan menangkap bola dengan tepat.',
    prerequisite: 'Koordinasi ayunan lengan (Bab 2) dan fokus pandangan mata.',
    sourceFacts: [
      'Gerak memainkan benda disebut gerak manipulatif (Modul Hal. 33 No. 17).',
      'Melempar bola dapat dilakukan dengan dua cara, yakni satu tangan dan dua tangan; melempar bola dengan satu tangan dipegang pada pangkal jari-jari/tangan (Modul Hal. 48 B No. 4 & Hal. 62 No. 24).',
      'Lemparan yang baik adalah lemparan yang tepat pada sasaran (Modul Hal. 48 No. 17).',
      'Arah datang bola ada 3 macam: melambung (tinggi), mendatar (setinggi dada), dan menyusur tanah (menggelinding); meloncat bukan arah datang bola (Modul Hal. 33 No. 9).',
      'Bola kecil dipakai dalam permainan kasti (Modul Hal. 48 No. 18).',
      'Cara menangkap bola menyusur tanah (Hal. 47 No. 14): (1) Berdiri tegak kaki kiri di depan, (2) Arahkan pandangan ke datangnya bola, (3) Tekuk kaki kiri dan lutut kaki kanan menempel di tanah, (4) Letakkan kedua telapak tangan saling berhadapan di depan kaki kanan, (5) Tangkaplah bola.',
      'Saat menangkap bola, tangan harus dilemaskan dan dibuka; gerakan yang tidak boleh dilakukan adalah tangan ditutup (Modul Hal. 47 No. 12 & Hal. 48 B No. 2).',
      'Variasi formasi latihan: berpasangan, formasi segitiga (3 siswa), dan formasi segi empat dengan sisi sama panjang (Hal. 48 B No. 3 & Hal. 63 C No. 6–8).',
    ],
    pedagogicalEnrichment: [
      '[Pengayaan & Asumsi — Hal. 37–43 belum terlampir] Saat menangkap bola melambung, kedua telapak tangan membentuk corong menghadap ke atas di atas kepala/dada, dan ikuti arah datang bola sedikit ditarik ke badan agar bola tidak memantul lepas.',
    ],
    missingPageNotice:
      'Catatan transparansi: Uraian lengkap buku halaman 37–43 (Subbab 3.1) belum terlampir. Penjelasan disusun dari Asesmen Sumatif Hal. 47–49, Mid Sumatif Hal. 33, dan Final Sumatif Hal. 62–63.',
    concreteExamples: [
      {
        title: 'Menangkap Bola Menyusur Tanah (5 Langkah)',
        detail:
          'Tekuk kaki kiri, lutut kanan menyentuh tanah, kedua telapak tangan dibuka saling berhadapan di depan kaki kanan, lalu tangkap bola yang menggelinding.',
        numeracyOrLiteracyNote: 'Literasi Prosedural: Mengurutkan 5 langkah gerakan secara runtut.',
      },
      {
        title: 'Formasi Segitiga & Segi Empat Lempar Tangkap',
        detail:
          '3 siswa membentuk formasi segitiga atau 4 siswa membentuk segi empat bersisi sama panjang untuk saling melempar dan menangkap bola kasti.',
        numeracyOrLiteracyNote: 'Numerasi Geometri: Mengenal jumlah sudut dan panjang sisi sama pada segitiga (3 anak) dan segi empat (4 anak).',
      },
    ],
    misconceptions: [
      {
        myth: 'Menangkap bola harus dengan jari tangan dikepalkan atau ditutup rapat agar kuat.',
        correction:
          'Jika tangan ditutup atau dikepalkan, bola justru memantul dan jatuh. Tangan harus dibuka dan dilemaskan menghadap arah datangnya bola.',
      },
      {
        myth: 'Lemparan yang baik adalah lemparan yang paling jauh dan tinggi sekali.',
        correction:
          'Berdasarkan Modul Hal. 48 No. 17, lemparan yang baik adalah lemparan yang tepat pada sasaran.',
      },
    ],
    interactive4CTask: {
      title: 'Simulasi Sudut Lempar Bola (4C & Numerasi)',
      instructions: [
        'Buka Lab Virtual Bab 3 dan pilih tiga mode arah bola: Melambung, Mendatar, dan Menyusur Tanah.',
        'Amati perbedaan sudut lemparan dan tinggi lintasan bola pada layar.',
        'Jelaskan kepada teman mengapa sudut lempar tinggi menghasilkan bola melambung.',
      ],
      skillFocus: 'Critical Thinking: Menghubungkan besar sudut ayunan lengan dengan lintasan bola.',
    },
    reflectionChecklist: [
      'Saya mampu membedakan lemparan melambung, mendatar, dan menyusur tanah.',
      'Saya mampu membuka dan melemaskan tangan saat menangkap bola.',
    ],
    summaryPoints: [
      'Gerak manipulatif adalah gerak memainkan atau mengendalikan benda (seperti bola).',
      'Lemparan yang baik tepat pada sasaran; tiga arah bola adalah melambung, mendatar, dan menyusur tanah.',
      'Menangkap bola dilakukan dengan tangan terbuka dan lemas, sedangkan pandangan selalu mengikuti arah bola.',
    ],
    remedialTip:
      'Latih urutan 5 langkah menangkap bola menyusur tanah di halaman Flowchart Interaktif Bab 3.',
    enrichmentChallenge:
      'Praktikkan melempar dan menangkap bola kasti berpasangan atau formasi segitiga di halaman dengan jarak terukur.',
  },
  {
    iktpCode: 'IKTP 3.2.1',
    babId: 'bab3',
    title: 'Variasi Pola Gerak Dasar Menendang dan Menahan Bola',
    apersepsi:
      'Siapa yang suka bermain sepak bola atau basket? Dalam permainan sepak bola, bola tidak dilempar oleh pemain lapangan, melainkan ditendang, ditahan, dan digiring menggunakan kaki!',
    pemantikQuestion:
      'Bagian kaki mana yang paling tepat dipakai untuk mengoper bola ke teman dekat, dan bagaimana cara menghentikan bola agar tidak memantul jauh?',
    learningGoal:
      'Kamu dapat menyebutkan bagian-bagian kaki untuk menendang dan menahan bola, membedakan teknik menggiring bola, serta menerapkannya dalam permainan beregu.',
    prerequisite: 'Keseimbangan satu kaki saat mengayunkan kaki lainnya.',
    sourceFacts: [
      'Menendang dan menghentikan bola termasuk gerak dasar permainan sepak bola; jumlah pemain setiap regu sepak bola adalah 11 orang menggunakan bola berukuran besar (Modul Hal. 47 No. 1, 4, 5 & Hal. 48 No. 19–20).',
      'Posisi kaki yang digunakan untuk menendang bola adalah: (1) kaki bagian dalam, (2) kaki bagian luar, dan (3) punggung kaki — bukan tumit (Modul Hal. 48 No. 15).',
      'Selain telapak kaki, bagian kaki yang dapat digunakan untuk menghentikan (menahan) bola adalah kaki bagian dalam (Modul Hal. 33 No. 10).',
      'Gerakan memantul-mantulkan bola ke bawah disebut juga mendribble/menggiring bola (dalam olahraga basket); saat menggiring bola sambil berjalan, bola dipantul-pantulkan ke bawah (Modul Hal. 47 No. 7–10 & Hal. 62 No. 14).',
      'Latihan menendang dan menahan bola dapat dilakukan secara berpasangan dan kelompok, misalnya dengan bola plastik membentuk dua regu berisi masing-masing lima orang (Modul Hal. 47 No. 3 & Hal. 49 Proyek).',
      'Latihan yang biasa digunakan untuk mengakhiri latihan olahraga adalah pendinginan (Modul Hal. 47 No. 13).',
    ],
    pedagogicalEnrichment: [
      '[Pengayaan & Asumsi — Hal. 44–46 belum terlampir] Kaki bagian dalam dipakai untuk operan pendek yang akurat; punggung kaki untuk tendangan keras ke gawang; kaki bagian luar untuk tendangan berbelok/menggiring.',
    ],
    missingPageNotice:
      'Catatan transparansi: Uraian lengkap buku halaman 44–46 (Subbab 3.2) belum terlampir. Seluruh poin teknik diambil dari Asesmen Sumatif & Proyek Bab 3 Hal. 47–49, Mid Sumatif Hal. 33, dan Final Sumatif Hal. 62.',
    concreteExamples: [
      {
        title: 'Operan Berpasangan & Menghentikan Bola',
        detail:
          'Siswa menendang bola plastik dengan kaki bagian dalam ke arah pasangan, lalu pasangan menghentikan bola dengan telapak kaki atau kaki bagian dalam.',
        numeracyOrLiteracyNote: 'Numerasi: Menghitung 2 regu × 5 pemain = 10 pemain dalam proyek latihan lapangan.',
      },
      {
        title: 'Memantulkan Bola (Dribble Basket)',
        detail:
          'Berdiri menyamping di luar garis start, berjalan sambil memantul-mantulkan bola ke bawah secara teratur.',
        numeracyOrLiteracyNote: 'Literasi Istilah: Mengenal istilah "mendribble" = memantul-mantulkan/menggiring bola.',
      },
    ],
    misconceptions: [
      {
        myth: 'Tumit kaki adalah bagian utama untuk menendang bola ke depan.',
        correction:
          'Berdasarkan Modul Hal. 48 No. 15, tiga bagian kaki utama untuk menendang bola adalah kaki bagian dalam, kaki bagian luar, dan punggung kaki.',
      },
      {
        myth: 'Selesai berolahraga langsung duduk atau pulang tanpa gerakan penutup.',
        correction:
          'Latihan untuk mengakhiri kegiatan olahraga adalah pendinginan agar detak jantung dan otot kembali rileks.',
      },
    ],
    interactive4CTask: {
      title: 'Pilih Teknik Kaki yang Tepat (4C Critical Thinking)',
      instructions: [
        'Bayangkan temanmu berdiri 5 meter di depanmu dan kamu harus mengoper bola tepat kepadanya.',
        'Pilih bagian kaki yang paling akurat (kaki bagian dalam) dan jelaskan cara temanmu menahan bola dengan telapak kaki.',
        'Lakukan juga pendinginan ringan setelah selesai beraktivitas!',
      ],
      skillFocus: 'Critical Thinking & Collaboration: Memilih teknik tepat sesuai situasi permainan tim.',
    },
    reflectionChecklist: [
      'Saya mampu membedakan kaki bagian dalam, luar, punggung kaki, dan telapak kaki saat bermain bola.',
      'Saya mampu melakukan pendinginan setelah selesai latihan.',
    ],
    summaryPoints: [
      'Menendang bola menggunakan kaki bagian dalam, kaki bagian luar, atau punggung kaki.',
      'Menahan/menghentikan bola menggunakan telapak kaki atau kaki bagian dalam.',
      'Memantulkan bola ke bawah (dribble) digunakan dalam basket, sedangkan sepak bola dimainkan 11 orang per regu.',
    ],
    remedialTip:
      'Bedakan dua kata penting di akhir dan awal olahraga: Pemanasan (di awal) vs Pendinginan (untuk mengakhiri latihan).',
    enrichmentChallenge:
      'Lakukan latihan menendang dan menahan bola plastik secara berpasangan di halaman sekolah dengan jarak bertahap.',
  },
  {
    iktpCode: 'IKTP 4.1.1',
    babId: 'bab4',
    title: 'Pola Gerak Keseimbangan',
    apersepsi:
      'Pernahkah kamu melihat pesawat terbang membentangkan kedua sayapnya atau pesenam berjalan mulus di atas balok tipis tanpa terjatuh? Itu semua berkat keseimbangan tubuh!',
    pemantikQuestion:
      'Mengapa saat kita berjalan di atas balok kayu atau berdiri dengan satu kaki, merentangkan kedua tangan ke samping membuat tubuh lebih stabil?',
    learningGoal:
      'Kamu dapat memahami pengertian keseimbangan dan membedakan berbagai sikap keseimbangan senam lantai dengan posisi tubuh dan alat yang tepat.',
    prerequisite: 'Mampu berdiri tegak dengan kedua kaki dan mengendalikan ayunan lengan.',
    sourceFacts: [
      'Latihan keseimbangan adalah kemampuan mempertahankan posisi tubuh agar tidak jatuh saat diam maupun bergerak (Modul Hal. 57–60).',
      'Contoh latihan keseimbangan di modul: berjalan di atas balok kayu/balok titian dengan merentangkan tangan lurus ke samping, berdiri dengan satu kaki menekuk ke belakang secara berpasangan, sikap pesawat terbang (membungkukkan badan hingga kaki dan tangan lurus), serta sikap lilin (kedua tangan diletakkan di pinggang) (Modul Hal. 57 No. 1–3, Hal. 58 No. 4, Hal. 59 B & C, Hal. 60).',
      'Duduk simpuh dan variasi gerak keseimbangan statis melatih kekuatan otot kaki dan kestabilan tubuh (Hal. 34 C No. 4–5 & Hal. 59 C).',
    ],
    pedagogicalEnrichment: [
      '[Pengayaan & Asumsi — Hal. 51–53 belum terlampir] Merentangkan tangan ke samping membagi berat tubuh merata di sisi kanan dan kiri sehingga pusat keseimbangan lebih mudah dijaga. Fokuskan pandangan mata ke satu titik tetap di depan.',
    ],
    missingPageNotice:
      'Catatan transparansi: Uraian lengkap buku halaman 51–53 (Subbab 4.1) belum terlampir. Materi diambil dari Refleksi & Asesmen Sumatif Bab 4 Hal. 57–60 serta Mid Sumatif Hal. 34.',
    concreteExamples: [
      {
        title: 'Sikap Pesawat Terbang & Berdiri Satu Kaki',
        detail:
          'Berdiri tegak, rentangkan kedua lengan lurus ke samping, angkat satu kaki lurus ke belakang sambil membungkukkan badan hingga kaki dan punggung sejajar lurus.',
        numeracyOrLiteracyNote: 'Numerasi Waktu: Tahan sikap seimbang selama 5–10 detik menggunakan stopwatch/hitungan.',
      },
      {
        title: 'Berjalan di Atas Balok Kayu (Balok Titian)',
        detail:
          'Berjalan perlahan ke depan di atas balok kayu rendah dengan kedua tangan direntangkan lurus ke samping dan pandangan ke depan.',
        numeracyOrLiteracyNote: '4C Self-Direction: Melatih ketenangan dan fokus diri agar tidak terburu-buru.',
      },
    ],
    misconceptions: [
      {
        myth: 'Sikap lilin meletakkan kedua tangan di samping telinga atau di atas kepala.',
        correction:
          'Pada sikap lilin, kedua kaki diangkat lurus ke atas sedangkan kedua tangan menopang dengan diletakkan di pinggang (Modul Hal. 59 B No. 2).',
      },
    ],
    interactive4CTask: {
      title: 'Lab Pusat Keseimbangan (4C Critical Thinking)',
      instructions: [
        'Buka Lab Virtual Bab 4 pada mode Sikap Pesawat Terbang.',
        'Ubah sudut kemiringan badan dan rentangan tangan untuk melihat kapan indikator "SEIMBANG" muncul.',
        'Catat kesulitan yang mungkin muncul jika berjalan di atas balok titian tanpa merentangkan tangan.',
      ],
      skillFocus: 'Critical Thinking: Menganalisis hubungan posisi lengan dan kemiringan tubuh terhadap keseimbangan.',
    },
    reflectionChecklist: [
      'Saya mampu memahami pola gerak keseimbangan statis (pesawat terbang, sikap lilin, berdiri satu kaki) dan dinamis (balok titian).',
      'Saya mampu menyebutkan alat dan sikap tangan yang benar untuk menjaga keseimbangan.',
    ],
    summaryPoints: [
      'Latihan keseimbangan meliputi berjalan di balok kayu, berdiri satu kaki, sikap pesawat terbang, dan sikap lilin.',
      'Saat berjalan di atas balok kayu, kedua tangan direntangkan lurus ke samping.',
      'Pada sikap lilin, kedua tangan diletakkan di pinggang menopang tubuh.',
    ],
    remedialTip:
      'Perhatikan perbedaan gambar Sikap Pesawat Terbang (1 kaki diangkat lurus ke belakang, badan membungkuk datar) dengan Sikap Lilin (berbaring, kaki lurus ke atas).',
    enrichmentChallenge:
      'Cobalah berjalan menyusuri garis lurus di lantai dengan tangan terentang selama 10 langkah, lalu analisis bagian mana yang paling sulit dijaga keseimbangannya.',
  },
  {
    iktpCode: 'IKTP 4.2.1',
    babId: 'bab4',
    title: 'Pola Gerak Lompat Kangkang',
    apersepsi:
      'Dalam senam ketangkasan, kita melompat melewati kotak rendah atau peti lompat dengan kaki terbuka ke samping seperti huruf V terbalik, lalu mendarat empuk di atas matras!',
    pemantikQuestion:
      'Mengapa saat mendarat dari lompat kangkang atau dari atas peti lompat, kedua lutut harus mengeper dan di bawahnya wajib dipasang matras?',
    learningGoal:
      'Kamu dapat menjelaskan tahapan gerak lompat kangkang, aturan pendaratan aman, serta membedakan senam ketangkasan dengan alat dan tanpa alat.',
    prerequisite: 'Tolakan dua kaki yang kuat dan keseimbangan saat mendarat.',
    sourceFacts: [
      'Gerakan lompat kangkang dilakukan di atas kotak atau bangku yang rendah / peti lompat dengan pengawasan guru (Modul Hal. 60 Proyek & Hal. 62 No. 25).',
      'Melompat yang baik dilakukan dengan menolakkan kaki sekuat mungkin; saat melompat dari atas peti dilakukan dengan mendarat menggunakan kedua kaki secara bersamaan dan lutut mengeper untuk meredam benturan/menjaga keseimbangan (Modul Hal. 34 C No. 2, Hal. 58 No. 11, Hal. 63 B No. 3).',
      'Supaya aman saat melakukan senam lantai seperti berguling ke depan dan mendarat, kita menggunakan alas matras (Modul Hal. 58 No. 8).',
      'Sikap akhir berguling ke depan adalah posisi jongkok sempurna; saat guling ke belakang, kaki ditekuk (Modul Hal. 58 No. 9–10).',
      'Senam ketangkasan dengan alat: melompati tali, jalan dengan egrang, lompat kangkang di peti lompat, berguling di matras (Modul Hal. 58 No. 6, 8 & Hal. 59 No. 16, 20).',
      'Senam ketangkasan tanpa alat: melompat dan memutar badan di tempat (posisi badan diputar), melompat ke dalam lubang ban/tanda, dan lompat satu kaki (Modul Hal. 58 No. 12–14 & Hal. 59 No. 19).',
    ],
    pedagogicalEnrichment: [
      '[Pengayaan & Asumsi — Hal. 54–56 belum terlampir] Lompat kangkang terdiri dari 4 tahap: awalan lari ringan, tolakan dua kaki & tumpuan kedua tangan di peti lompat, melayang membuka kedua kaki lebar ke samping (kangkang), dan mendarat dengan dua kaki lutut mengeper di atas matras.',
    ],
    missingPageNotice:
      'Catatan transparansi: Uraian lengkap buku halaman 54–56 (Subbab 4.2 dan soal C nomor 1–2 awal) belum terlampir. Penjelasan disusun dari Asesmen Sumatif Hal. 57–60, Mid Sumatif Hal. 34, dan Final Sumatif Hal. 62–63.',
    concreteExamples: [
      {
        title: 'Lompat Kangkang di Peti Lompat / Bangku Rendah',
        detail:
          'Berlari kecil menuju peti lompat rendah, menolak dengan dua kaki, menumpu tangan sebentar sambil membuka kaki ke samping melewati peti, lalu mendarat bersama di atas matras dengan lutut mengeper.',
        numeracyOrLiteracyNote: 'Numerasi: Mengukur tinggi maksimal kotak/peti rendah yang mampu dilewati secara aman dalam kelompok 3 siswa (Hal. 60).',
      },
      {
        title: 'Membedakan Senam Ketangkasan Dengan vs Tanpa Alat',
        detail:
          'Melompat memutar badan di tempat tidak butuh alat, sedangkan lompat tali, egrang, dan lompat peti membutuhkan alat bantu serta matras.',
        numeracyOrLiteracyNote: 'Literasi Kategori: Mengelompokkan aktivitas ke dalam "menggunakan alat" dan "tanpa alat".',
      },
    ],
    misconceptions: [
      {
        myth: 'Mendarat dari lompat peti lebih keren jika kaki diluruskan kaku supaya bunyinya keras.',
        correction:
          'Mendarat dengan kaki kaku berbahaya bagi sendi lutut dan pergelangan kaki. Pendaratan wajib menggunakan kedua kaki bersamaan dengan lutut mengeper di atas matras.',
      },
    ],
    interactive4CTask: {
      title: 'Simulasi Lompat Kangkang & Keselamatan (4C)',
      instructions: [
        'Buka Lab Virtual Bab 4 mode Lompat Kangkang dan Flowchart Bab 4.',
        'Uji perbandingan saat lutut mengeper vs lutut kaku ketika mendarat di matras.',
        'Diskusikan bersama kelompok mengapa guru wajib mengawasi saat praktik peti lompat.',
      ],
      skillFocus: 'Critical Thinking & Responsibility: Mengutamakan keselamatan diri dan teman pada olahraga senam.',
    },
    reflectionChecklist: [
      'Saya mampu memahami pola gerak lompat kangkang dan pendaratan lutut mengeper.',
      'Saya mampu mengetahui alat pengaman senam lantai (matras) dan membedakan senam dengan/tanpa alat.',
    ],
    summaryPoints: [
      'Lompat kangkang dilakukan melewati kotak/bangku rendah atau peti lompat menuju matras pengaman.',
      'Mendarat menggunakan kedua kaki bersamaan dengan lutut mengeper.',
      'Matras digunakan untuk keamanan saat senam lantai seperti berguling ke depan dan mendarat.',
    ],
    remedialTip:
      'Ingat 3 kata kunci senam lantai: Alas pengaman = Matras; Pendaratan = Dua kaki lutut mengeper; Posisi akhir guling depan = Jongkok sempurna.',
    enrichmentChallenge:
      'Tuliskan 3 contoh latihan senam ketangkasan tanpa alat dan 3 contoh dengan alat pada buku catatanmu.',
  },
];

export const BAB_FLOWCHARTS: BabFlowchart[] = [
  {
    babId: 'bab1',
    title: 'Alur Lari Jarak Pendek & Lomba Simpai (Bab 1)',
    subtitle: 'Klik setiap langkah untuk memahami aba-aba, posisi tubuh, dan aturan keselamatan.',
    steps: [
      {
        id: 'f1-1',
        stepNumber: 1,
        title: 'Siap di Garis Start',
        cue: 'Aba-aba: "Bersedia!"',
        bodyPosition: 'Berdiri di belakang garis start dalam kelompok (5 siswa untuk lomba simpai). Pandangan lurus ke depan ke arah patok berjarak 15 meter.',
        safetyTip: 'Pastikan tali sepatu terikat rapi dan jarak antar pelari cukup lega.',
        commonError: 'Kaki menginjak atau melewati garis start sebelum aba-aba.',
      },
      {
        id: 'f1-2',
        stepNumber: 2,
        title: 'Posisi Siap Meluncur',
        cue: 'Aba-aba: "Siap!"',
        bodyPosition: 'Salah satu kaki di depan, lutut sedikit ditekuk, badan condong ringan ke depan, tangan siap mengayun.',
        safetyTip: 'Tetap tenang mendengarkan suara peluit atau aba-aba guru.',
        commonError: 'Menoleh ke samping atau mengobrol saat menunggu aba-aba.',
      },
      {
        id: 'f1-3',
        stepNumber: 3,
        title: 'Berlari & Melompati Rintangan',
        cue: 'Aba-aba: "Ya!" / Peluit',
        bodyPosition: 'Lari cepat dengan pandangan lurus ke depan dan lengan diayun seirama. Jika melewati garis/gawang rintangan, tolakkan kaki agar tidak menginjak garis.',
        safetyTip: 'Angkat kaki cukup tinggi saat melewati rintangan agar tidak tersandung.',
        commonError: 'Menginjak garis rintangan (dinyatakan gugur dalam lomba).',
      },
      {
        id: 'f1-4',
        stepNumber: 4,
        title: 'Memasuki Simpai & Kembali ke Regu',
        cue: 'Target Patok 15 m',
        bodyPosition: 'Masukkan simpai dari bagian KAKI terlebih dahulu hingga melewati kepala, letakkan kembali, lalu lari memutar menuju barisan kelompok.',
        safetyTip: 'Berikan giliran kepada teman berikutnya dengan tertib dan kompak.',
        commonError: 'Memasukkan simpai dari kepala lebih dulu sehingga tersangkut.',
      },
    ],
  },
  {
    babId: 'bab2',
    title: 'Alur Memutar Lengan & Meliuk dengan Gelang Raja (Bab 2)',
    subtitle: 'Klik setiap langkah untuk memahami gerak nonlokomotor di tempat.',
    steps: [
      {
        id: 'f2-1',
        stepNumber: 1,
        title: 'Sikap Awal Berdiri Tegak',
        cue: 'Posisi Diam Seimbang',
        bodyPosition: 'Berdiri tegak di tempat, kaki dibuka selebar bahu, kedua tangan memegang gelang raja di depan dada atau di samping badan.',
        safetyTip: 'Jaga jarak rentangan tangan dengan teman di kanan dan kiri.',
        commonError: 'Berdiri terlalu rapat dengan teman sehingga gelang saling membentur.',
      },
      {
        id: 'f2-2',
        stepNumber: 2,
        title: 'Rentangkan Lengan & Putar',
        cue: 'Hitungan 1–8 (ulang 2 × 8)',
        bodyPosition: 'Rentangkan kedua lengan lurus ke samping, lalu putar ke kiri atau ke depan dengan irama hitungan teratur tanpa berpindah kaki.',
        safetyTip: 'Putar sendi bahu dengan halus, jangan menyentak terlalu keras.',
        commonError: 'Kaki ikut berjalan berpindah tempat (berubah jadi lokomotor).',
      },
      {
        id: 'f2-3',
        stepNumber: 3,
        title: 'Meliukkan Badan Kanan-Kiri',
        cue: 'Sendi Pinggang Lentur',
        bodyPosition: 'Angkat tangan memegang gelang raja, liukkan badan ke samping kanan dan kiri secara bergantian sesuai hitungan.',
        safetyTip: 'Lutut tetap stabil dan rasakan regangan lembut pada pinggang.',
        commonError: 'Menekuk pinggang terlalu cepat tanpa hitungan seimbang.',
      },
      {
        id: 'f2-4',
        stepNumber: 4,
        title: 'Menekuk & Relaksasi',
        cue: 'Kembali ke Sikap Awal',
        bodyPosition: 'Lakukan gerakan menekuk tangan di depan dada hingga otot pundak tertarik ringan, lalu turunkan tangan rileks di samping badan.',
        safetyTip: 'Atur napas perlahan setelah menyelesaikan seluruh hitungan 2 × 8.',
        commonError: 'Menahan napas selama melakukan gerakan kelenturan.',
      },
    ],
  },
  {
    babId: 'bab3',
    title: 'Alur Menangkap Bola Menyusur Tanah (Bab 3)',
    subtitle: 'Sesuai urutan 5 langkah pada Modul Hal. 47 No. 14.',
    steps: [
      {
        id: 'f3-1',
        stepNumber: 1,
        title: 'Berdiri Tegak Kaki Kiri di Depan',
        cue: 'Langkah 1',
        bodyPosition: 'Berdiri menghadap arah pelambung/pelempar dengan posisi kaki kiri selangkah di depan kaki kanan.',
        safetyTip: 'Gunakan sepatu olahraga yang tidak licin di lapangan.',
        commonError: 'Berdiri menyamping atau membelakangi arah bola.',
      },
      {
        id: 'f3-2',
        stepNumber: 2,
        title: 'Fokus Pandangan ke Bola',
        cue: 'Langkah 2',
        bodyPosition: 'Arahkan pandangan mata terus mengikuti bola yang datang menggelinding menyusur tanah.',
        safetyTip: 'Jangan memejamkan mata saat bola mendekat.',
        commonError: 'Pandangan teralihkan ke teman lain sebelum bola datang.',
      },
      {
        id: 'f3-3',
        stepNumber: 3,
        title: 'Tekuk Kaki Kiri & Lutut Kanan Menempel Tanah',
        cue: 'Langkah 3',
        bodyPosition: 'Rendahkan badan dengan menekuk kaki kiri ke depan dan menempelkan lutut kaki kanan di tanah/lapangan.',
        safetyTip: 'Turunkan lutut secara perlahan agar tidak terbentur keras ke tanah.',
        commonError: 'Membungkuk dengan kaki lurus sehingga bola lolos lewat kolong kaki.',
      },
      {
        id: 'f3-4',
        stepNumber: 4,
        title: 'Buka Telapak Tangan & Tangkap Bola',
        cue: 'Langkah 4 & 5',
        bodyPosition: 'Letakkan kedua telapak tangan terbuka dan lemas saling berhadapan di depan kaki kanan, lalu tangkap bola dengan mantap.',
        safetyTip: 'Lemaskan jari-jari tangan; jangan menutup kepalan tangan sebelum bola masuk.',
        commonError: 'Menutup tangan terlalu cepat sehingga bola memantul keluar.',
      },
    ],
  },
  {
    babId: 'bab4',
    title: 'Alur Pola Gerak Lompat Kangkang (Bab 4)',
    subtitle: '4 tahap aman melewati kotak/bangku rendah atau peti lompat menuju matras.',
    steps: [
      {
        id: 'f4-1',
        stepNumber: 1,
        title: 'Awalan Lari Ringan',
        cue: 'Tahap Awalan',
        bodyPosition: 'Berdiri beberapa langkah di depan kotak/peti lompat rendah, lalu berlari ringan dengan pandangan lurus ke permukaan peti.',
        safetyTip: 'Pastikan matras tebal sudah terpasang rapi di sisi pendaratan dan ada pengawasan guru.',
        commonError: 'Berlari sambil menunduk atau ragu-ragu berhenti tepat di depan peti.',
      },
      {
        id: 'f4-2',
        stepNumber: 2,
        title: 'Tolakan Dua Kaki & Tumpuan Tangan',
        cue: 'Tahap Tolakan',
        bodyPosition: 'Tolakkan kedua kaki sekuat mungkin secara bersamaan sambil meletakkan kedua telapak tangan bertumpu di atas bagian tengah peti lompat.',
        safetyTip: 'Gunakan kotak/bangku yang rendah sesuai tinggi badan siswa kelas 3.',
        commonError: 'Menolak hanya dengan satu kaki sehingga badan miring.',
      },
      {
        id: 'f4-3',
        stepNumber: 3,
        title: 'Melayang Membuka Kaki (Kangkang)',
        cue: 'Tahap Melayang',
        bodyPosition: 'Saat pinggul terangkat ke atas, dorong tangan dari peti dan buka kedua kaki lebar ke samping kiri dan kanan melewati peti.',
        safetyTip: 'Angkat pandangan ke depan bukan ke bawah agar dada tetap tegak.',
        commonError: 'Kaki kurang terbuka sehingga ujung kaki menyenggol tepi peti.',
      },
      {
        id: 'f4-4',
        stepNumber: 4,
        title: 'Mendarat Kedua Kaki & Lutut Mengeper',
        cue: 'Tahap Mendarat Aman',
        bodyPosition: 'Mendarat di atas matras menggunakan kedua kaki secara bersamaan dengan lutut mengeper (sedikit ditekuk) dan tangan direntangkan ke depan untuk keseimbangan.',
        safetyTip: 'Lutut wajib mengeper untuk meredam benturan agar sendi kaki tidak cedera.',
        commonError: 'Mendarat dengan kaki lurus kaku atau bertumpu satu kaki saja.',
      },
    ],
  },
];

export const BAB_VIDEOS: BabVideoLesson[] = [
  {
    babId: 'bab1',
    title: 'Video Belajar Bab 1: Petualangan Gerak Lokomotor',
    teacherNote: 'Putar animasi pembelajaran berurutan dan aktifkan suara narasi jika ingin didengarkan bersama.',
    slides: [
      {
        id: 'v1-1',
        title: '1. Mengenal Gerak Lokomotor',
        durationSec: 6,
        visualScene: 'lokomotor',
        framePose: 0,
        narration: 'Halo anak hebat Kelas 3! Gerak lokomotor adalah gerakan berpindah tempat, seperti berjalan, berlari, dan melompat.',
        keyTip: 'Kata kunci: Berpindah tempat!',
      },
      {
        id: 'v1-2',
        title: '2. Cara Berjalan dan Berlari yang Benar',
        durationSec: 7,
        visualScene: 'lokomotor',
        framePose: 1,
        narration: 'Saat berjalan, langkahkan kaki bergantian dan ayunkan tangan seirama. Saat berlari ke depan, pandangan mata lurus ke depan dengan aba-aba bersedia, siap, ya!',
        keyTip: 'Pandangan ke depan · Ayunan seirama',
      },
      {
        id: 'v1-3',
        title: '3. Lomba Simpai & Rintangan Kelompok',
        durationSec: 7,
        visualScene: 'lokomotor',
        framePose: 2,
        narration: 'Saat lomba lari membawa simpai berjarak 15 meter, masukkan simpai mulai dari kaki terlebih dahulu. Saat melompati rintangan, jangan menginjak garis agar tidak gugur!',
        keyTip: 'Masuk simpai dari kaki · Kompak bersama regu',
      },
    ],
  },
  {
    babId: 'bab2',
    title: 'Video Belajar Bab 2: Gerak Nonlokomotor di Tempat',
    teacherNote: 'Cocok dipakai sebagai pemandu pemanasan sebelum berolahraga.',
    slides: [
      {
        id: 'v2-1',
        title: '1. Apa Itu Gerak Nonlokomotor?',
        durationSec: 6,
        visualScene: 'nonlokomotor',
        framePose: 0,
        narration: 'Gerak nonlokomotor adalah gerakan yang dilakukan di tempat tanpa berpindah posisi, seperti memutar, mengayun, menekuk, dan meliuk.',
        keyTip: 'Kata kunci: Tetap di tempat!',
      },
      {
        id: 'v2-2',
        title: '2. Memutar & Mengayun dengan Gelang Raja',
        durationSec: 7,
        visualScene: 'nonlokomotor',
        framePose: 1,
        narration: 'Berdiri tegak sambil memegang gelang raja, rentangkan lengan ke samping lalu putar dengan hitungan 2 kali 8 untuk melatih kelenturan bahu dan tangan.',
        keyTip: 'Hitungan 2 × 8 · Melatih otot tangan & bahu',
      },
      {
        id: 'v2-3',
        title: '3. Menekuk, Meliuk & Permainan Saling Dorong',
        durationSec: 7,
        visualScene: 'nonlokomotor',
        framePose: 2,
        narration: 'Meliukkan badan memutar sendi pinggang. Saat bermain saling mendorong atau tarik-menarik tangan berpasangan, arahkan pandangan ke depan untuk melatih otot bahu!',
        keyTip: 'Sendi pinggang lentur · Otot bahu kuat',
      },
    ],
  },
  {
    babId: 'bab3',
    title: 'Video Belajar Bab 3: Mahir Gerak Manipulatif Bola',
    teacherNote: 'Amati perbedaan sudut lemparan bola dan bagian kaki yang digunakan.',
    slides: [
      {
        id: 'v3-1',
        title: '1. Pengertian Gerak Manipulatif',
        durationSec: 6,
        visualScene: 'manipulatif',
        framePose: 0,
        narration: 'Gerak manipulatif adalah gerakan memainkan benda atau alat, misalnya melempar, menangkap, menendang, menahan, dan memantulkan bola.',
        keyTip: 'Kata kunci: Memainkan alat/benda!',
      },
      {
        id: 'v3-2',
        title: '2. Tiga Arah Bola & Cara Menangkap',
        durationSec: 7,
        visualScene: 'manipulatif',
        framePose: 1,
        narration: 'Bola dapat datang melambung, mendatar, atau menyusur tanah. Saat menangkap bola, buka dan lemaskan kedua telapak tangan—jangan ditutup!',
        keyTip: 'Tangan terbuka & lemas · Lemparan tepat sasaran',
      },
      {
        id: 'v3-3',
        title: '3. Menendang, Menahan & Pendinginan',
        durationSec: 7,
        visualScene: 'manipulatif',
        framePose: 2,
        narration: 'Menendang bola memakai kaki bagian dalam, luar, atau punggung kaki. Menahan bola memakai telapak kaki atau kaki bagian dalam. Akhiri latihan dengan pendinginan!',
        keyTip: 'Sepak bola 11 pemain · Pendinginan di akhir',
      },
    ],
  },
  {
    babId: 'bab4',
    title: 'Video Belajar Bab 4: Senam Lantai & Keseimbangan',
    teacherNote: 'Perhatikan penggunaan matras dan posisi lutut saat mendarat.',
    slides: [
      {
        id: 'v4-1',
        title: '1. Pola Gerak Keseimbangan',
        durationSec: 6,
        visualScene: 'senam',
        framePose: 0,
        narration: 'Keseimbangan dilatih dengan berdiri satu kaki, sikap pesawat terbang, sikap lilin dengan tangan di pinggang, serta berjalan di balok kayu dengan tangan terentang ke samping.',
        keyTip: 'Tangan rentang ke samping saat meniti',
      },
      {
        id: 'v4-2',
        title: '2. Lompat Kangkang & Pendaratan Aman',
        durationSec: 7,
        visualScene: 'senam',
        framePose: 1,
        narration: 'Lompat kangkang dilakukan di atas kotak rendah atau peti lompat. Tolakkan kaki sekuat mungkin dan mendaratlah dengan dua kaki serta lutut mengeper di atas matras!',
        keyTip: 'Matras pengaman · Lutut mengeper',
      },
      {
        id: 'v4-3',
        title: '3. Senam Ketangkasan Dengan & Tanpa Alat',
        durationSec: 7,
        visualScene: 'senam',
        framePose: 2,
        narration: 'Lompat tali, jalan egrang, dan guling depan di matras memakai alat. Melompat memutar badan di tempat adalah contoh senam ketangkasan tanpa alat.',
        keyTip: 'Guling depan akhir: jongkok sempurna',
      },
    ],
  },
];
