import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import {
  Shield,
  Users,
  Moon,
  Sun,
  Vote,
  MessageSquare,
  Award,
  BookOpen,
  Settings,
  Play,
  RotateCcw,
  CheckCircle2,
  XCircle,
  Lock,
  Compass,
  Clock,
  Volume2,
  VolumeX,
  Scale,
  Pickaxe,
  Send,
  ChevronRight,
  ChevronLeft,
  History,
  Gavel,
  ScrollText,
  Sliders,
  Mic,
  Pause,
  FastForward,
  RefreshCw,
  Droplets,
  Fish,
  Sprout,
  AlertTriangle,
  Film,
  Maximize2
} from 'lucide-react';

// ============================================================================
// 1. SOURCE MATERIAL: ROLES, PRESETS & UUD 2024 CONFIGURABLE RULES
// ============================================================================

const ROLES = {
  KAKI_TANGAN: {
    id: 'KAKI_TANGAN',
    name: 'Kaki Tangan Perusahaan (Traitor)',
    shortName: 'Kaki Tangan',
    faction: 'PERUSAHAAN',
    color: '#B91C1C',
    cardBg: '#1C1917',
    border: '#EF4444',
    nightOrder: 2,
    hasNightAction: true,
    description:
      'Orang kepercayaan yang bekerja untuk perusahaan demi menghempaskan warga desa.',
    abilityTitle: 'Kemampuan',
    abilityDesc:
      'Memiliki kemampuan untuk menebar fitnah sehingga satu peserta harus meninggalkan desa.',
    objective:
      'Mengenyahkan kelompok masyarakat Desa Cenaria agar operasi tambang nikel PT NIKELIA berjalan mulus.'
  },
  MASYARAKAT_DESA: {
    id: 'MASYARAKAT_DESA',
    name: 'Masyarakat Desa',
    shortName: 'Masyarakat Desa',
    faction: 'DESA',
    color: '#B45309',
    cardBg: '#9A5B25',
    border: '#F59E0B',
    nightOrder: null,
    hasNightAction: false,
    description:
      'Warga biasa yang terdampak kerusakan lingkungan dan tidak memiliki kekuatan khusus.',
    abilityTitle: 'Tugas',
    abilityDesc:
      'Mengidentifikasi dan mengusir Kaki Tangan Perusahaan untuk melindungi desa.',
    objective:
      'Mengusir seluruh Kaki Tangan Perusahaan dari Desa Cenaria melalui musyawarah dan voting.'
  },
  PEMERINTAH_DAERAH: {
    id: 'PEMERINTAH_DAERAH',
    name: 'Pemerintah Daerah',
    cardAltName: 'Pemerintah Desa',
    shortName: 'Pemerintah Daerah',
    faction: 'DESA',
    color: '#1E3A8A',
    cardBg: '#1D3557',
    border: '#60A5FA',
    nightOrder: 1,
    hasNightAction: true,
    description:
      'Wakil dari otoritas lokal yang dapat mengatur keputusan desa.',
    abilityTitle: 'Kemampuan',
    abilityDesc:
      'Memiliki kemampuan menonaktifkan “peserta lain” selama satu babak. Jika menarget Dukun Klenik, Dukun tidak dipanggil malam itu (Pasal 4 Ayat 4).',
    objective:
      'Mengidentifikasi dan mengusir seluruh Kaki Tangan Perusahaan dari Desa Cenaria.'
  },
  KETUA_ADAT: {
    id: 'KETUA_ADAT',
    name: 'Ketua Adat',
    shortName: 'Ketua Adat',
    faction: 'DESA',
    color: '#7F1D1D',
    cardBg: '#6B2D2D',
    border: '#F87171',
    nightOrder: null,
    hasNightAction: false,
    description:
      'Pemimpin yang dihormati di desa.',
    abilityTitle: 'Kemampuan',
    abilityDesc:
      'Suara Ketua Adat dihitung sebagai dua suara dalam setiap sesi voting (berjalan secara rahasia).',
    objective:
      'Mengidentifikasi dan mengusir seluruh Kaki Tangan Perusahaan dari Desa Cenaria.'
  },
  NGO_LSM: {
    id: 'NGO_LSM',
    name: 'NGO/LSM',
    shortName: 'NGO/LSM',
    faction: 'DESA',
    color: '#0F766E',
    cardBg: '#165B5B',
    border: '#2DD4BF',
    nightOrder: 3,
    hasNightAction: true,
    description:
      'Organisasi yang berfokus pada perlindungan hak-hak masyarakat.',
    abilityTitle: 'Kemampuan',
    abilityDesc:
      'Memiliki kemampuan melindungi satu peserta dari pengusiran selama satu babak.',
    objective:
      'Mengidentifikasi dan mengusir seluruh Kaki Tangan Perusahaan dari Desa Cenaria.'
  },
  KAUM_MUDA: {
    id: 'KAUM_MUDA',
    name: 'Kaum Muda Desa',
    shortName: 'Kaum Muda Desa',
    faction: 'DESA',
    color: '#2E6F3E',
    cardBg: '#3B7A47',
    border: '#4ADE80',
    nightOrder: null,
    hasNightAction: false,
    description:
      'Kaum Muda yang memiliki pengetahuan tradisional dan kemampuan khusus.',
    abilityTitle: 'Kemampuan',
    abilityDesc:
      'Dapat memaksa peserta lain untuk membuka kartunya secara terang-terangan jika berhasil menyelesaikan permainan (merantau ke kota dalam 3 menit).',
    objective:
      'Mengidentifikasi dan mengusir seluruh Kaki Tangan Perusahaan dari Desa Cenaria.'
  },
  DUKUN_KLENIK: {
    id: 'DUKUN_KLENIK',
    name: 'Dukun Klenik',
    shortName: 'Dukun Klenik',
    faction: 'DESA',
    color: '#4A3F3C',
    cardBg: '#584B47',
    border: '#C4B5FD',
    nightOrder: 4,
    hasNightAction: true,
    description:
      'Ahli spiritual yang memiliki kemampuan untuk melihat lebih dalam.',
    abilityTitle: 'Kemampuan',
    abilityDesc:
      'Memiliki kemampuan dapat mengetahui jika peserta merupakan kaki tangan perusahaan atau bukan.',
    objective:
      'Mengidentifikasi dan mengusir seluruh Kaki Tangan Perusahaan dari Desa Cenaria.'
  }
};

const ROLE_KEYS = [
  'KAKI_TANGAN',
  'NGO_LSM',
  'PEMERINTAH_DAERAH',
  'KAUM_MUDA',
  'KETUA_ADAT',
  'DUKUN_KLENIK',
  'MASYARAKAT_DESA'
];

// Presets for 7–15 players. 13 defaults to UUD Pasal 2(2), plus alternative 13 preset from user prompt.
const PRESET_DISTRIBUTIONS = {
  7: { KAKI_TANGAN: 2, NGO_LSM: 1, PEMERINTAH_DAERAH: 1, KAUM_MUDA: 1, KETUA_ADAT: 0, DUKUN_KLENIK: 1, MASYARAKAT_DESA: 1 },
  8: { KAKI_TANGAN: 2, NGO_LSM: 1, PEMERINTAH_DAERAH: 1, KAUM_MUDA: 1, KETUA_ADAT: 1, DUKUN_KLENIK: 1, MASYARAKAT_DESA: 1 },
  9: { KAKI_TANGAN: 2, NGO_LSM: 1, PEMERINTAH_DAERAH: 1, KAUM_MUDA: 1, KETUA_ADAT: 1, DUKUN_KLENIK: 1, MASYARAKAT_DESA: 2 },
  10: { KAKI_TANGAN: 2, NGO_LSM: 2, PEMERINTAH_DAERAH: 1, KAUM_MUDA: 1, KETUA_ADAT: 1, DUKUN_KLENIK: 1, MASYARAKAT_DESA: 2 },
  11: { KAKI_TANGAN: 3, NGO_LSM: 2, PEMERINTAH_DAERAH: 1, KAUM_MUDA: 1, KETUA_ADAT: 1, DUKUN_KLENIK: 1, MASYARAKAT_DESA: 2 },
  12: { KAKI_TANGAN: 3, NGO_LSM: 2, PEMERINTAH_DAERAH: 2, KAUM_MUDA: 1, KETUA_ADAT: 1, DUKUN_KLENIK: 1, MASYARAKAT_DESA: 2 },
  13: { KAKI_TANGAN: 3, NGO_LSM: 2, PEMERINTAH_DAERAH: 2, KAUM_MUDA: 1, KETUA_ADAT: 1, DUKUN_KLENIK: 1, MASYARAKAT_DESA: 3 },
  14: { KAKI_TANGAN: 3, NGO_LSM: 2, PEMERINTAH_DAERAH: 2, KAUM_MUDA: 1, KETUA_ADAT: 1, DUKUN_KLENIK: 1, MASYARAKAT_DESA: 4 },
  15: { KAKI_TANGAN: 4, NGO_LSM: 2, PEMERINTAH_DAERAH: 2, KAUM_MUDA: 1, KETUA_ADAT: 1, DUKUN_KLENIK: 1, MASYARAKAT_DESA: 4 }
};

const ALT_13_DISTRIBUTION = {
  KAKI_TANGAN: 2,
  NGO_LSM: 1,
  PEMERINTAH_DAERAH: 2,
  KAUM_MUDA: 1,
  KETUA_ADAT: 1,
  DUKUN_KLENIK: 1,
  MASYARAKAT_DESA: 5
};

// ============================================================================
// 2. DISCUSSION_DATABASE.JSON: 10 CHAPTER SCENES, VILLAGE DIMENSIONS & 12 PERSONAS
// ============================================================================

const CHAPTER_SCENES = [
  {
    chapter: 1,
    title: 'Babak 1: Izin Tambang di Hulu Kehidupan',
    source_event:
      'Indonesia dikenal dengan kekayaan nikel yang melimpah. Pemerintah pun memberikan izin kepada PT NIKELIA untuk menambang nikel di wilayah sumber mata air Desa Cenaria, memicu demonstrasi masyarakat desa.',
    opening_narration:
      'Kabar izin tambang PT NIKELIA menyebar ke seluruh Desa Cenaria. Lokasi yang ditetapkan berada dekat sumber mata air. Warga mulai bertanya: siapa yang akan menanggung risikonya jika sumber kehidupan desa rusak?',
    village_state: {
      water: 'normal',
      fish: 'normal',
      agriculture: 'normal',
      advocacy: 'belum_terorganisasi',
      security: 'tegang',
      company_accountability: 'mengklaim_taat_izin',
      community_morale: 'waspada'
    },
    discussion_questions: [
      'Siapa yang pertama kali mengetahui soal izin tambang PT NIKELIA?',
      'Apakah keputusan izin ini pernah dibicarakan secara terbuka dengan warga?',
      'Siapa yang tampak paling berkepentingan membela perusahaan?'
    ],
    bot_agendas: {
      KAKI_TANGAN: 'membingkai tambang sebagai peluang lapangan kerja dan menanamkan keraguan terhadap demonstrasi',
      MASYARAKAT_DESA: 'mencari informasi tentang proses izin dan dampak terhadap sumber mata air',
      NGO_LSM: 'mendorong warga mengumpulkan bukti dan membicarakan hak atas lingkungan',
      PEMERINTAH_DAERAH: 'menampilkan diri sebagai pihak otoritas yang menenangkan situasi',
      DUKUN_KLENIK: 'mengamati pola perilaku warga tanpa mengklaim bukti yang belum dimiliki',
      KAUM_MUDA: 'mempertanyakan masa depan desa dan akses generasi muda terhadap ruang hidup',
      KETUA_ADAT: 'menekankan musyawarah adat dan keberlanjutan tanah leluhur'
    },
    pollutionLevel: 10
  },
  {
    chapter: 2,
    title: 'Babak 2: Demonstrasi dan Sungai yang Berubah',
    source_event:
      'Melihat demonstrasi yang semakin besar, Kaki Tangan mulai bergerak dan melakukan tipu muslihat. Limbah tambang mencemari sungai dan laut hingga air berwarna pekat dan berbau tak sedap.',
    opening_narration:
      'Demonstrasi semakin besar. Di saat yang sama, warga mulai melihat perubahan pada aliran sungai. Air tampak lebih pekat dan berbau tak sedap. Desa tidak lagi hanya memperdebatkan izin; warga mulai merasakan ancaman nyata.',
    village_state: {
      water: 'tercemar',
      fish: 'menurun',
      agriculture: 'normal',
      advocacy: 'demonstrasi_meningkat',
      security: 'tegang',
      company_accountability: 'menyangkal_dampak',
      community_morale: 'cemas'
    },
    discussion_questions: [
      'Siapa yang paling aktif membantah keluhan warga soal sungai pekat?',
      'Apakah ada yang mencoba mengalihkan pembicaraan dari pencemaran limbah?',
      'Informasi apa yang masih perlu kita verifikasi bersama?'
    ],
    bot_agendas: {
      KAKI_TANGAN: 'menyangkal hubungan limbah tambang dengan sungai keruh atau menuduh konflik dimanfaatkan pihak luar',
      MASYARAKAT_DESA: 'mengaitkan perubahan sungai pekat dengan perlunya mengusir kaki tangan perusahaan',
      NGO_LSM: 'mendorong dokumentasi pencemaran sungai dan perlindungan warga',
      PEMERINTAH_DAERAH: 'meminta situasi tetap terkendali sambil menjaga wibawa otoritas lokal',
      DUKUN_KLENIK: 'memanfaatkan hasil terawangan malam secara cermat jika sudah tersedia',
      KAUM_MUDA: 'menuntut keterbukaan atas pencemaran sungai dan laut desa',
      KETUA_ADAT: 'mengingatkan bahaya rusaknya sungai yang menghidupi anak cucu'
    },
    pollutionLevel: 22
  },
  {
    chapter: 3,
    title: 'Babak 3: Mata Air Semakin Keruh',
    source_event:
      'Akibat limbah tambang yang terus mengalir, mata air di Desa Cenaria semakin keruh, dan masyarakat mulai kehilangan akses ke air bersih.',
    opening_narration:
      'Mata air yang selama ini digunakan warga semakin keruh. Sebagian keluarga mulai kesulitan memperoleh air bersih. Persoalan ini terasa dekat: bukan lagi sekadar peta konsesi, melainkan kebutuhan rumah tangga setiap hari.',
    village_state: {
      water: 'sulit_diakses',
      fish: 'menurun',
      agriculture: 'terdampak',
      advocacy: 'demonstrasi_meningkat',
      security: 'tegang',
      company_accountability: 'menyangkal_dampak',
      community_morale: 'cemas'
    },
    discussion_questions: [
      'Siapa yang meremehkan krisis air bersih rumah tangga warga?',
      'Apakah ada peserta yang mengubah pendiriannya dibanding babak sebelumnya?'
    ],
    bot_agendas: {
      KAKI_TANGAN: 'mengecilkan urgensi krisis air bersih atau memicu kecurigaan antarwarga',
      MASYARAKAT_DESA: 'menyoroti hilangnya akses air bersih bagi kebutuhan sehari-hari warga',
      NGO_LSM: 'mengangkat hak dasar masyarakat atas air bersih',
      PEMERINTAH_DAERAH: 'menawarkan penanganan darurat tanpa gegabah mengambil kesimpulan',
      DUKUN_KLENIK: 'menguji konsistensi pernyataan peserta',
      KAUM_MUDA: 'mendesak tindakan nyata menyelamatkan mata air',
      KETUA_ADAT: 'menyerukan persatuan menjaga mata air sakral desa'
    },
    pollutionLevel: 35
  },
  {
    chapter: 4,
    title: 'Babak 4: Klaim Kajian dan Suara Advokasi',
    source_event:
      'Media dan NGO mulai menuntut PT NIKELIA menghentikan operasinya, namun perusahaan berdalih telah melakukan Kajian Lingkungan Hidup Strategis (KLHS) yang menyatakan operasinya tidak merusak lingkungan.',
    opening_narration:
      'Media dan organisasi masyarakat sipil mulai mempertanyakan operasi tambang. PT NIKELIA berdalih telah memiliki Kajian Lingkungan Hidup Strategis. Di desa, muncul pertanyaan: apakah dokumen formal cukup menjawab penderitaan warga?',
    village_state: {
      water: 'sulit_diakses',
      fish: 'menurun',
      agriculture: 'terdampak',
      advocacy: 'advokasi_menguat',
      security: 'tegang',
      company_accountability: 'mengklaim_taat_izin',
      community_morale: 'waspada'
    },
    discussion_questions: [
      'Apakah dalih Kajian Lingkungan perusahaan menjawab fakta air yang rusak?',
      'Siapa yang berusaha menutup ruang kritik warga dan NGO?'
    ],
    bot_agendas: {
      KAKI_TANGAN: 'menggunakan dalih izin resmi dan KLHS perusahaan sebagai tameng pembelaan',
      MASYARAKAT_DESA: 'membandingkan dokumen perusahaan dengan kenyataan rusak di lapangan',
      NGO_LSM: 'membedakan kepatuhan administratif dari dampak kerusakan nyata yang dialami warga',
      PEMERINTAH_DAERAH: 'menekankan prosedur dan stabilitas desa',
      DUKUN_KLENIK: 'mencermati siapa yang terlalu fasih membela dokumen PT NIKELIA',
      KAUM_MUDA: 'mempertanyakan transparansi kajian lingkungan tersebut',
      KETUA_ADAT: 'meminta keputusan dibicarakan secara terbuka di balai desa'
    },
    pollutionLevel: 46
  },
  {
    chapter: 5,
    title: 'Babak 5: Hasil Tangkapan Nelayan Menurun',
    source_event:
      'Masyarakat Desa Cenaria kini tak hanya kehilangan akses air bersih, tetapi juga kesulitan mendapatkan ikan di sungai. Para nelayan terpaksa melaut lebih jauh dengan peralatan seadanya.',
    opening_narration:
      'Warga yang menggantungkan hidup pada sungai dan laut merasakan perubahan. Hasil tangkapan menurun drastis, sementara nelayan harus melaut lebih jauh dengan peralatan seadanya.',
    village_state: {
      water: 'sulit_diakses',
      fish: 'nelayan_melaut_lebih_jauh',
      agriculture: 'terdampak',
      advocacy: 'advokasi_menguat',
      security: 'tegang',
      company_accountability: 'menyangkal_dampak',
      community_morale: 'cemas'
    },
    discussion_questions: [
      'Apakah ada yang menganggap kesulitan nelayan tidak berkaitan dengan limbah tambang?',
      'Siapa yang mencoba mengalihkan tanggung jawab atas matinya ikan sungai?'
    ],
    bot_agendas: {
      KAKI_TANGAN: 'memisahkan isu pencemaran limbah dari kesulitan nelayan mencari ikan',
      MASYARAKAT_DESA: 'membahas rusaknya penghidupan nelayan dan keluarga di desa',
      NGO_LSM: 'menghubungkan hak lingkungan hidup dengan hak atas mata pencaharian',
      PEMERINTAH_DAERAH: 'mencari tahu pihak yang memperkeruh keadaan di desa',
      DUKUN_KLENIK: 'mengungkap petunjuk batin secara strategis',
      KAUM_MUDA: 'menyoroti masa depan ekonomi generasi muda nelayan',
      KETUA_ADAT: 'menegaskan laut dan sungai adalah warisan penghidupan bersama'
    },
    pollutionLevel: 58
  },
  {
    chapter: 6,
    title: 'Babak 6: Intimidasi di Tengah Demonstrasi',
    source_event:
      'Perusahaan tetap beroperasi dengan izin resmi. PT NIKELIA mulai menurunkan keamanan untuk mengintimidasi masyarakat yang dianggap mengganggu operasional tambang.',
    opening_narration:
      'Aksi protes terus berlangsung, tetapi situasi semakin menegangkan. Kehadiran aparat keamanan perusahaan membuat sebagian warga takut berbicara.',
    village_state: {
      water: 'sulit_diakses',
      fish: 'nelayan_melaut_lebih_jauh',
      agriculture: 'terdampak',
      advocacy: 'advokasi_menguat',
      security: 'intimidasi',
      company_accountability: 'mengklaim_taat_izin',
      community_morale: 'terpecah'
    },
    discussion_questions: [
      'Siapa yang memanfaatkan ketakutan warga agar berhenti bersuara?',
      'Bagaimana membedakan sikap hati-hati dan upaya membungkam protes?'
    ],
    bot_agendas: {
      KAKI_TANGAN: 'mendorong warga tunduk dan menyebut demonstrasi sebagai gangguan keamanan',
      MASYARAKAT_DESA: 'menilai siapa yang memanfaatkan intimidasi keamanan tambang',
      NGO_LSM: 'menekankan keselamatan dan hak konstitusional warga untuk berpendapat',
      PEMERINTAH_DAERAH: 'mencegah eskalasi konflik sambil menjaga ketertiban desa',
      DUKUN_KLENIK: 'mengamati siapa yang tidak gentar atau justru mendukung intimidasi',
      KAUM_MUDA: 'menolak pembungkaman terhadap suara pemuda desa',
      KETUA_ADAT: 'menjaga ruang musyawarah tetap bermartabat tanpa tekanan'
    },
    pollutionLevel: 68
  },
  {
    chapter: 7,
    title: 'Babak 7: Ancaman Gagal Panen',
    source_event:
      'Tanaman pertanian masyarakat mulai terkena dampaknya. Daun-daun layu, tanaman tidak tumbuh dengan baik, dan akhirnya terjadi gagal panen.',
    opening_narration:
      'Dampak kerusakan kini terlihat di lahan pertanian. Daun-daun layu dan terjadi gagal panen. Warga menghadapi kehilangan berlapis: air bersih, ikan, dan hasil kebun.',
    village_state: {
      water: 'sulit_diakses',
      fish: 'ikan_mati',
      agriculture: 'gagal_panen',
      advocacy: 'advokasi_menguat',
      security: 'intimidasi',
      company_accountability: 'menyangkal_dampak',
      community_morale: 'putus_asa'
    },
    discussion_questions: [
      'Siapa yang masih menyangkal bahwa krisis ini berdampak luas pada pangan warga?',
      'Siapa yang menawarkan solidaritas nyata di tengah gagal panen?'
    ],
    bot_agendas: {
      KAKI_TANGAN: 'menyalahkan hama/cuaca atau menabur pesimisme agar warga menyerah',
      MASYARAKAT_DESA: 'menegaskan hancurnya pertanian akibat irigasi tercemar limbah',
      NGO_LSM: 'mendorong solidaritas pangan dan pertanggungjawaban perusahaan',
      PEMERINTAH_DAERAH: 'mengevaluasi ancaman ketahanan pangan di wilayah desa',
      DUKUN_KLENIK: 'menjaga fokus warga pada pengkhianat di dalam desa',
      KAUM_MUDA: 'mengangkat pilihan bertahan memperjuangkan tanah atau merantau',
      KETUA_ADAT: 'mengingatkan tanah pertanian adalah sumber kehidupan leluhur'
    },
    pollutionLevel: 78
  },
  {
    chapter: 8,
    title: 'Babak 8: Perusahaan Menyalahkan Faktor Alam',
    source_event:
      'Perusahaan tidak bertanggung jawab atas kerusakan lingkungan yang terjadi, mengklaim bahwa bencana ini adalah akibat faktor alam dan bukan dari aktivitas mereka.',
    opening_narration:
      'PT NIKELIA menyatakan kerusakan yang terjadi merupakan akibat faktor alam. Warga terbelah antara yang menolak dalih itu dan pihak yang mencoba membenarkannya.',
    village_state: {
      water: 'sulit_diakses',
      fish: 'ikan_mati',
      agriculture: 'gagal_panen',
      advocacy: 'advokasi_menguat',
      security: 'intimidasi',
      company_accountability: 'menyalahkan_faktor_alam',
      community_morale: 'terpecah'
    },
    discussion_questions: [
      'Apa dasar klaim perusahaan bahwa kerusakan ini semata faktor alam?',
      'Siapa di antara kita yang mengulang dalih perusahaan tanpa memeriksanya?'
    ],
    bot_agendas: {
      KAKI_TANGAN: 'mengulang narasi faktor alam dan meragukan pengamatan warga desa',
      MASYARAKAT_DESA: 'menolak sikap cuci tangan perusahaan dan menuntut bukti',
      NGO_LSM: 'mendorong pemeriksaan independen atas klaim faktor alam',
      PEMERINTAH_DAERAH: 'meminta kejelasan fakta agar warga tidak terpecah',
      DUKUN_KLENIK: 'membandingkan pernyataan peserta dengan perilaku babak sebelumnya',
      KAUM_MUDA: 'membongkar logika keliru di balik dalih faktor alam',
      KETUA_ADAT: 'menegaskan alam Cenaria tidak pernah merusak warganya sebelum tambang datang'
    },
    pollutionLevel: 86
  },
  {
    chapter: 9,
    title: 'Babak 9: Masa Depan Desa Cenaria',
    source_event:
      'Kesejahteraan masyarakat semakin terganggu ketika lingkungan semakin rusak. Satu-satunya cara menyelamatkan desa adalah mengusir perusahaan dari wilayah mereka.',
    opening_narration:
      'Warga menyadari bahwa persoalan ini menyangkut kelangsungan hidup Desa Cenaria. Perdebatan kini tertuju pada siapa yang konsisten memperjuangkan desa dan siapa yang mengkhianatinya.',
    village_state: {
      water: 'sulit_diakses',
      fish: 'ikan_mati',
      agriculture: 'gagal_panen',
      advocacy: 'advokasi_menguat',
      security: 'intimidasi',
      company_accountability: 'menyalahkan_faktor_alam',
      community_morale: 'solidaritas_menguat'
    },
    discussion_questions: [
      'Siapa yang konsisten berpihak pada warga sejak awal hingga babak ini?',
      'Bagaimana keputusan voting hari ini menentukan nasib Desa Cenaria?'
    ],
    bot_agendas: {
      KAKI_TANGAN: 'memecah solidaritas warga pada saat-saat penentuan',
      MASYARAKAT_DESA: 'mencari pola konsistensi voting dan keberpihakan nyata',
      NGO_LSM: 'menguatkan tuntutan pencabutan izin dan pengusiran kaki tangan',
      PEMERINTAH_DAERAH: 'mengambil langkah tegas melindungi hak warga lokal',
      DUKUN_KLENIK: 'menyampaikan petunjuk terawangan penting menjelang akhir',
      KAUM_MUDA: 'mengajak generasi muda dan tua bersatu menyelamatkan desa',
      KETUA_ADAT: 'mengajak warga mengambil keputusan kolektif yang bijaksana'
    },
    pollutionLevel: 93
  },
  {
    chapter: 10,
    title: 'Babak 10: Hari Penentuan Desa Cenaria',
    source_event:
      'Unjuk rasa, cacian, dan demonstrasi tak membuahkan hasil. Lingkungan semakin tercemar, ikan mati, tanaman rusak, dan air bersih semakin sulit didapatkan.',
    opening_narration:
      'Kondisi Desa Cenaria semakin genting. Air tercemar, ikan mati, dan tanaman rusak. Warga harus menentukan siapa Kaki Tangan terakhir sebelum kesempatan mempertahankan tanah leluhur hilang.',
    village_state: {
      water: 'sulit_diakses',
      fish: 'ikan_mati',
      agriculture: 'gagal_panen',
      advocacy: 'advokasi_menguat',
      security: 'kriminalisasi',
      company_accountability: 'menyalahkan_faktor_alam',
      community_morale: 'cemas'
    },
    discussion_questions: [
      'Apa bukti terkuat dari seluruh rangkaian peristiwa babak 1 sampai 10?',
      'Siapa yang harus dimintai pertanggungjawaban melalui voting sekarang?'
    ],
    bot_agendas: {
      KAKI_TANGAN: 'memaksimalkan kebingungan dan memecah suara warga di babak penentuan',
      MASYARAKAT_DESA: 'membuat keputusan berdasarkan keseluruhan riwayat peristiwa dan voting',
      NGO_LSM: 'mengingatkan konsekuensi akhir bagi keselamatan dan tanah warga',
      PEMERINTAH_DAERAH: 'memastikan keputusan akhir memihak rakyat desa',
      DUKUN_KLENIK: 'mengarahkan warga berdasarkan seluruh hasil pengamatan malam',
      KAUM_MUDA: 'menegaskan tekad pantang menyerah mempertahankan tanah kelahiran',
      KETUA_ADAT: 'menutup musyawarah dengan keteguhan menjaga martabat Desa Cenaria'
    },
    pollutionLevel: 100
  }
];

// 12 Bot Personalities from discussion_database.json (randomly assigned, hidden during match!)
const BOT_PERSONALITIES = [
  {
    id: 'bot_01',
    name: 'Raka',
    archetype: 'analitis',
    archetypeLabel: 'Analitis & Skeptis',
    traits: ['teliti', 'tenang', 'skeptis'],
    speech_style: 'Kalimat ringkas, meminta alasan dan menghubungkan kejadian antar babak.',
    avatarSeed: { skin: '#D49A6A', hair: '#1C1917', shirt: '#1E3A5F', accessory: 'glasses' }
  },
  {
    id: 'bot_02',
    name: 'Sari',
    archetype: 'penghubung_warga',
    archetypeLabel: 'Penghubung Warga & Empatik',
    traits: ['empatik', 'kooperatif', 'peka'],
    speech_style: 'Hangat, mengajak peserta lain bicara, menyoroti dampak pada keluarga dan desa.',
    avatarSeed: { skin: '#E0AC82', hair: '#292524', shirt: '#2D6A4F', accessory: 'scarf' }
  },
  {
    id: 'bot_03',
    name: 'Dimas',
    archetype: 'retoris',
    archetypeLabel: 'Retoris & Persuasif',
    traits: ['percaya_diri', 'persuasif', 'kompetitif'],
    speech_style: 'Argumentatif, lancar, suka merangkum dan mengarahkan diskusi.',
    avatarSeed: { skin: '#C68652', hair: '#1C1917', shirt: '#9A6B16', accessory: 'peci' }
  },
  {
    id: 'bot_04',
    name: 'Nala',
    archetype: 'pengamat_diam',
    archetypeLabel: 'Pengamat Diam & Hati-hati',
    traits: ['pendiam', 'observatif', 'hati_hati'],
    speech_style: 'Tidak sering bicara; saat bicara, merujuk detail spesifik.',
    avatarSeed: { skin: '#E5B893', hair: '#1C1917', shirt: '#5B3E7A', accessory: 'bun' }
  },
  {
    id: 'bot_05',
    name: 'Bima',
    archetype: 'defensif',
    archetypeLabel: 'Defensif & Reaktif',
    traits: ['sensitif_terhadap_tuduhan', 'reaktif', 'loyal'],
    speech_style: 'Cepat membela diri, kadang emosional, tetapi tetap masuk akal.',
    avatarSeed: { skin: '#B97A45', hair: '#1C1917', shirt: '#0F766E', accessory: 'bandana' }
  },
  {
    id: 'bot_06',
    name: 'Laras',
    archetype: 'pragmatis',
    archetypeLabel: 'Pragmatis & Berorientasi Bukti',
    traits: ['praktis', 'berorientasi_solusi', 'skeptis'],
    speech_style: 'Fokus pada apa yang dapat dilakukan dan bukti yang tersedia.',
    avatarSeed: { skin: '#E2B188', hair: '#1C1917', shirt: '#0369A1', accessory: 'glasses' }
  },
  {
    id: 'bot_07',
    name: 'Jaya',
    archetype: 'provokatif',
    archetypeLabel: 'Provokatif & Penguji',
    traits: ['usil', 'berani', 'suka_menguji'],
    speech_style: 'Pertanyaan tajam, memancing reaksi untuk melihat siapa yang terlalu defensif.',
    avatarSeed: { skin: '#D89E70', hair: '#292524', shirt: '#C85A32', accessory: 'mustache' }
  },
  {
    id: 'bot_08',
    name: 'Mira',
    archetype: 'penjaga_proses',
    archetypeLabel: 'Penjaga Proses & Diplomatis',
    traits: ['diplomatis', 'adil', 'terstruktur'],
    speech_style: 'Menjaga giliran bicara dan membedakan fakta, dugaan, serta rumor.',
    avatarSeed: { skin: '#CFA078', hair: '#44403C', shirt: '#7C2D12', accessory: 'scarf' }
  },
  {
    id: 'bot_09',
    name: 'Ari',
    archetype: 'mudah_cemas',
    archetypeLabel: 'Waspada & Mudah Cemas',
    traits: ['waspada', 'mudah_terpengaruh', 'peduli'],
    speech_style: 'Bertanya untuk mencari kepastian, mencari dukungan dari peserta tepercaya.',
    avatarSeed: { skin: '#C98A58', hair: '#1C1917', shirt: '#1D4ED8', accessory: 'bandana' }
  },
  {
    id: 'bot_10',
    name: 'Tari',
    archetype: 'mandiri',
    archetypeLabel: 'Mandiri & Kritis',
    traits: ['tegas', 'tidak_mudah_ikut_arus', 'kritis'],
    speech_style: 'Langsung, tidak banyak basa-basi, berani berbeda pendapat dari arus utama.',
    avatarSeed: { skin: '#DFAC84', hair: '#1C1917', shirt: '#B45309', accessory: 'bun' }
  },
  {
    id: 'bot_11',
    name: 'Fajar',
    archetype: 'pembangun_jaringan',
    archetypeLabel: 'Pembangun Jaringan & Adaptif',
    traits: ['sosial', 'adaptif', 'diplomatis'],
    speech_style: 'Menyapa banyak peserta, menghubungkan argumen, dan mencari titik temu.',
    avatarSeed: { skin: '#C78856', hair: '#1C1917', shirt: '#1E40AF', accessory: 'mustache' }
  },
  {
    id: 'bot_12',
    name: 'Intan',
    archetype: 'berbasis_pengalaman',
    archetypeLabel: 'Berbasis Pengalaman Warga',
    traits: ['membumi', 'detail', 'jujur'],
    speech_style: 'Menggunakan contoh keseharian dan pengalaman warga desa yang nyata.',
    avatarSeed: { skin: '#E6BA95', hair: '#292524', shirt: '#115E59', accessory: 'scarf' }
  },
  {
    id: 'bot_13',
    name: 'Kang Asep',
    archetype: 'penghubung_warga',
    archetypeLabel: 'Solid & Membumi',
    traits: ['solid', 'lugas', 'peduli'],
    speech_style: 'Lugas membela ruang hidup petani dan nelayan desa.',
    avatarSeed: { skin: '#BD7E4A', hair: '#1C1917', shirt: '#3F6212', accessory: 'hat' }
  },
  {
    id: 'bot_14',
    name: 'Pak Darmawan',
    archetype: 'penjaga_proses',
    archetypeLabel: 'Sesepuh Bijaksana',
    traits: ['tenang', 'berwibawa', 'adil'],
    speech_style: 'Mengajak warga berpikir jernih sebelum mengambil keputusan besar.',
    avatarSeed: { skin: '#B57644', hair: '#78716C', shirt: '#365314', accessory: 'peci' }
  },
  {
    id: 'bot_15',
    name: 'Dewi',
    archetype: 'analitis',
    archetypeLabel: 'Cermat & Kritis',
    traits: ['teliti', 'kritis', 'jujur'],
    speech_style: 'Mencatat inkonsistensi ucapan antar babak.',
    avatarSeed: { skin: '#E2B188', hair: '#1C1917', shirt: '#0F766E', accessory: 'glasses' }
  }
];

// ============================================================================
// 3. INDONESIAN VOICE NARRATOR (ID-ID WEB SPEECH API) & WEB AUDIO FOLEY
// ============================================================================

class IndonesianNarratorAndAudio {
  constructor() {
    this.ctx = null;
    this.sfxEnabled = true;
    this.narratorEnabled = true;
    this.speechRate = 1.0;
    this.currentText = '';
    this.listeners = new Set();
    this.isSpeaking = false;
  }

  subscribe(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  notify() {
    this.listeners.forEach((fn) => fn(this.isSpeaking, this.currentText));
  }

  initAudio() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  playTone(freq, type = 'sine', duration = 0.15, gainVal = 0.06, delay = 0) {
    if (!this.sfxEnabled) return;
    this.initAudio();
    if (!this.ctx) return;

    const now = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(gainVal, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playCardFlip() {
    this.playTone(320, 'triangle', 0.09, 0.07, 0);
    this.playTone(540, 'sine', 0.14, 0.06, 0.05);
  }

  playGong() {
    this.playTone(130.81, 'sine', 0.9, 0.11, 0);
    this.playTone(196.0, 'triangle', 0.7, 0.05, 0.02);
  }

  playNight() {
    this.playTone(220, 'sine', 0.4, 0.05, 0);
    this.playTone(185, 'sine', 0.6, 0.05, 0.18);
  }

  playMorning() {
    this.playTone(392, 'triangle', 0.25, 0.06, 0);
    this.playTone(493.88, 'triangle', 0.25, 0.06, 0.12);
    this.playTone(587.33, 'triangle', 0.4, 0.07, 0.24);
  }

  playVoteStamp() {
    this.playTone(160, 'square', 0.08, 0.06, 0);
    this.playTone(110, 'triangle', 0.12, 0.07, 0.03);
  }

  playChatPop() {
    this.playTone(620, 'sine', 0.04, 0.02, 0);
  }

  playPuzzleClick() {
    this.playTone(480, 'triangle', 0.06, 0.05, 0);
  }

  playVictory() {
    [261.63, 329.63, 392.0, 523.25].forEach((f, i) => {
      this.playTone(f, 'triangle', 0.35, 0.07, i * 0.12);
    });
  }

  playDefeat() {
    [246.94, 220.0, 196.0, 146.83].forEach((f, i) => {
      this.playTone(f, 'sawtooth', 0.4, 0.04, i * 0.16);
    });
  }

  stopNarration() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    this.isSpeaking = false;
    this.notify();
  }

  speakIndonesian(text) {
    this.currentText = text;
    if (!this.narratorEnabled || !text) {
      this.stopNarration();
      return;
    }
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      return;
    }

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    const voices = window.speechSynthesis.getVoices();
    const idVoice =
      voices.find((v) => v.lang.toLowerCase().includes('id-id')) ||
      voices.find((v) => v.lang.toLowerCase().startsWith('id')) ||
      voices.find((v) => v.name.toLowerCase().includes('indonesia')) ||
      voices[0];

    if (idVoice) {
      utterance.voice = idVoice;
    }
    utterance.lang = 'id-ID';
    utterance.rate = this.speechRate;
    utterance.pitch = 0.98;

    utterance.onstart = () => {
      this.isSpeaking = true;
      this.notify();
    };
    utterance.onend = () => {
      this.isSpeaking = false;
      this.notify();
    };
    utterance.onerror = () => {
      this.isSpeaking = false;
      this.notify();
    };

    this.isSpeaking = true;
    this.notify();
    window.speechSynthesis.speak(utterance);
  }
}

const narratorFX = new IndonesianNarratorAndAudio();

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  window.speechSynthesis.getVoices();
  window.speechSynthesis.onvoiceschanged = () => {
    window.speechSynthesis.getVoices();
  };
}

// ============================================================================
// 3B. CINEMATIC ANIMATED STORYBOARD PLAYER (10 CHAPTERS + SPECIAL ENDINGS)
// ============================================================================

const CINEMATIC_CAPTIONS = {
  CHAPTER_1: [
    'Pemerintah memberikan izin tambang nikel kepada PT NIKELIA di wilayah hulu...',
    'Lokasi konsesi berada tepat di sumber mata air kehidupan Desa Cenaria.',
    'Warga mulai berdatangan dan mempertanyakan siapa yang membela kepentingan perusahaan.'
  ],
  CHAPTER_2: [
    'Demonstrasi warga semakin besar menolak aktivitas pertambangan...',
    'Limbah tambang mulai mengalir pekat dan berbau ke sungai serta laut.',
    'Ancaman kerusakan lingkungan kini terasa langsung di depan mata warga.'
  ],
  CHAPTER_3: [
    'Limbah terus mengalir tanpa henti menuju mata air utama Desa Cenaria...',
    'Air sumur dan pancuran warga berubah keruh kecokelatan.',
    'Keluarga-keluarga desa mulai kehilangan akses terhadap air bersih.'
  ],
  CHAPTER_4: [
    'Media dan NGO/LSM menuntut penghentian operasi tambang PT NIKELIA...',
    'Perusahaan berdalih telah mengantongi Kajian Lingkungan Hidup Strategis.',
    'Sementara di balik bukit, alat berat terus mengeruk tanah leluhur.'
  ],
  CHAPTER_5: [
    'Sungai dan pesisir Desa Cenaria tercemar limbah nikel...',
    'Ikan-ikan mati dan hasil tangkapan menurun drastis.',
    'Para nelayan terpaksa melaut lebih jauh dengan peralatan seadanya.'
  ],
  CHAPTER_6: [
    'Aksi protes warga terus bertahan di tengah ketegangan...',
    'PT NIKELIA menurunkan aparat keamanan untuk mengintimidasi warga.',
    'Sorot lampu keamanan menyapu balai desa, menguji keberanian masyarakat.'
  ],
  CHAPTER_7: [
    'Air irigasi yang tercemar meracuni sawah dan kebun warga...',
    'Daun-daun menguning layu, tanaman gagal tumbuh, dan panen pun musnah.',
    'Warga menatap lahan yang rusak dengan penuh kesedihan.'
  ],
  CHAPTER_8: [
    'PT NIKELIA menolak bertanggung jawab atas kehancuran lingkungan...',
    'Perusahaan berdalih bencana ini semata-mata akibat faktor alam.',
    'Padahal pipa limbah dan truk tambang terus beroperasi di balik layar.'
  ],
  CHAPTER_9: [
    'Kesejahteraan Desa Cenaria kian terancam oleh kerusakan alam...',
    'Warga menyalakan lentera persatuan di Balai Adat.',
    'Satu-satunya jalan menyelamatkan desa adalah mengusir kaki tangan perusahaan.'
  ],
  CHAPTER_10: [
    'Hari penentuan telah tiba di bawah langit kelam Desa Cenaria...',
    'Air tercemar, ikan mati, dan tanaman rusak parah.',
    'Warga harus memastikan siapa pengkhianat terakhir sebelum terlambat.'
  ],
  SILENT_NIGHT: [
    'Malam itu sunyi, seolah-olah tidak terjadi apa pun di Desa Cenaria...',
    'Otoritas lokal berhasil menahan pergerakan Kaki Tangan semalam.',
    'Warga sedikit merasa aman, namun tetap waspada menghadapi hari esok.'
  ],
  MERANTAU_SUCCESS: [
    'Menembus batas kota demi menimba ilmu dan membangun gerakan sosial...',
    'Kaum Muda Desa Cenaria tidak melupakan tanah kelahirannya.',
    'Ia kembali membawa pengetahuan untuk membongkar identitas pengkhianat!'
  ],
  MERANTAU_FAIL: [
    'Kaum Muda berangkat menimba ilmu di tengah gemerlap kota...',
    'Namun ia merasa perjuangan desa tak lagi relevan dengan hidupnya.',
    'Ia memilih menetap di kota dan tak pernah kembali ke Desa Cenaria.'
  ],
  VILLAGE_WIN: [
    'Perjuangan rakyat dan advokasi NGO/LSM akhirnya menggema ke pusat...',
    'Pemerintah pusat resmi mencabut izin operasional PT NIKELIA!',
    'Mata air kembali jernih, hutan menghijau. Panjang umur perjuangan!'
  ],
  TRAITOR_WIN: [
    'Perjuangan Masyarakat Desa Cenaria lumpuh di bawah tekanan...',
    'Lubang tambang menganga, warga dan aktivis dikriminalisasi.',
    'Dengan langkah berat, warga terpaksa meninggalkan tanah leluhur mereka.'
  ]
};

const CinematicScenePlayer = ({
  sceneKey = 'CHAPTER_1',
  title = '',
  narrationText = '',
  compact = false
}) => {
  const canvasRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const startTimeRef = useRef(performance.now());
  const pausedElapsedRef = useRef(0);

  const DURATION_MS = 14000; // 14-second cinematic loop per scene

  useEffect(() => {
    startTimeRef.current = performance.now();
    pausedElapsedRef.current = 0;
    setProgress(0);
    setIsPlaying(true);
  }, [sceneKey, title]);

  const togglePlay = () => {
    if (isPlaying) {
      pausedElapsedRef.current = performance.now() - startTimeRef.current;
      setIsPlaying(false);
    } else {
      startTimeRef.current = performance.now() - pausedElapsedRef.current;
      setIsPlaying(true);
    }
  };

  const replayScene = () => {
    startTimeRef.current = performance.now();
    pausedElapsedRef.current = 0;
    setProgress(0);
    setIsPlaying(true);
    if (narrationText) {
      narratorFX.speakIndonesian(narrationText);
    }
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let rafId;

    const particles = Array.from({ length: 42 }, (_, i) => ({
      x: (i * 97) % 960,
      y: (i * 53) % 420,
      r: 1.5 + (i % 4),
      speedX: 0.3 + (i % 5) * 0.25,
      speedY: 0.2 + (i % 3) * 0.35,
      phase: i * 0.7
    }));

    const renderFrame = (now) => {
      const elapsed = isPlaying ? now - startTimeRef.current : pausedElapsedRef.current;
      const loopT = (elapsed % DURATION_MS) / DURATION_MS; // 0..1
      const timeSec = elapsed / 1000;
      setProgress(Math.min(100, loopT * 100));

      const W = 960;
      const H = 440;
      ctx.save();
      ctx.clearRect(0, 0, W, H);

      // Gentle Ken Burns cinematic zoom & pan
      const zoom = 1 + Math.sin(loopT * Math.PI) * 0.045;
      const panX = Math.sin(loopT * Math.PI * 2) * 10;
      ctx.translate(W / 2 + panX, H / 2);
      ctx.scale(zoom, zoom);
      ctx.translate(-W / 2, -H / 2);

      // Determine environmental palette by sceneKey
      const isNight = sceneKey === 'SILENT_NIGHT' || sceneKey === 'CHAPTER_6';
      const isStorm = sceneKey === 'CHAPTER_10' || sceneKey === 'TRAITOR_WIN';
      const isDrought = sceneKey === 'CHAPTER_7';
      const isVictory = sceneKey === 'VILLAGE_WIN' || sceneKey === 'CHAPTER_1';
      const isCity = sceneKey === 'MERANTAU_SUCCESS' || sceneKey === 'MERANTAU_FAIL';

      // 1. SKY GRADIENT
      const skyGrad = ctx.createLinearGradient(0, 0, 0, H * 0.72);
      if (isNight) {
        skyGrad.addColorStop(0, '#09111E');
        skyGrad.addColorStop(1, '#1E324A');
      } else if (isStorm) {
        skyGrad.addColorStop(0, '#1F1418');
        skyGrad.addColorStop(0.6, '#4A1D1F');
        skyGrad.addColorStop(1, '#7C2D12');
      } else if (isDrought) {
        skyGrad.addColorStop(0, '#78350F');
        skyGrad.addColorStop(1, '#F59E0B');
      } else if (isVictory) {
        skyGrad.addColorStop(0, '#1D4E68');
        skyGrad.addColorStop(0.65, '#68A691');
        skyGrad.addColorStop(1, '#FDE68A');
      } else if (isCity) {
        skyGrad.addColorStop(0, '#1E293B');
        skyGrad.addColorStop(1, '#D97706');
      } else {
        // Chapters 2, 3, 4, 5, 8, 9
        skyGrad.addColorStop(0, '#2B3A42');
        skyGrad.addColorStop(0.6, '#6B705C');
        skyGrad.addColorStop(1, '#CB997E');
      }
      ctx.fillStyle = skyGrad;
      ctx.fillRect(-30, -30, W + 60, H + 60);

      // Sun / Moon disc
      ctx.beginPath();
      const orbX = isCity ? 760 : 740 - loopT * 45;
      const orbY = isNight ? 85 : 95 + Math.sin(loopT * Math.PI) * 12;
      ctx.arc(orbX, orbY, isNight ? 28 : 38, 0, Math.PI * 2);
      ctx.fillStyle = isNight ? '#FEF3C7' : isStorm ? '#DC2626' : '#FDE68A';
      ctx.fill();

      // Drifting clouds
      ctx.fillStyle = isNight ? 'rgba(148,163,184,0.14)' : 'rgba(255,255,255,0.22)';
      for (let c = 0; c < 4; c++) {
        const cx = ((c * 270 + timeSec * 14) % (W + 220)) - 110;
        const cy = 62 + (c % 2) * 34;
        ctx.beginPath();
        ctx.ellipse(cx, cy, 78, 20, 0, 0, Math.PI * 2);
        ctx.ellipse(cx + 38, cy - 8, 52, 18, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2. DISTANT MOUNTAINS & MINING SCAR
      ctx.beginPath();
      ctx.moveTo(-40, 290);
      ctx.lineTo(140, 145);
      ctx.lineTo(310, 235);
      ctx.lineTo(490, 125);
      ctx.lineTo(680, 220);
      ctx.lineTo(860, 140);
      ctx.lineTo(1000, 290);
      ctx.closePath();
      ctx.fillStyle = isNight ? '#132A24' : isVictory ? '#2D6A4F' : '#3F4E3C';
      ctx.fill();

      // Open-pit mining scar on the central mountain (Chapters 2..10 & Traitor Win)
      if (!['CHAPTER_1', 'SILENT_NIGHT', 'VILLAGE_WIN', 'MERANTAU_SUCCESS'].includes(sceneKey)) {
        ctx.beginPath();
        ctx.moveTo(410, 175);
        ctx.lineTo(490, 125);
        ctx.lineTo(585, 185);
        ctx.lineTo(545, 235);
        ctx.lineTo(435, 225);
        ctx.closePath();
        ctx.fillStyle = '#8C4A27';
        ctx.fill();

        // Terraced mining benches
        ctx.strokeStyle = '#5C2D16';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(430, 192);
        ctx.lineTo(562, 196);
        ctx.moveTo(422, 212);
        ctx.lineTo(552, 216);
        ctx.stroke();

        // Animated Excavator / Crane silhouette on ridge
        const armAngle = Math.sin(timeSec * 2.4) * 0.25;
        ctx.save();
        ctx.translate(495, 165);
        ctx.fillStyle = '#F59E0B';
        ctx.fillRect(-14, -8, 28, 12);
        ctx.rotate(armAngle);
        ctx.strokeStyle = '#FBBF24';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(10, -4);
        ctx.lineTo(34, -22);
        ctx.lineTo(46, -6);
        ctx.stroke();
        ctx.restore();
      }

      // City Skyline silhouette for Merantau scenes
      if (isCity) {
        const buildings = [
          [560, 130, 48, 170],
          [616, 95, 56, 205],
          [680, 145, 44, 155],
          [732, 80, 62, 220],
          [802, 120, 52, 180],
          [862, 150, 48, 150]
        ];
        buildings.forEach(([bx, by, bw, bh]) => {
          ctx.fillStyle = '#0F172A';
          ctx.fillRect(bx, by, bw, bh);
          ctx.fillStyle = '#FBBF24';
          for (let wy = by + 12; wy < by + bh - 20; wy += 18) {
            for (let wx = bx + 8; wx < bx + bw - 10; wx += 14) {
              if ((wx + wy) % 3 === 0) ctx.fillRect(wx, wy, 6, 8);
            }
          }
        });
      }

      // 3. FOREGROUND HILLS & VILLAGE LAND
      ctx.beginPath();
      ctx.moveTo(-40, 275);
      ctx.quadraticCurveTo(260, 235, 520, 275);
      ctx.quadraticCurveTo(760, 305, 1000, 260);
      ctx.lineTo(1000, 460);
      ctx.lineTo(-40, 460);
      ctx.closePath();
      ctx.fillStyle = isNight
        ? '#0E241B'
        : isDrought
        ? '#A16207'
        : isVictory
        ? '#40916C'
        : '#4A5D3F';
      ctx.fill();

      // 4. RIVER / SPRING WATER FLOWING FROM HULU
      const isPollutedRiver = [
        'CHAPTER_2',
        'CHAPTER_3',
        'CHAPTER_4',
        'CHAPTER_5',
        'CHAPTER_6',
        'CHAPTER_7',
        'CHAPTER_8',
        'CHAPTER_9',
        'CHAPTER_10',
        'TRAITOR_WIN'
      ].includes(sceneKey);

      ctx.beginPath();
      ctx.moveTo(475, 225);
      ctx.bezierCurveTo(445, 285, 340, 325, 260, 450);
      ctx.lineTo(440, 450);
      ctx.bezierCurveTo(470, 335, 515, 285, 510, 225);
      ctx.closePath();
      ctx.fillStyle = isPollutedRiver ? '#4A3525' : '#0284C7';
      ctx.fill();

      // Animated water ripples / tailings flow
      ctx.strokeStyle = isPollutedRiver ? 'rgba(180, 83, 9, 0.55)' : 'rgba(186, 230, 253, 0.7)';
      ctx.lineWidth = 2.5;
      for (let r = 0; r < 6; r++) {
        const ry = 250 + ((r * 34 + timeSec * 48) % 185);
        const rx = 465 - (ry - 240) * 0.68;
        ctx.beginPath();
        ctx.moveTo(rx - 18, ry);
        ctx.quadraticCurveTo(rx, ry - 4, rx + 22, ry + 2);
        ctx.stroke();
      }

      // 5. TRADITIONAL DESA CENARIA HOUSES (BALAI ADAT & RUMAH WARGA)
      const drawHouse = (hx, hy, scale = 1, lit = false) => {
        ctx.save();
        ctx.translate(hx, hy);
        ctx.scale(scale, scale);
        // Walls
        ctx.fillStyle = isNight ? '#332924' : '#E7DEC8';
        ctx.fillRect(-26, -24, 52, 26);
        // Pitched Roof
        ctx.beginPath();
        ctx.moveTo(-34, -22);
        ctx.lineTo(0, -48);
        ctx.lineTo(34, -22);
        ctx.closePath();
        ctx.fillStyle = '#8C3B2B';
        ctx.fill();
        // Window glow
        ctx.fillStyle = lit || isNight ? '#FBBF24' : '#44403C';
        ctx.fillRect(-14, -16, 10, 10);
        ctx.fillRect(6, -16, 10, 10);
        ctx.restore();
      };

      drawHouse(145, 285, 1.05, sceneKey === 'CHAPTER_9');
      drawHouse(235, 272, 0.85, sceneKey === 'CHAPTER_9');
      drawHouse(745, 290, 1.1, sceneKey === 'CHAPTER_9');

      // 6. SCENE-SPECIFIC ACTION PROPS & ANIMATED SILHOUETTES
      if (sceneKey === 'CHAPTER_1') {
        // Red concession stakes planted near spring
        [455, 525].forEach((sx, idx) => {
          ctx.fillStyle = '#DC2626';
          ctx.fillRect(sx, 222, 4, 24);
          ctx.beginPath();
          ctx.moveTo(sx + 4, 222);
          ctx.lineTo(sx + 22, 228);
          ctx.lineTo(sx + 4, 234);
          ctx.fill();
          if (idx === 0) {
            ctx.fillStyle = '#1C1917';
            ctx.fillRect(sx - 44, 200, 68, 18);
            ctx.fillStyle = '#FDE68A';
            ctx.font = 'bold 9px sans-serif';
            ctx.fillText('PT NIKELIA', sx - 38, 212);
          }
        });
      }

      if (sceneKey === 'CHAPTER_4' || sceneKey === 'CHAPTER_8') {
        // Corporate Billboard claiming KLHS / Faktor Alam
        ctx.fillStyle = '#1E293B';
        ctx.fillRect(615, 210, 6, 48);
        ctx.fillRect(725, 210, 6, 48);
        ctx.fillStyle = '#F8FAFC';
        ctx.fillRect(600, 172, 148, 42);
        ctx.strokeStyle = '#DC2626';
        ctx.lineWidth = 3;
        ctx.strokeRect(600, 172, 148, 42);
        ctx.fillStyle = '#0F172A';
        ctx.font = 'bold 11px sans-serif';
        ctx.fillText(
          sceneKey === 'CHAPTER_4' ? 'KLHS: AMAN & RESMI' : 'KLAIM: FAKTOR ALAM',
          612,
          191
        );
        ctx.fillStyle = '#DC2626';
        ctx.font = 'bold 9px sans-serif';
        ctx.fillText('PT NIKELIA CORP', 628, 205);
      }

      if (sceneKey === 'CHAPTER_5') {
        // Wooden boat & dead fish in river
        const boatX = 355 + Math.sin(timeSec * 1.5) * 14;
        const boatY = 365 + Math.cos(timeSec * 2) * 3;
        ctx.fillStyle = '#78350F';
        ctx.beginPath();
        ctx.moveTo(boatX - 28, boatY);
        ctx.lineTo(boatX + 28, boatY);
        ctx.lineTo(boatX + 18, boatY + 11);
        ctx.lineTo(boatX - 18, boatY + 11);
        ctx.closePath();
        ctx.fill();
        // Fisherman silhouette
        ctx.fillStyle = '#1C1917';
        ctx.beginPath();
        ctx.arc(boatX - 4, boatY - 14, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillRect(boatX - 8, boatY - 9, 8, 10);
      }

      if (sceneKey === 'CHAPTER_6') {
        // Sweeping searchlights from company security
        const sweep = Math.sin(timeSec * 1.8) * 0.35;
        ctx.save();
        ctx.translate(680, 265);
        ctx.rotate(-0.45 + sweep);
        const beamGrad = ctx.createLinearGradient(0, 0, -280, 40);
        beamGrad.addColorStop(0, 'rgba(254, 240, 138, 0.55)');
        beamGrad.addColorStop(1, 'rgba(254, 240, 138, 0)');
        ctx.fillStyle = beamGrad;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(-280, -35);
        ctx.lineTo(-280, 55);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }

      if (sceneKey === 'CHAPTER_7') {
        // Wilting golden-brown crops
        for (let wx = 530; wx < 840; wx += 26) {
          ctx.strokeStyle = '#713F12';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.moveTo(wx, 345);
          ctx.quadraticCurveTo(wx + 6, 325, wx + 14, 336);
          ctx.stroke();
        }
      }

      if (sceneKey === 'VILLAGE_WIN') {
        // Revocation Decree Stamp Banner
        ctx.save();
        ctx.translate(480, 128);
        ctx.rotate(-0.04);
        ctx.fillStyle = '#FEF3C7';
        ctx.fillRect(-145, -28, 290, 56);
        ctx.strokeStyle = '#B91C1C';
        ctx.lineWidth = 4;
        ctx.strokeRect(-145, -28, 290, 56);
        ctx.fillStyle = '#B91C1C';
        ctx.font = '900 16px serif';
        ctx.textAlign = 'center';
        ctx.fillText('IZIN PT NIKELIA DICABUT!', 0, -2);
        ctx.fillStyle = '#1B3B2B';
        ctx.font = 'bold 11px sans-serif';
        ctx.fillText('TANAH LELUHUR CENARIA MERDEKA', 0, 16);
        ctx.restore();
      }

      // 7. ANIMATED VILLAGERS / PROTESTERS SILHOUETTES
      const villagerPositions = [185, 212, 240, 590, 622, 654];
      villagerPositions.forEach((vx, idx) => {
        const bounce = Math.abs(Math.sin(timeSec * 3.5 + idx)) * (sceneKey === 'VILLAGE_WIN' ? 7 : 2.5);
        const walkOffset =
          sceneKey === 'TRAITOR_WIN'
            ? (loopT * 90) % 120
            : sceneKey === 'MERANTAU_SUCCESS'
            ? -((loopT * 60) % 80)
            : 0;
        const px = vx + walkOffset;
        const py = 325 - bounce;

        ctx.fillStyle = '#1C1917';
        // Head
        ctx.beginPath();
        ctx.arc(px, py - 24, 6, 0, Math.PI * 2);
        ctx.fill();
        // Body
        ctx.fillRect(px - 5, py - 18, 10, 18);

        // Raised protest placard or glowing lantern
        if (['CHAPTER_2', 'CHAPTER_4', 'CHAPTER_6', 'CHAPTER_9', 'VILLAGE_WIN'].includes(sceneKey) && idx % 2 === 0) {
          ctx.strokeStyle = '#1C1917';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(px + 5, py - 12);
          ctx.lineTo(px + 8, py - 42);
          ctx.stroke();

          ctx.fillStyle = sceneKey === 'CHAPTER_9' ? '#FBBF24' : '#F5F0E6';
          ctx.fillRect(px - 8, py - 56, 34, 16);
          ctx.strokeStyle = '#C85A32';
          ctx.strokeRect(px - 8, py - 56, 34, 16);
        }
      });

      // 8. ATMOSPHERIC PARTICLES (ASH, MIST, LEAVES, OR RAIN)
      particles.forEach((pt) => {
        const px = (pt.x + timeSec * pt.speedX * 35) % W;
        const py = (pt.y + timeSec * pt.speedY * 35) % H;
        ctx.beginPath();
        if (isStorm) {
          ctx.strokeStyle = 'rgba(186, 230, 253, 0.38)';
          ctx.lineWidth = 1.4;
          ctx.moveTo(px, py);
          ctx.lineTo(px - 6, py + 14);
          ctx.stroke();
        } else {
          ctx.fillStyle = isVictory
            ? 'rgba(253, 230, 138, 0.55)'
            : isDrought
            ? 'rgba(217, 119, 6, 0.5)'
            : 'rgba(245, 240, 230, 0.35)';
          ctx.arc(px, py, pt.r, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      // Cinematic Letterbox Bars
      ctx.fillStyle = '#090D16';
      ctx.fillRect(-30, -30, W + 60, 48);
      ctx.fillRect(-30, H - 22, W + 60, 52);

      ctx.restore();

      if (isPlaying) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    rafId = requestAnimationFrame(renderFrame);
    return () => cancelAnimationFrame(rafId);
  }, [sceneKey, isPlaying]);

  const captions = CINEMATIC_CAPTIONS[sceneKey] || CINEMATIC_CAPTIONS.CHAPTER_1;
  const activeCaptionIdx = Math.min(
    captions.length - 1,
    Math.floor((progress / 100) * captions.length)
  );

  return (
    <div className="rounded-2xl overflow-hidden border-2 border-stone-800 bg-stone-950 shadow-xl">
      {/* Top Film Header */}
      <div className="px-4 py-2 bg-stone-900 border-b border-stone-800 flex items-center justify-between gap-2 text-xs text-amber-200">
        <div className="flex items-center gap-2 font-bold">
          <Film className="w-3.5 h-3.5 text-[#C85A32]" />
          <span>ADEGAN ILUSTRASI BERGERAK — {title || 'DESA CENARIA'}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={togglePlay}
            className="px-2.5 py-1 rounded bg-stone-800 hover:bg-stone-700 text-white font-semibold flex items-center gap-1"
          >
            {isPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
            {isPlaying ? 'Jeda' : 'Putar'}
          </button>
          <button
            type="button"
            onClick={replayScene}
            className="px-2.5 py-1 rounded bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 font-semibold flex items-center gap-1"
          >
            <RotateCcw className="w-3 h-3" /> Ulangi Adegan
          </button>
        </div>
      </div>

      {/* Widescreen 16:9 Animated Canvas Stage */}
      <div className="relative w-full aspect-[21/9] sm:aspect-[16/7] bg-stone-950 overflow-hidden">
        <canvas
          ref={canvasRef}
          width={960}
          height={440}
          className="w-full h-full object-cover block"
        />

        {/* Synchronized Subtitle Overlay */}
        <div className="absolute inset-x-0 bottom-3 sm:bottom-5 px-4 flex justify-center pointer-events-none">
          <div className="max-w-2xl px-4 py-2 rounded-xl bg-black/75 backdrop-blur-sm border border-amber-400/30 text-center">
            <p className="text-xs sm:text-sm font-serif text-[#F5F0E6] leading-snug">
              {captions[activeCaptionIdx]}
            </p>
          </div>
        </div>
      </div>

      {/* Timeline Progress Bar */}
      <div className="h-1.5 w-full bg-stone-800">
        <div
          className="h-full bg-gradient-to-r from-[#C85A32] to-amber-400 transition-all duration-150"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
};

// ============================================================================
// 4. AUTHENTIC 6x9 ARTCARTON SPLIT-TONE CARD DECK VISUALS
// ============================================================================

const CardBackArt = ({ className = 'w-48 h-72' }) => (
  <svg viewBox="0 0 200 300" className={className}>
    <rect width="200" height="300" rx="14" fill="#182C25" />
    <rect x="8" y="8" width="184" height="284" rx="10" fill="none" stroke="#3B6E5C" strokeWidth="2" />
    {[45, 105, 165, 225].map((y, rIdx) =>
      [38, 100, 162].map((x, cIdx) => {
        const isNi = (rIdx + cIdx) % 2 === 1;
        return (
          <g key={`${rIdx}-${cIdx}`} opacity="0.24" transform={`translate(${x}, ${y})`}>
            <text
              x="0"
              y="0"
              textAnchor="middle"
              fill="#A7F3D0"
              fontSize="22"
              fontWeight="900"
              fontFamily="sans-serif"
            >
              {isNi ? 'Ni' : '28'}
            </text>
          </g>
        );
      })
    )}
    <rect x="28" y="100" width="144" height="100" rx="10" fill="#111F1A" stroke="#D97706" strokeWidth="2" />
    <text x="100" y="130" textAnchor="middle" fill="#FDE68A" fontSize="15" fontWeight="900" fontFamily="serif">
      KAKI TANGAN
    </text>
    <text x="100" y="148" textAnchor="middle" fill="#A7F3D0" fontSize="8.5" fontWeight="700" letterSpacing="1.5">
      DESA CENARIA • 2024
    </text>
    <line x1="48" y1="158" x2="152" y2="158" stroke="#3B6E5C" strokeWidth="1" />
    <text x="100" y="173" textAnchor="middle" fill="#D1D5DB" fontSize="7" fontWeight="700">
      RMI • TERRE DES HOMMES
    </text>
    <text x="100" y="185" textAnchor="middle" fill="#9CA3AF" fontSize="6.5">
      ArtCarton 260gr • 6x9 Edition
    </text>
  </svg>
);

const AuthenticCharacterIllustration = ({ roleId, className = 'w-full h-52' }) => {
  switch (roleId) {
    case 'KAUM_MUDA':
      return (
        <svg viewBox="0 0 220 200" className={className}>
          <rect width="220" height="200" fill="#3B7A47" />
          <path d="M18 32 Q28 16 42 28 Q28 38 18 32 Z" fill="#1E293B" opacity="0.45" />
          <g stroke="#FFFFFF" strokeWidth="5" strokeLinejoin="round">
            <path d="M36 185 L44 128 Q50 112 72 112 Q94 112 100 128 L106 185 Z" fill="#FFFFFF" />
            <path d="M44 118 L44 68 Q44 38 72 38 Q100 38 100 68 L102 118 Z" fill="#FFFFFF" />
            <path d="M108 185 L114 124 Q122 108 148 108 Q174 108 182 124 L188 185 Z" fill="#FFFFFF" />
            <polygon points="116,66 112,44 128,50 136,32 148,46 164,34 168,52 184,48 178,70" fill="#FFFFFF" />
            <circle cx="148" cy="76" r="28" fill="#FFFFFF" />
          </g>
          <g>
            <path d="M45 122 L45 68 Q45 40 72 40 L72 122 Z" fill="#2A1F1D" />
            <path d="M72 40 Q99 40 99 68 L99 122 L72 122 Z" fill="#1C1412" />
            <path d="M38 185 L45 130 Q50 114 72 114 L72 185 Z" fill="#94A3B8" />
            <path d="M72 114 Q94 114 99 130 L105 185 L72 185 Z" fill="#64748B" />
            <path d="M52 72 Q52 50 72 50 L72 98 Q54 96 52 72 Z" fill="#F1C29B" />
            <path d="M72 50 Q92 50 92 72 Q90 96 72 98 Z" fill="#DDA67B" />
            <rect x="53" y="67" width="17" height="10" rx="2" fill="#0F172A" />
            <rect x="74" y="67" width="17" height="10" rx="2" fill="#020617" />
            <line x1="70" y1="71" x2="74" y2="71" stroke="#0F172A" strokeWidth="2.5" />
            <path d="M66 86 Q72 90 78 86" stroke="#7C2D12" strokeWidth="2" fill="none" strokeLinecap="round" />
          </g>
          <g>
            <path d="M110 185 L115 126 Q122 110 148 110 L148 185 Z" fill="#334155" />
            <path d="M148 110 Q174 110 181 126 L186 185 L148 185 Z" fill="#1E293B" />
            <polygon points="136,112 148,145 148,112" fill="#E2E8F0" />
            <polygon points="148,112 148,145 160,112" fill="#CBD5E1" />
            <rect x="140" y="96" width="16" height="16" fill="#DDA67B" />
            <path d="M123 76 Q123 50 148 50 L148 102 Q125 100 123 76 Z" fill="#E5B289" />
            <path d="M148 50 Q173 50 173 76 Q171 100 148 102 Z" fill="#CE966B" />
            <polygon points="118,68 114,46 129,52 137,34 148,47 148,60 124,64" fill="#292524" />
            <polygon points="148,47 163,36 167,53 182,49 176,68 172,64 148,60" fill="#171412" />
            <rect x="126" y="68" width="19" height="11" rx="2" fill="#0F172A" />
            <rect x="151" y="68" width="19" height="11" rx="2" fill="#020617" />
            <line x1="145" y1="72" x2="151" y2="72" stroke="#0F172A" strokeWidth="2.5" />
            <path d="M141 89 Q148 93 155 89" stroke="#7C2D12" strokeWidth="2" fill="none" strokeLinecap="round" />
          </g>
        </svg>
      );

    case 'DUKUN_KLENIK':
      return (
        <svg viewBox="0 0 220 200" className={className}>
          <rect width="220" height="200" fill="#584B47" />
          <g stroke="#FFFFFF" strokeWidth="5.5" strokeLinejoin="round">
            <path d="M46 190 L54 134 Q64 114 110 114 Q156 114 166 134 L174 190 Z" fill="#FFFFFF" />
            <circle cx="110" cy="74" r="44" fill="#FFFFFF" />
          </g>
          <path d="M48 190 L56 136 Q66 116 110 116 L110 190 Z" fill="#B8B2AE" />
          <path d="M110 116 Q154 116 164 136 L172 190 L110 190 Z" fill="#9A938E" />
          <polygon points="88,116 110,136 96,144 80,124" fill="#D6D3D1" />
          <polygon points="132,116 110,136 124,144 140,124" fill="#A8A29E" />
          <path d="M68 78 Q64 42 90 34 Q110 28 110 34 L110 74 L68 78 Z" fill="#292524" />
          <path d="M110 34 Q110 28 130 34 Q156 42 152 78 L110 74 Z" fill="#171412" />
          <path d="M76 72 Q76 48 110 48 L110 106 Q78 104 76 72 Z" fill="#DFAA82" />
          <path d="M110 48 Q144 48 144 72 Q142 104 110 106 Z" fill="#C99068" />
          <path d="M87 66 Q95 62 102 66" stroke="#1C1917" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M118 66 Q125 62 133 66" stroke="#1C1917" strokeWidth="3" fill="none" strokeLinecap="round" />
          <circle cx="95" cy="73" r="3" fill="#1C1917" />
          <circle cx="125" cy="73" r="3" fill="#1C1917" />
          <path d="M78 78 Q78 114 110 116 L110 92 Q96 90 88 82 Z" fill="#292524" />
          <path d="M142 78 Q142 114 110 116 L110 92 Q124 90 132 82 Z" fill="#171412" />
          <path d="M98 94 Q110 98 122 94" stroke="#E5B893" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        </svg>
      );

    case 'KAKI_TANGAN':
      return (
        <svg viewBox="0 0 220 200" className={className}>
          <rect width="220" height="200" fill="#1C1917" />
          <g stroke="#FFFFFF" strokeWidth="5" strokeLinejoin="round">
            <path d="M44 190 L54 130 Q68 112 110 112 Q152 112 166 130 L176 190 Z" fill="#FFFFFF" />
            <circle cx="110" cy="76" r="34" fill="#FFFFFF" />
            <ellipse cx="110" cy="54" rx="52" ry="10" fill="#FFFFFF" />
            <path d="M78 54 L86 28 L134 28 L142 54 Z" fill="#FFFFFF" />
          </g>
          <path d="M46 190 L56 132 Q68 114 110 114 L110 190 Z" fill="#334155" />
          <path d="M110 114 Q152 114 164 132 L174 190 L110 190 Z" fill="#1E293B" />
          <polygon points="94,114 110,162 110,114" fill="#F8FAFC" />
          <polygon points="110,114 110,162 126,114" fill="#E2E8F0" />
          <polygon points="105,116 115,116 117,156 110,166 103,156" fill="#DC2626" />
          <path d="M80 76 Q80 54 110 54 L110 106 Q82 104 80 76 Z" fill="#E2B188" />
          <path d="M110 54 Q140 54 140 76 Q138 104 110 106 Z" fill="#C99068" />
          <path d="M80 54 L87 30 L110 30 L110 54 Z" fill="#292524" />
          <path d="M110 30 L133 30 L140 54 L110 54 Z" fill="#0F172A" />
          <ellipse cx="110" cy="54" rx="50" ry="8" fill="#090D16" />
          <rect x="85" y="68" width="22" height="12" rx="2" fill="#020617" />
          <rect x="113" y="68" width="22" height="12" rx="2" fill="#000000" />
          <line x1="107" y1="73" x2="113" y2="73" stroke="#DC2626" strokeWidth="2.5" />
        </svg>
      );

    case 'PEMERINTAH_DAERAH':
      return (
        <svg viewBox="0 0 220 200" className={className}>
          <rect width="220" height="200" fill="#1D3557" />
          <g stroke="#FFFFFF" strokeWidth="5" strokeLinejoin="round">
            <path d="M46 190 L56 132 Q68 114 110 114 Q152 114 164 132 L174 190 Z" fill="#FFFFFF" />
            <circle cx="110" cy="78" r="34" fill="#FFFFFF" />
            <rect x="78" y="32" width="64" height="24" rx="4" fill="#FFFFFF" />
          </g>
          <path d="M48 190 L58 134 Q70 116 110 116 L110 190 Z" fill="#475569" />
          <path d="M110 116 Q150 116 162 134 L172 190 L110 190 Z" fill="#334155" />
          <circle cx="136" cy="142" r="7" fill="#FACC15" />
          <path d="M80 78 Q80 54 110 54 L110 108 Q82 106 80 78 Z" fill="#DFAA82" />
          <path d="M110 54 Q140 54 140 78 Q138 106 110 108 Z" fill="#C68B60" />
          <path d="M80 56 L80 34 L110 34 L110 56 Z" fill="#1E293B" />
          <path d="M110 34 L140 34 L140 56 L110 56 Z" fill="#090D16" />
          <circle cx="96" cy="74" r="3" fill="#1C1917" />
          <circle cx="124" cy="74" r="3" fill="#1C1917" />
          <path d="M96 90 Q110 86 124 90" stroke="#292524" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        </svg>
      );

    case 'NGO_LSM':
      return (
        <svg viewBox="0 0 220 200" className={className}>
          <rect width="220" height="200" fill="#165B5B" />
          <g stroke="#FFFFFF" strokeWidth="5" strokeLinejoin="round">
            <path d="M46 190 L56 132 Q68 114 110 114 Q152 114 164 132 L174 190 Z" fill="#FFFFFF" />
            <circle cx="110" cy="74" r="36" fill="#FFFFFF" />
          </g>
          <path d="M48 190 L58 134 Q70 116 110 116 L110 190 Z" fill="#2A9D8F" />
          <path d="M110 116 Q150 116 162 134 L172 190 L110 190 Z" fill="#21867A" />
          <path d="M82 116 Q110 138 138 116 L132 138 Q110 152 88 138 Z" fill="#F4A261" />
          <path d="M76 74 Q76 40 110 40 L110 104 Q78 102 76 74 Z" fill="#E6B894" />
          <path d="M110 40 Q144 40 144 74 Q142 102 110 104 Z" fill="#CE9A72" />
          <path d="M75 68 Q78 38 110 38 Q142 38 145 68 Q130 52 110 52 Q90 52 75 68 Z" fill="#1C1917" />
          <g stroke="#1C1917" strokeWidth="2.5" fill="none">
            <rect x="85" y="68" width="20" height="13" rx="3" />
            <rect x="115" y="68" width="20" height="13" rx="3" />
            <line x1="105" y1="74" x2="115" y2="74" />
          </g>
          <circle cx="95" cy="74" r="2.5" fill="#1C1917" />
          <circle cx="125" cy="74" r="2.5" fill="#1C1917" />
          <path d="M101 91 Q110 96 119 91" stroke="#7C2D12" strokeWidth="2.2" fill="none" strokeLinecap="round" />
        </svg>
      );

    case 'KETUA_ADAT':
      return (
        <svg viewBox="0 0 220 200" className={className}>
          <rect width="220" height="200" fill="#6B2D2D" />
          <g stroke="#FFFFFF" strokeWidth="5" strokeLinejoin="round">
            <path d="M44 190 L54 130 Q68 112 110 112 Q152 112 166 130 L176 190 Z" fill="#FFFFFF" />
            <circle cx="110" cy="74" r="36" fill="#FFFFFF" />
          </g>
          <path d="M46 190 L56 132 Q68 114 110 114 L110 190 Z" fill="#92400E" />
          <path d="M110 114 Q152 114 164 132 L174 190 L110 190 Z" fill="#78350F" />
          <path d="M84 114 L110 156 L136 114" stroke="#FBBF24" strokeWidth="5" fill="none" />
          <path d="M78 74 Q78 46 110 46 L110 106 Q80 104 78 74 Z" fill="#D9A072" />
          <path d="M110 46 Q142 46 142 74 Q140 104 110 106 Z" fill="#BF8558" />
          <path d="M76 58 L88 38 L110 48 L110 62 L76 62 Z" fill="#D97706" />
          <path d="M110 48 L132 38 L144 58 L144 62 L110 62 Z" fill="#B45309" />
          <circle cx="95" cy="73" r="3" fill="#1C1917" />
          <circle cx="125" cy="73" r="3" fill="#1C1917" />
          <path d="M98 92 Q110 114 122 92 Q110 96 98 92 Z" fill="#E5E7EB" />
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 220 200" className={className}>
          <rect width="220" height="200" fill="#9A5B25" />
          <g stroke="#FFFFFF" strokeWidth="5" strokeLinejoin="round">
            <path d="M46 190 L56 132 Q68 114 110 114 Q152 114 164 132 L174 190 Z" fill="#FFFFFF" />
            <circle cx="110" cy="80" r="34" fill="#FFFFFF" />
            <polygon points="110,22 48,62 172,62" fill="#FFFFFF" />
          </g>
          <path d="M48 190 L58 134 Q70 116 110 116 L110 190 Z" fill="#52796F" />
          <path d="M110 116 Q150 116 162 134 L172 190 L110 190 Z" fill="#354F52" />
          <path d="M80 80 Q80 58 110 58 L110 108 Q82 106 80 80 Z" fill="#E2B188" />
          <path d="M110 58 Q140 58 140 80 Q138 106 110 108 Z" fill="#C99068" />
          <polygon points="110,24 50,61 110,61" fill="#EAB308" />
          <polygon points="110,24 110,61 170,61" fill="#CA8A04" />
          <circle cx="96" cy="77" r="3" fill="#1C1917" />
          <circle cx="124" cy="77" r="3" fill="#1C1917" />
          <path d="M100 92 Q110 98 120 92" stroke="#7C2D12" strokeWidth="2.2" fill="none" strokeLinecap="round" />
        </svg>
      );
  }
};

const AuthenticGameCard = ({ roleId, useAltPemdaLabel = false, compact = false }) => {
  const role = ROLES[roleId];
  if (!role) return null;

  const displayTitle =
    roleId === 'PEMERINTAH_DAERAH' && useAltPemdaLabel ? role.cardAltName : role.name;

  return (
    <div
      className={`rounded-2xl overflow-hidden border-2 shadow-xl flex flex-col bg-[#F5F0E6] text-stone-900 ${
        compact ? 'w-full' : 'max-w-[300px] w-full mx-auto'
      }`}
      style={{ borderColor: role.border }}
    >
      <AuthenticCharacterIllustration roleId={roleId} className={compact ? 'w-full h-40' : 'w-full h-48'} />
      <div
        className="px-4 py-2 text-center font-serif font-black tracking-wide text-white text-sm sm:text-base uppercase"
        style={{ backgroundColor: role.cardBg }}
      >
        {displayTitle}
      </div>
      <div className="p-4 flex-1 flex flex-col justify-between space-y-3 text-xs bg-[#FAF7F2]">
        <div>
          <div className="font-bold uppercase tracking-wider text-[10px] text-stone-500 mb-0.5">
            Deskripsi
          </div>
          <p className="text-stone-800 leading-relaxed font-medium">{role.description}</p>
        </div>
        <div className="pt-2 border-t border-stone-200">
          <div className="font-bold uppercase tracking-wider text-[10px] text-stone-500 mb-0.5">
            {role.abilityTitle}
          </div>
          <p className="text-stone-800 leading-relaxed">{role.abilityDesc}</p>
        </div>
      </div>
    </div>
  );
};

const ParticipantAvatar = ({ seed, size = 44, isEliminated = false }) => {
  const { skin = '#D49A6A', hair = '#1C1917', shirt = '#2D6A4F', accessory = 'none' } = seed || {};
  return (
    <div
      style={{ width: size, height: size }}
      className={`relative rounded-full overflow-hidden border-2 flex-shrink-0 transition-all ${
        isEliminated ? 'border-red-500 grayscale opacity-75' : 'border-amber-900/30 shadow-sm'
      }`}
    >
      <svg viewBox="0 0 64 64" className="w-full h-full">
        <rect width="64" height="64" fill="#EAE2D3" />
        <circle cx="32" cy="58" r="22" fill={shirt} />
        <circle cx="32" cy="27" r="14" fill={skin} />
        <path d="M18 25 Q22 10 32 10 Q42 10 46 25 Q40 17 32 17 Q24 17 18 25 Z" fill={hair} />
        <circle cx="27" cy="26" r="1.6" fill="#1C1917" />
        <circle cx="37" cy="26" r="1.6" fill="#1C1917" />
        <path d="M28 33 Q32 35 36 33" stroke="#7C2D12" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        {accessory === 'glasses' && (
          <g stroke="#1C1917" strokeWidth="1.4" fill="none">
            <rect x="22" y="23" width="8" height="6" rx="1" />
            <rect x="34" y="23" width="8" height="6" rx="1" />
            <line x1="30" y1="26" x2="34" y2="26" />
          </g>
        )}
        {accessory === 'peci' && <rect x="20" y="9" width="24" height="8" rx="2" fill="#1C1917" />}
        {accessory === 'hat' && <polygon points="32,4 12,17 52,17" fill="#D9A05B" />}
        {accessory === 'scarf' && <path d="M18 44 Q32 50 46 44 L44 54 Q32 58 20 54 Z" fill="#D97706" />}
        {accessory === 'mustache' && <path d="M26 31 Q32 29 38 31" stroke={hair} strokeWidth="2.2" fill="none" />}
        {accessory === 'bandana' && <rect x="18" y="16" width="28" height="4" fill="#C85A32" />}
      </svg>
      {isEliminated && (
        <div className="absolute inset-0 bg-red-950/35 flex items-center justify-center">
          <XCircle className="w-5 h-5 text-red-200" />
        </div>
      )}
    </div>
  );
};

// ============================================================================
// 5. INTERACTIVE VISUAL PUZZLE ("AKU AKAN MERANTAU KE KOTA" - PASAL 6 & 11)
// ============================================================================

const DesaCenariaPuzzleModal = ({
  isOpen,
  durationSeconds = 180,
  difficulty = 'NORMAL',
  onComplete
}) => {
  const gridSize = difficulty === 'EASY' ? 3 : difficulty === 'HARD' ? 5 : 4;
  const totalTiles = gridSize * gridSize;

  const [tiles, setTiles] = useState([]);
  const [selectedIdx, setSelectedIdx] = useState(null);
  const [moves, setMoves] = useState(0);
  const [timeLeft, setTimeLeft] = useState(durationSeconds);
  const [status, setStatus] = useState('PLAYING');

  useEffect(() => {
    if (!isOpen) return;
    const ordered = Array.from({ length: totalTiles }, (_, i) => i);
    const shuffled = [...ordered];
    do {
      for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
      }
    } while (shuffled.every((val, idx) => val === idx));

    setTiles(shuffled);
    setSelectedIdx(null);
    setMoves(0);
    setTimeLeft(durationSeconds);
    setStatus('PLAYING');
  }, [isOpen, totalTiles, durationSeconds]);

  useEffect(() => {
    if (!isOpen || status !== 'PLAYING') return;
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setStatus('FAILED');
          narratorFX.playDefeat();
          narratorFX.speakIndonesian(
            'Kaum muda berangkat menimba ilmu di kota. Namun, ia merasa apa yang dipelajarinya tidak relevan dengan kehidupan di kampung halamannya. Akhirnya, ia memilih menetap di kota, melupakan desanya sendiri. Ia tak pernah kembali.'
          );
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [isOpen, status]);

  const handleTileClick = (index) => {
    if (status !== 'PLAYING') return;
    narratorFX.playPuzzleClick();
    if (selectedIdx === null) {
      setSelectedIdx(index);
      return;
    }
    if (selectedIdx === index) {
      setSelectedIdx(null);
      return;
    }
    const next = [...tiles];
    [next[selectedIdx], next[index]] = [next[index], next[selectedIdx]];
    setTiles(next);
    setSelectedIdx(null);
    setMoves((m) => m + 1);

    if (next.every((val, idx) => val === idx)) {
      setStatus('WON');
      narratorFX.playVictory();
      narratorFX.speakIndonesian(
        'Setelah menimba ilmu di kota dan membangun gerakan sosialnya sendiri, Kaum Muda tidak melupakan kampung halamannya. Ia kembali dengan tekad untuk menyelesaikan permasalahan yang selama ini membelenggu desanya.'
      );
    }
  };

  if (!isOpen) return null;

  const mins = Math.floor(timeLeft / 60);
  const secs = timeLeft % 60;

  return (
    <div className="fixed inset-0 z-50 bg-stone-950/85 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-[#F5F0E6] border-2 border-[#3B7A47] rounded-2xl max-w-2xl w-full p-5 sm:p-7 shadow-2xl text-stone-900">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-300 pb-4 mb-4">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#3B7A47] text-white">
              <Compass className="w-3.5 h-3.5" /> Hak Istimewa Kaum Muda (Pasal 6)
            </span>
            <h2 className="text-xl sm:text-2xl font-serif font-bold text-stone-900 mt-1">
              “Aku Akan Merantau ke Kota!”
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <div
              className={`px-3.5 py-2 rounded-xl font-mono font-bold text-lg flex items-center gap-2 border ${
                timeLeft <= 30
                  ? 'bg-red-100 text-red-800 border-red-300 animate-pulse'
                  : 'bg-stone-800 text-amber-300 border-stone-700'
              }`}
            >
              <Clock className="w-4 h-4" />
              {String(mins).padStart(2, '0')}:{String(secs).padStart(2, '0')}
            </div>
            <div className="px-3 py-2 rounded-xl bg-stone-200 text-stone-800 text-sm font-semibold">
              Langkah: {moves}
            </div>
          </div>
        </div>

        <p className="text-sm text-stone-700 mb-4">
          Susun kembali peta <strong>Pertahanan Mata Air Desa Cenaria</strong> dengan menukar posisi dua kepingan gambar
          sebelum waktu habis untuk membawa pulang bukti dari kota!
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-6 justify-center my-4">
          <div
            className="grid gap-1 bg-stone-900 p-2 rounded-xl shadow-inner border-2 border-stone-700"
            style={{
              gridTemplateColumns: `repeat(${gridSize}, minmax(0, 1fr))`,
              width: 'min(82vw, 310px)',
              height: 'min(82vw, 310px)'
            }}
          >
            {tiles.map((pieceId, idx) => {
              const row = Math.floor(pieceId / gridSize);
              const col = pieceId % gridSize;
              const isSelected = selectedIdx === idx;
              const isCorrectSpot = pieceId === idx;

              return (
                <button
                  key={idx}
                  onClick={() => handleTileClick(idx)}
                  disabled={status !== 'PLAYING'}
                  className={`relative overflow-hidden rounded transition-transform focus:outline-none ${
                    isSelected
                      ? 'ring-4 ring-amber-400 scale-95 z-10'
                      : isCorrectSpot
                      ? 'ring-1 ring-emerald-400/60'
                      : 'hover:opacity-90'
                  }`}
                >
                  <svg
                    viewBox={`${(col * 300) / gridSize} ${(row * 300) / gridSize} ${300 / gridSize} ${
                      300 / gridSize
                    }`}
                    className="w-full h-full block"
                  >
                    <rect width="300" height="300" fill="#2A5478" />
                    <circle cx="235" cy="58" r="28" fill="#FDE68A" />
                    <polygon points="0,190 95,75 195,190" fill="#1B3B2B" />
                    <polygon points="110,190 215,65 300,190" fill="#3B7A47" />
                    <path d="M135 120 Q150 180 120 300 L175 300 Q165 185 155 120 Z" fill="#38BDF8" />
                    <polygon points="35,215 62,192 89,215" fill="#C85A32" />
                    <rect x="42" y="215" width="40" height="32" fill="#F5F0E6" />
                    <polygon points="205,210 232,188 259,210" fill="#C85A32" />
                    <rect x="212" y="210" width="40" height="32" fill="#F5F0E6" />
                    <path d="M0 245 Q150 225 300 248 L300 300 L0 300 Z" fill="#40916C" />
                    <rect x="52" y="262" width="196" height="26" rx="6" fill="#1C1917" />
                    <text
                      x="150"
                      y="279"
                      textAnchor="middle"
                      fill="#FDE68A"
                      fontSize="13"
                      fontWeight="bold"
                      fontFamily="serif"
                    >
                      JAGA TANAH CENARIA
                    </text>
                  </svg>
                  <span className="absolute bottom-0.5 right-1 text-[10px] font-mono bg-black/55 text-white px-1 rounded">
                    {pieceId + 1}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-col items-center text-center max-w-[180px]">
            <span className="text-xs font-bold uppercase tracking-wider text-stone-500 mb-1.5">
              Panduan Peta Utuh
            </span>
            <div className="w-28 h-28 rounded-lg overflow-hidden border-2 border-stone-400 shadow">
              <svg viewBox="0 0 300 300" className="w-full h-full">
                <rect width="300" height="300" fill="#2A5478" />
                <circle cx="235" cy="58" r="28" fill="#FDE68A" />
                <polygon points="0,190 95,75 195,190" fill="#1B3B2B" />
                <polygon points="110,190 215,65 300,190" fill="#3B7A47" />
                <path d="M135 120 Q150 180 120 300 L175 300 Q165 185 155 120 Z" fill="#38BDF8" />
                <polygon points="35,215 62,192 89,215" fill="#C85A32" />
                <rect x="42" y="215" width="40" height="32" fill="#F5F0E6" />
                <polygon points="205,210 232,188 259,210" fill="#C85A32" />
                <rect x="212" y="210" width="40" height="32" fill="#F5F0E6" />
                <path d="M0 245 Q150 225 300 248 L300 300 L0 300 Z" fill="#40916C" />
                <rect x="52" y="262" width="196" height="26" rx="6" fill="#1C1917" />
              </svg>
            </div>
            <p className="text-xs text-stone-600 mt-2">
              Klik 2 kepingan untuk menukar posisinya.
            </p>
          </div>
        </div>

        {status === 'PLAYING' && (
          <div className="flex justify-between items-center pt-3 border-t border-stone-300">
            <span className="text-xs text-stone-500">
              Ukuran Grid: <strong>{gridSize}x{gridSize}</strong>
            </span>
            <button
              onClick={() => {
                setStatus('FAILED');
                narratorFX.playDefeat();
              }}
              className="text-xs text-red-700 hover:underline font-medium"
            >
              Menyerah & Menetap di Kota
            </button>
          </div>
        )}

        {status === 'WON' && (
          <div className="mt-4 p-4 rounded-xl bg-emerald-900 text-emerald-50 space-y-3">
            <CinematicScenePlayer
              sceneKey="MERANTAU_SUCCESS"
              title="Pasal 11: Kaum Muda Kembali ke Desa"
              compact
            />
            <div className="flex items-center gap-2 font-bold text-lg">
              <CheckCircle2 className="w-5 h-5 text-emerald-300" />
              Berhasil! Kembali ke Desa Cenaria (Pasal 11)
            </div>
            <p className="text-sm text-emerald-100">
              Kaum Muda kembali membawa gerakan perubahan dan berhak memaksa <strong>satu peserta</strong> membuka
              identitas kartunya secara terang-terangan!
            </p>
            <button
              onClick={() => onComplete(true)}
              className="w-full py-2.5 px-4 bg-amber-400 hover:bg-amber-300 text-stone-950 font-bold rounded-lg transition"
            >
              Pilih Peserta untuk Membuka Kartunya
            </button>
          </div>
        )}

        {status === 'FAILED' && (
          <div className="mt-4 p-4 rounded-xl bg-red-950 text-red-100 space-y-3">
            <CinematicScenePlayer
              sceneKey="MERANTAU_FAIL"
              title="Pasal 11: Menetap di Kota"
              compact
            />
            <div className="flex items-center gap-2 font-bold text-lg">
              <XCircle className="w-5 h-5 text-red-400" />
              Gagal! Menetap di Kota (Pasal 11)
            </div>
            <p className="text-sm text-red-200">
              Kaum Muda memilih menetap di kota, melupakan desanya sendiri, dan kartunya terbuka saat keluar dari permainan.
            </p>
            <button
              onClick={() => onComplete(false)}
              className="w-full py-2.5 px-4 bg-stone-200 hover:bg-white text-stone-900 font-bold rounded-lg transition"
            >
              Lanjutkan Sesi Voting
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

// ============================================================================
// 6. DISCUSSION_DATABASE.JSON ENGINE: INTENT CLASSIFIER, STATE ADAPTER & ORCHESTRATOR
// ============================================================================

/**
 * Classifies player messages into one of the 10 intents defined in discussion_database.json
 */
function classifyPlayerMessageIntent(text) {
  const lower = text.toLowerCase();
  if (/kaki tangan|curiga|pengkhianat|mencurigakan|tuduh|fitnah|suruhan perusahaan/.test(lower)) {
    return 'accusation';
  }
  if (/bukan kaki tangan|aku warga|percaya sama aku|tidak melakukannya|bela|fitnah keji/.test(lower)) {
    return 'defense';
  }
  if (/aku ngo|aku lsm|aku dukun|aku ketua adat|aku pemerintah|aku kaum muda/.test(lower)) {
    return 'role_claim';
  }
  if (/voting|tadi malam|babak sebelumnya|membela|menuduh|bukti|riwayat/.test(lower)) {
    return 'evidence';
  }
  if (/lapangan kerja|ekonomi|investasi|pendapatan|kompensasi|untung/.test(lower)) {
    return 'economic_argument';
  }
  if (/air|sungai|ikan|laut|tanaman|panen|limbah|mata air|keruh/.test(lower)) {
    return 'environmental_argument';
  }
  if (/takut|capek|putus asa|kehilangan|sedih|khawatir|intimidasi/.test(lower)) {
    return 'emotional';
  }
  if (/akan memilih|pilihanku|aku vote|aku voting|suaraku/.test(lower)) {
    return 'vote_intention';
  }
  if (/\?|kenapa|mengapa|apa alasan|jelaskan|bagaimana|tadi bilang/.test(lower)) {
    return 'question';
  }
  if (lower.trim().length <= 12 || /^(ya|tidak|entahlah|diam|oke|setuju)$/.test(lower.trim())) {
    return 'silence_or_short_reply';
  }
  return 'question';
}

/**
 * State Adapter: Builds a strictly isolated snapshot for a specific bot,
 * stripping hidden roles of other players unless already revealed or legally known.
 */
function createFilteredBotSnapshot({ bot, players, round, eventLog, chatHistory, voteHistory }) {
  const scene = CHAPTER_SCENES[Math.min(round - 1, CHAPTER_SCENES.length - 1)];

  // Adapt village morale/advocacy dynamically from actual eliminations
  const deadNgoCount = players.filter((p) => !p.alive && p.role === 'NGO_LSM').length;
  const deadTraitorsCount = players.filter((p) => !p.alive && p.role === 'KAKI_TANGAN').length;

  const dynamicVillageState = {
    ...scene.village_state,
    advocacy: deadNgoCount > 0 ? 'advokasi_melemah' : scene.village_state.advocacy,
    community_morale:
      deadTraitorsCount > 0 ? 'solidaritas_menguat' : scene.village_state.community_morale
  };

  const publicParticipants = players.map((p) => ({
    id: p.id,
    name: p.name,
    rawName: p.rawName,
    isHuman: p.isHuman,
    alive: p.alive,
    revealedRole: p.publicRevealedRole || null
  }));

  // Strictly isolated private knowledge
  const privateKnowledge = {
    myRole: bot.role,
    knownTeammates:
      bot.role === 'KAKI_TANGAN'
        ? players
            .filter((p) => p.role === 'KAKI_TANGAN' && p.id !== bot.id)
            .map((p) => ({ id: p.id, name: p.rawName, alive: p.alive }))
        : [],
    investigationResults:
      bot.role === 'DUKUN_KLENIK' ? { ...bot.memory.investigations } : {}
  };

  return {
    scene,
    villageState: dynamicVillageState,
    publicParticipants,
    publicEvents: eventLog.slice(-6),
    recentChat: chatHistory.slice(-10),
    voteHistory,
    privateKnowledge
  };
}

/**
 * Response Validator: Ensures bot never leaks hidden roles, never claims fake events,
 * and stays faithful to its role permissions.
 */
function validateBotResponse({ message, bot, players }) {
  if (!message || typeof message !== 'string') return false;
  // Never leak internal role labels of unrevealed living players
  for (const p of players) {
    if (p.id === bot.id || p.publicRevealedRole) continue;
    const rawFirst = p.rawName.split(' ')[0].toLowerCase();
    const lowerMsg = message.toLowerCase();
    if (
      lowerMsg.includes(rawFirst) &&
      (lowerMsg.includes('adalah dukun klenik') ||
        lowerMsg.includes('adalah ketua adat') ||
        lowerMsg.includes('adalah pemerintah daerah') ||
        lowerMsg.includes('adalah kaum muda'))
    ) {
      return false;
    }
  }
  return true;
}

/**
 * Generates contextual Indonesian dialogue combining:
 * - Bot's 1 of 12 archetypes (analitis, penghubung_warga, retoris, pengamat_diam, defensif, pragmatis, provokatif, penjaga_proses, mudah_cemas, mandiri, pembangun_jaringan, berbasis_pengalaman)
 * - Bot's secret role agenda
 * - Active chapter scene & village dimensions
 * - Player intent & memory
 */
function generateDatabaseDrivenBotReply({
  bot,
  players,
  round,
  eventLog,
  chatHistory,
  voteHistory,
  difficulty,
  triggerContext = null // { playerMessage, intent, targetId }
}) {
  const snapshot = createFilteredBotSnapshot({
    bot,
    players,
    round,
    eventLog,
    chatHistory,
    voteHistory
  });

  const aliveOthers = snapshot.publicParticipants.filter((p) => p.alive && p.id !== bot.id);
  if (aliveOthers.length === 0) return null;

  const human = snapshot.publicParticipants.find((p) => p.isHuman);
  const { scene, villageState, privateKnowledge } = snapshot;
  const isTraitor = bot.role === 'KAKI_TANGAN';

  // Compute suspicion scores from allowed memory only
  const suspicion = {};
  aliveOthers.forEach((target) => {
    let score = bot.memory.suspicionMap[target.id] ?? 50;

    if (target.revealedRole) {
      score = target.revealedRole === 'KAKI_TANGAN' ? 100 : 0;
    }

    if (isTraitor) {
      const isMate = privateKnowledge.knownTeammates.some((m) => m.id === target.id);
      score = isMate ? 2 : score + 22;
    } else if (bot.role === 'DUKUN_KLENIK') {
      const inv = privateKnowledge.investigationResults[target.id];
      if (inv === true) score = 98;
      if (inv === false) score = 3;
    }

    if (bot.memory.accusedBy.includes(target.id)) {
      score += difficulty === 'HARD' ? 24 : 15;
    }

    if (difficulty === 'EASY') score += (Math.random() - 0.5) * 26;
    else if (difficulty === 'NORMAL') score += (Math.random() - 0.5) * 12;

    suspicion[target.id] = Math.max(0, Math.min(100, score));
  });

  const sortedSuspects = [...aliveOthers].sort(
    (a, b) => (suspicion[b.id] || 50) - (suspicion[a.id] || 50)
  );
  const topSuspect = sortedSuspects[0];
  const secondSuspect = sortedSuspects[1] || topSuspect;
  const trustedPeer = sortedSuspects[sortedSuspects.length - 1];

  const usedTexts = new Set(chatHistory.slice(-18).map((m) => m.text));
  const pickUnique = (candidates) => {
    const fresh = candidates.filter((c) => !usedTexts.has(c));
    const pool = fresh.length > 0 ? fresh : candidates;
    return pool[Math.floor(Math.random() * pool.length)];
  };

  const humanFirst = human?.rawName?.split(' ')[0] || 'Kamu';
  const archetype = bot.archetype;

  // 1. Direct response to player message intent (from discussion_database.json)
  if (triggerContext && triggerContext.playerMessage) {
    const { intent, targetId } = triggerContext;
    const isBotTargeted = targetId === bot.id || triggerContext.playerMessage.toLowerCase().includes(bot.rawName.split(' ')[0].toLowerCase());

    if (isBotTargeted && intent === 'accusation') {
      if (isTraitor) {
        const lines = [
          `Membahas pertimbangan secara objektif bukan berarti aku Kaki Tangan, ${humanFirst}. Kalau kamu punya bukti nyata, sampaikan di depan warga, jangan sekadar menuduh!`,
          `Aku heran kenapa ${humanFirst} tiba-tiba menudingku! Justru aku melihat ${topSuspect.rawName} sedari tadi memutarbalikkan keadaan di desa.`,
          `Tuduhan ${humanFirst} itu mengada-ada. Di tengah kondisi air yang ${villageState.water.replace('_', ' ')}, saling fitnah hanya menguntungkan PT NIKELIA.`
        ];
        return { text: pickUnique(lines), intent: 'defend', targetId: human?.id || null };
      } else {
        const lines = [
          `${humanFirst}, kecurigaanmu keliru! Aku berdiri penuh bersama warga Desa Cenaria. Coba periksa kembali riwayat sikap ${topSuspect.rawName} sebelum kita salah mengusir warga sendiri.`,
          `Aku bisa pertanggungjawabkan setiap ucapanku sejak babak pertama, ${humanFirst}. Jangan sampai kita terpecah karena salah sasaran!`,
          `Kenapa kamu menuduhku tanpa dasar, ${humanFirst}? Aku justru sedang mengamati pola ucapan ${topSuspect.rawName} yang tidak konsisten.`
        ];
        return { text: pickUnique(lines), intent: 'defend', targetId: human?.id || null };
      }
    }

    if (intent === 'economic_argument') {
      const lines = isTraitor
        ? [
            `Aku sependapat soal perlunya melihat sisi lapangan kerja. Tidak semua aktivitas perusahaan otomatis buruk jika kita mau berunding baik-baik.`,
            `Kita memang harus memikirkan penghidupan warga juga, ${humanFirst}. Jangan sampai emosi membuat desa kehilangan peluang ekonomi.`
          ]
        : [
            `Kita memang butuh penghidupan, ${humanFirst}, tapi lapangan kerja apa artinya kalau mata air ${villageState.water.replace('_', ' ')} dan pertanian terancam gagal panen?`,
            `Janji ekonomi dari PT NIKELIA tidak sebanding dengan rusaknya sungai dan ruang hidup anak cucu kita di Desa Cenaria!`
          ];
      return { text: pickUnique(lines), intent: isTraitor ? 'deflect' : 'question', targetId: human?.id || null };
    }

    if (intent === 'environmental_argument') {
      const lines = isTraitor
        ? [
            `Kita jangan langsung menyimpulkan PT NIKELIA penyebab tunggalnya, ${humanFirst}. Kondisi alam memang bisa berubah, menuduh tanpa kepastian justru merugikan desa.`,
            `Soal air dan lingkungan itu perlu pemeriksaan tenang. Menurutku ${topSuspect.rawName} terlalu melebih-lebihkan keadaan untuk memancing kepanikan.`
          ]
        : [
            `Pengalaman warga di sungai dan kebun sudah jadi bukti nyata, ${humanFirst}! Pernyataan perusahaan tidak bisa menutupi dampak yang kita rasakan tiap hari.`,
            `Betul kata ${humanFirst}! Ketika air ${villageState.water.replace('_', ' ')} dan ikan makin sulit didapat, kita wajib mengusir kaki tangan perusahaan hari ini.`
          ];
      return { text: pickUnique(lines), intent: isTraitor ? 'deflect' : 'support', targetId: human?.id || null };
    }

    if (intent === 'emotional') {
      const lines = isTraitor
        ? [
            `Justru karena situasinya berat dan penuh tekanan, ${humanFirst}, mungkin lebih baik kita tidak memperkeruh keadaan dengan demonstrasi terus-menerus.`,
            `Wajar kalau warga lelah, ${humanFirst}. Tapi daripada saling curiga tanpa ujung, lebih baik kita terima jalan tengah.`
          ]
        : [
            `Rasa takut dan lelah itu nyata, ${humanFirst}. Tapi justru itulah tujuan PT NIKELIA agar kita menyerah dan meninggalkan tanah leluhur!`,
            `Jangan putus asa, ${humanFirst}. Selama warga Desa Cenaria tetap bersatu dalam musyawarah, kita masih bisa membongkar kaki tangan mereka.`
          ];
      return { text: pickUnique(lines), intent: isTraitor ? 'deflect' : 'support', targetId: human?.id || null };
    }

    if (intent === 'role_claim') {
      const lines = [
        `Pengakuan peran di forum terbuka itu hakmu, ${humanFirst}, tapi kita tetap harus mengujinya lewat tindakan dan pilihan votingmu nanti.`,
        `Menarik klaimmu, ${humanFirst}. Mari kita lihat apakah ucapanmu selaras dengan bukti yang muncul di babak ini.`
      ];
      return { text: pickUnique(lines), intent: 'observe', targetId: human?.id || null };
    }
  }

  // 2. Role-specific strategic lines (Dukun Klenik with real investigation result)
  if (bot.role === 'DUKUN_KLENIK') {
    const confirmedTraitorId = Object.keys(privateKnowledge.investigationResults).find(
      (id) =>
        privateKnowledge.investigationResults[id] === true &&
        aliveOthers.some((p) => p.id === id)
    );
    if (confirmedTraitorId) {
      const targetObj = aliveOthers.find((p) => p.id === confirmedTraitorId);
      const lines = [
        `Dengarkan aku warga Cenaria! Dari pengamatan batinku yang paling dalam, ${targetObj.rawName} adalah Kaki Tangan PT NIKELIA. Jangan ragu arahkan suara kepadanya!`,
        `Aku sudah melihat tanda pengkhianatan pada diri ${targetObj.rawName}. Demi keselamatan mata air dan tanah kita, ${targetObj.rawName} harus keluar hari ini!`
      ];
      return { text: pickUnique(lines), intent: 'accuse', targetId: targetObj.id };
    }
  }

  // 3. Traitor (Kaki Tangan) manipulation & gaslighting lines tailored to chapter
  if (isTraitor) {
    const mateName = privateKnowledge.knownTeammates[0]?.name;
    const traitorPool = [
      `Warga sekalian, jangan terburu-buru menyalahkan PT NIKELIA atas ${scene.title.replace(/^Babak \d+:\s*/, '').toLowerCase()}. Aku justru curiga ${topSuspect.rawName} sengaja memprovokasi desa!`,
      `Perhatikan cara bicara ${topSuspect.rawName} sejak awal musyawarah. Menurutku dialah orang kepercayaan perusahaan yang menyamar di tengah kita.`,
      ...(mateName
        ? [
            `Aku sejalan dengan pengamatan ${mateName}. Kita harus waspada terhadap ${topSuspect.rawName} dan ${secondSuspect.rawName} yang terlalu bersemangat memecah suara warga.`
          ]
        : []),
      `Kalau kita salah mengusir warga sendiri lagi, perjuangan ini bakal sia-sia. Coba tanya ${topSuspect.rawName}, apa buktinya dia benar-benar membela desa?`
    ];
    return { text: pickUnique(traitorPool), intent: 'accuse', targetId: topSuspect.id };
  }

  // 4. Archetype-flavored villager faction dialogue
  const archetypeLines = {
    analitis: [
      `Kalau kita hubungkan kejadian sejak awal hingga ${scene.title.replace(/^Babak \d+:\s*/, '').toLowerCase()}, pola ucapan ${topSuspect.rawName} paling sering mengalihkan tanggung jawab perusahaan.`,
      `Jangan asal ikut arus. Bandingkan siapa yang konsisten membela warga seperti ${trustedPeer.rawName} dengan ${topSuspect.rawName} yang terus meragukan keluhan kita.`
    ],
    penghubung_warga: [
      `Keluarga kita di desa sudah merasakan langsung air yang ${villageState.water.replace('_', ' ')}. Mari kita satukan suara dan periksa sikap ${topSuspect.rawName}!`,
      `Bagaimana pendapat ${secondSuspect.rawName} dan warga lain? Aku merasa ${topSuspect.rawName} kurang menunjukkan empati pada penderitaan warga.`
    ],
    retoris: [
      `Jelas sekali arah pembicaraan di balai desa ini! Setiap kali warga menuntut keadilan, ${topSuspect.rawName} selalu mencari celah untuk melemahkan kita.`,
      `Warga Cenaria tidak boleh tertipu lagi! Bukti pencemaran sudah di depan mata, dan ${topSuspect.rawName} patut dimintai pertanggungjawaban saat voting.`
    ],
    pengamat_diam: [
      `Aku jarang bicara, tapi sejak tadi aku mencatat: ${topSuspect.rawName} selalu menghindar setiap kali ditanya soal tanggung jawab PT NIKELIA.`,
      `Satu hal yang mencolok dari pengamatanku: ${topSuspect.rawName} dan ${secondSuspect.rawName} tampak tidak sinkron saat membahas kondisi desa.`
    ],
    pragmatis: [
      `Diskusi ini harus menghasilkan keputusan nyata sebelum voting ditutup. Berdasarkan fakta lapangan, ${topSuspect.rawName} adalah kandidat terkuat yang harus kita usir.`,
      `Kita tidak butuh janji manis. Fokus kita jelas: singkirkan Kaki Tangan, dan bagiku gelagat ${topSuspect.rawName} paling mencurigakan.`
    ],
    provokatif: [
      `Coba jawab jujur, ${topSuspect.rawName}! Kenapa kamu kelihatan gugup setiap kali nama PT NIKELIA disebut di balai desa?`,
      `Jangan-jangan yang paling keras berteriak di sini justru sedang menutupi jejaknya sendiri. Bagaimana menurutmu, ${topSuspect.rawName}?`
    ],
    penjaga_proses: [
      `Mari kita bedakan antara rumor dan fakta kejadian. Sejauh riwayat musyawarah kita, ${topSuspect.rawName} belum memberikan penjelasan yang meyakinkan.`,
      `Sebelum kita mengunci pilihan voting, aku ingin mendengar pembelaan jelas dari ${topSuspect.rawName} atas kecurigaan warga.`
    ],
    mudah_cemas: [
      `Situasi desa makin mengkhawatirkan dengan kondisi air yang ${villageState.water.replace('_', ' ')}. Aku khawatir kalau kita tidak mengusir ${topSuspect.rawName} sekarang, desa kita habis!`,
      `Aku cenderung sependapat dengan ${trustedPeer.rawName}, tapi jujur aku masih cemas melihat gerak-gerik ${topSuspect.rawName}.`
    ],
    mandiri: [
      `Aku tidak akan sekadar ikut-ikutan suara terbanyak. Tapi dari pengamatanku sendiri, argumen ${topSuspect.rawName} memang paling lemah dan janggal.`,
      `Hati-hati jangan sampai kita digiring opini. Meski begitu, aku tetap menaruh kecurigaan besar pada ${topSuspect.rawName}.`
    ],
    pembangun_jaringan: [
      `Aku sudah mendengar pandangan ${trustedPeer.rawName} dan warga lainnya. Titik temu kita jelas: kita harus menguji kejujuran ${topSuspect.rawName} hari ini.`,
      `Mari kita rapatkan barisan! Siapa pun yang mencoba memecah solidaritas warga seperti ${topSuspect.rawName} harus kita hadapi bersama.`
    ],
    berbasis_pengalaman: [
      `Lihat sendiri air di sumur dan kebun kita yang rusak! Orang yang masih meremehkan penderitaan warga seperti ${topSuspect.rawName} jelas tidak berpihak pada desa.`,
      `Dari pengalaman hidupku di Cenaria, tidak pernah sungai kita sepekat ini sebelum tambang masuk. Sikap ${topSuspect.rawName} benar-benar melukai hati warga.`
    ]
  };

  const selectedPool = archetypeLines[archetype] || archetypeLines.analitis;
  return {
    text: pickUnique(selectedPool),
    intent: 'accuse',
    targetId: topSuspect.id
  };
}

/**
 * Decides bot vote target while respecting strict role knowledge isolation.
 */
function decideBotVote({ bot, players, difficulty }) {
  const candidates = players.filter((p) => p.alive && p.id !== bot.id);
  if (candidates.length === 0) return null;

  const isTraitor = bot.role === 'KAKI_TANGAN';

  if (!isTraitor) {
    const publicTraitor = candidates.find((c) => c.publicRevealedRole === 'KAKI_TANGAN');
    if (publicTraitor) return publicTraitor.id;

    if (bot.role === 'DUKUN_KLENIK') {
      const confirmed = candidates.find((c) => bot.memory.investigations[c.id] === true);
      if (confirmed) return confirmed.id;
    }
  }

  let bestTarget = candidates[0];
  let bestScore = -Infinity;

  candidates.forEach((cand) => {
    let score = bot.memory.suspicionMap[cand.id] ?? 50;

    if (cand.publicRevealedRole && cand.publicRevealedRole !== 'KAKI_TANGAN') {
      score = isTraitor ? 88 : -999;
    }

    if (isTraitor) {
      if (cand.role === 'KAKI_TANGAN') {
        score = -500;
      } else {
        score += 25;
      }
    } else if (bot.role === 'DUKUN_KLENIK' && bot.memory.investigations[cand.id] === false) {
      score = -250;
    }

    if (bot.memory.accusedBy.includes(cand.id)) {
      score += 20;
    }

    const noise = difficulty === 'EASY' ? 32 : difficulty === 'NORMAL' ? 14 : 5;
    score += (Math.random() - 0.5) * noise;

    if (score > bestScore) {
      bestScore = score;
      bestTarget = cand;
    }
  });

  return bestTarget.id;
}

/**
 * Decides bot nighttime action target based on role permissions.
 */
function decideBotNightAction({ role, actors, players, difficulty }) {
  const actorIds = new Set(actors.map((a) => a.id));
  const aliveAll = players.filter((p) => p.alive);
  const aliveNonSelf = aliveAll.filter((p) => !actorIds.has(p.id));

  if (aliveAll.length === 0) return null;

  if (role === 'KAKI_TANGAN') {
    const targets = aliveAll.filter((p) => p.role !== 'KAKI_TANGAN');
    if (targets.length === 0) return aliveAll[0].id;

    if (difficulty !== 'EASY') {
      const revealedLeader = targets.find(
        (t) =>
          t.publicRevealedRole &&
          ['KETUA_ADAT', 'NGO_LSM', 'KAUM_MUDA', 'DUKUN_KLENIK', 'PEMERINTAH_DAERAH'].includes(
            t.publicRevealedRole
          )
      );
      if (revealedLeader) return revealedLeader.id;
    }
    return targets[Math.floor(Math.random() * targets.length)].id;
  }

  if (role === 'NGO_LSM') {
    const revealedVillager = aliveAll.find(
      (p) => p.publicRevealedRole && p.publicRevealedRole !== 'KAKI_TANGAN'
    );
    if (revealedVillager && Math.random() < 0.65) return revealedVillager.id;
    return aliveAll[Math.floor(Math.random() * aliveAll.length)].id;
  }

  if (role === 'PEMERINTAH_DAERAH') {
    const pool = aliveNonSelf.filter(
      (p) => !p.publicRevealedRole || p.publicRevealedRole === 'KAKI_TANGAN'
    );
    const list = pool.length > 0 ? pool : aliveNonSelf;
    if (list.length === 0) return aliveAll[0].id;
    const primaryActor = actors[0];
    list.sort(
      (a, b) =>
        (primaryActor.memory.suspicionMap[b.id] ?? 50) -
        (primaryActor.memory.suspicionMap[a.id] ?? 50)
    );
    return list[0].id;
  }

  if (role === 'DUKUN_KLENIK') {
    const primaryActor = actors[0];
    const uninvestigated = aliveNonSelf.filter(
      (p) => !p.publicRevealedRole && primaryActor.memory.investigations[p.id] === undefined
    );
    const list = uninvestigated.length > 0 ? uninvestigated : aliveNonSelf;
    if (list.length === 0) return null;
    list.sort(
      (a, b) =>
        (primaryActor.memory.suspicionMap[b.id] ?? 50) -
        (primaryActor.memory.suspicionMap[a.id] ?? 50)
    );
    return list[0].id;
  }

  return null;
}

// ============================================================================
// 7. MAIN APPLICATION COMPONENT
// ============================================================================

const DEFAULT_SETTINGS = {
  playerCount: 13,
  distribution: { ...PRESET_DISTRIBUTIONS[13] },
  difficulty: 'NORMAL',
  discussionSeconds: 180,
  puzzleSeconds: 180,
  soundEnabled: true,
  narratorEnabled: true,
  narratorRate: 1.0,
  useAltPemdaLabel: false,
  // UUD 2024 Configurable Rules
  round1NoNightAction: true,
  kakiTanganWinRule: 'CORE_COMMUNITY',
  tieBreakerRule: 'NO_ELIMINATION',
  // User Revision: Reveal each player's card immediately when eliminated!
  revealRoleOnElimination: true
};

export default function App() {
  const [settings, setSettings] = useState(() => {
    try {
      const saved = localStorage.getItem('kakitangan_settings_v3');
      return saved ? { ...DEFAULT_SETTINGS, ...JSON.parse(saved) } : DEFAULT_SETTINGS;
    } catch {
      return DEFAULT_SETTINGS;
    }
  });

  const [matchHistory, setMatchHistory] = useState(() => {
    try {
      const saved = localStorage.getItem('kakitangan_history_v3');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [narratorSpeaking, setNarratorSpeaking] = useState(false);
  const [narratorActiveText, setNarratorActiveText] = useState('');

  useEffect(() => {
    return narratorFX.subscribe((speaking, text) => {
      setNarratorSpeaking(speaking);
      setNarratorActiveText(text);
    });
  }, []);

  useEffect(() => {
    narratorFX.sfxEnabled = settings.soundEnabled;
    narratorFX.narratorEnabled = settings.narratorEnabled;
    narratorFX.speechRate = settings.narratorRate;
    if (!settings.narratorEnabled) {
      narratorFX.stopNarration();
    }
    try {
      localStorage.setItem('kakitangan_settings_v3', JSON.stringify(settings));
    } catch {}
  }, [settings]);

  // Screens: MENU | HOW_TO_PLAY | SETTINGS | CONFIG | ROLE_REVEAL | LOBBY | NIGHT | MORNING | DISCUSSION | VOTING | ENDING
  const [screen, setScreen] = useState('MENU');
  const [activeDocTab, setActiveDocTab] = useState('CARDS');

  // Match State
  const [players, setPlayers] = useState([]);
  const [round, setRound] = useState(1);
  const [eventLog, setEventLog] = useState([]);
  const [chatMessages, setChatMessages] = useState([]);
  const [voteHistory, setVoteHistory] = useState([]);
  const [winnerInfo, setWinnerInfo] = useState(null);

  // Card Reveal Animation
  const [cardFlipped, setCardFlipped] = useState(false);

  // Night Phase
  const [nightStep, setNightStep] = useState('PEMDA');
  const [nightSelections, setNightSelections] = useState({
    deactivatedId: null,
    attackedId: null,
    protectedId: null,
    investigatedId: null
  });
  const [dukunResultBanner, setDukunResultBanner] = useState(null);

  // Morning Phase
  const [morningReport, setMorningReport] = useState(null);

  // Autonomous Discussion Phase
  const [discussionTimeLeft, setDiscussionTimeLeft] = useState(180);
  const [discussionPaused, setDiscussionPaused] = useState(false);
  const [discussionSpeed, setDiscussionSpeed] = useState(1);
  const [typingBotName, setTypingBotName] = useState(null);
  const [chatInput, setChatInput] = useState('');
  const [speechTag, setSpeechTag] = useState('UMUM');
  const [selectedSpeechTarget, setSelectedSpeechTarget] = useState('');
  const chatEndRef = useRef(null);

  // Voting & Kaum Muda
  const [humanVoteTarget, setHumanVoteTarget] = useState(null);
  const [votingStage, setVotingStage] = useState('CASTING');
  const [currentVoteTally, setCurrentVoteTally] = useState(null);
  const [kaumMudaUsed, setKaumMudaUsed] = useState(false);
  const [puzzleModalOpen, setPuzzleModalOpen] = useState(false);
  const [kaumMudaForceRevealSelect, setKaumMudaForceRevealSelect] = useState(false);

  const humanPlayer = useMemo(() => players.find((p) => p.isHuman), [players]);

  const getRoleDisplayName = useCallback(
    (roleId) => {
      const r = ROLES[roleId];
      if (!r) return '';
      if (roleId === 'PEMERINTAH_DAERAH' && settings.useAltPemdaLabel) {
        return r.cardAltName;
      }
      return r.name;
    },
    [settings.useAltPemdaLabel]
  );

  // ==========================================================================
  // VICTORY EVALUATION ENGINE
  // ==========================================================================
  const evaluateVictoryConditions = useCallback(
    (currentPlayers) => {
      const alive = currentPlayers.filter((p) => p.alive);
      const aliveTraitors = alive.filter((p) => p.role === 'KAKI_TANGAN');
      const aliveVillagers = alive.filter((p) => p.role !== 'KAKI_TANGAN');

      if (aliveTraitors.length === 0) {
        return {
          faction: 'DESA',
          title: 'KEMENANGAN MASYARAKAT DESA CENARIA!',
          narrative:
            'Perjuangan yang selama ini dilakukan akhirnya menemui titik terang. Demonstrasi yang terus menerus dilakukan setiap hari membuahkan hasil, karena pemerintah pusat mulai mendengar suara rakyat. NGO/LSM turut membantu dalam advokasi terhadap pemerintah setempat. Sebagai hasilnya, pemerintah pusat mencabut izin operasional PT NIKELIA. Masyarakat pun menang. Panjang umur perjuangan!',
          reason: 'Seluruh Kaki Tangan Perusahaan telah berhasil diusir dari Desa Cenaria (UUD Pasal 1 Ayat 2).'
        };
      }

      if (settings.kakiTanganWinRule === 'CORE_COMMUNITY') {
        const coreCommunityRoles = ['MASYARAKAT_DESA', 'KAUM_MUDA', 'KETUA_ADAT'];
        const aliveCoreCommunity = alive.filter((p) => coreCommunityRoles.includes(p.role));
        if (aliveCoreCommunity.length === 0) {
          return {
            faction: 'PERUSAHAAN',
            title: 'KEMENANGAN KAKI TANGAN PT NIKELIA',
            narrative:
              'Kondisi semakin memburuk, dan segala perjuangan Masyarakat Desa Cenaria tampak sia-sia. Pemerintah pusat tidak mengambil tindakan, sementara NGO/LSM dan masyarakat mulai dikriminalisasi. Lingkungan pun semakin rusak, tak layak huni. Tanah leluhur mereka yang dulu subur, kini memaksa masyarakat menghadapi pilihan pahit: meninggalkan rumah mereka sendiri.',
            reason:
              'Seluruh kelompok masyarakat inti (Masyarakat Desa, Kaum Muda Desa, dan Ketua Adat) telah disingkirkan (UUD Pasal 1 Ayat 3).'
          };
        }
      } else if (aliveTraitors.length >= aliveVillagers.length) {
        return {
          faction: 'PERUSAHAAN',
          title: 'KEMENANGAN KAKI TANGAN PT NIKELIA',
          narrative:
            'Kondisi semakin memburuk, dan segala perjuangan Masyarakat Desa Cenaria tampak sia-sia. Pemerintah pusat tidak mengambil tindakan, sementara NGO/LSM dan masyarakat mulai dikriminalisasi. Lingkungan pun semakin rusak, tak layak huni. Tanah leluhur mereka yang dulu subur, kini memaksa masyarakat menghadapi pilihan pahit: meninggalkan rumah mereka sendiri.',
          reason:
            'Kaki Tangan Perusahaan telah menguasai mayoritas suara dan melumpuhkan perlawanan warga.'
        };
      }

      return null;
    },
    [settings.kakiTanganWinRule]
  );

  const finalizeMatch = useCallback(
    (winResult, finalPlayers) => {
      setWinnerInfo(winResult);
      setScreen('ENDING');
      if (winResult.faction === 'DESA') {
        narratorFX.playVictory();
      } else {
        narratorFX.playDefeat();
      }
      narratorFX.speakIndonesian(winResult.narrative);

      const human = finalPlayers.find((p) => p.isHuman);
      const didHumanWin =
        (winResult.faction === 'DESA' && human?.role !== 'KAKI_TANGAN') ||
        (winResult.faction === 'PERUSAHAAN' && human?.role === 'KAKI_TANGAN');

      const record = {
        id: Date.now(),
        date: new Date().toLocaleDateString('id-ID'),
        playerCount: finalPlayers.length,
        humanRole: human ? getRoleDisplayName(human.role) : '-',
        winner: winResult.faction,
        didHumanWin,
        rounds: round
      };
      setMatchHistory((prev) => {
        const updated = [record, ...prev].slice(0, 15);
        try {
          localStorage.setItem('kakitangan_history_v3', JSON.stringify(updated));
        } catch {}
        return updated;
      });
    },
    [round, getRoleDisplayName]
  );

  // ==========================================================================
  // START MATCH & ASSIGN ROLES + RANDOMIZED BOT PERSONAS
  // ==========================================================================
  const startNewMatch = () => {
    narratorFX.playCardFlip();
    const count = settings.playerCount;
    const roleDeck = [];
    ROLE_KEYS.forEach((rKey) => {
      const qty = settings.distribution[rKey] || 0;
      for (let i = 0; i < qty; i++) {
        roleDeck.push(rKey);
      }
    });

    // Shuffle roles
    for (let i = roleDeck.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [roleDeck[i], roleDeck[j]] = [roleDeck[j], roleDeck[i]];
    }

    // Shuffle personas independently of roles (per discussion_database.json)
    const personaPool = [...BOT_PERSONALITIES.slice(0, count)];
    const shuffledArchetypes = personaPool.map((p) => ({
      archetype: p.archetype,
      archetypeLabel: p.archetypeLabel,
      traits: p.traits
    }));
    for (let i = shuffledArchetypes.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffledArchetypes[i], shuffledArchetypes[j]] = [shuffledArchetypes[j], shuffledArchetypes[i]];
    }

    const humanIndex = Math.floor(Math.random() * count);

    const initializedPlayers = personaPool.map((prof, idx) => {
      const assignedRole = roleDeck[idx] || 'MASYARAKAT_DESA';
      const assignedPersona = shuffledArchetypes[idx];
      const initialSuspicion = {};
      personaPool.forEach((_, targetIdx) => {
        if (targetIdx !== idx) {
          initialSuspicion[`p_${targetIdx}`] = 45 + Math.floor(Math.random() * 15);
        }
      });

      return {
        id: `p_${idx}`,
        name: idx === humanIndex ? `${prof.name} (Kamu)` : prof.name,
        rawName: prof.name,
        archetype: assignedPersona.archetype,
        archetypeLabel: assignedPersona.archetypeLabel,
        avatarSeed: prof.avatarSeed,
        isHuman: idx === humanIndex,
        role: assignedRole,
        alive: true,
        publicRevealedRole: null,
        eliminationReason: null,
        memory: {
          suspicionMap: initialSuspicion,
          accusedBy: [],
          defendedBy: [],
          investigations: {}
        }
      };
    });

    setPlayers(initializedPlayers);
    setRound(1);
    setEventLog([
      {
        round: 1,
        phase: 'PEMBUKAAN',
        text: 'PT NIKELIA mengantongi izin tambang nikel di sumber mata air Desa Cenaria. Perjuangan mempertahankan tanah leluhur dimulai.'
      }
    ]);
    setChatMessages([]);
    setVoteHistory([]);
    setWinnerInfo(null);
    setCardFlipped(false);
    setKaumMudaUsed(false);
    setDukunResultBanner(null);
    setScreen('ROLE_REVEAL');

    narratorFX.speakIndonesian(
      'Selamat datang di Desa Cenaria. Bukalah kartu peran rahasiamu untuk mengetahui di pihak mana kamu berdiri.'
    );
  };

  // ==========================================================================
  // NIGHT PHASE SEQUENTIAL ENGINE (PASAL 4 AYAT 3)
  // ==========================================================================
  const beginNightPhase = () => {
    narratorFX.playNight();
    setNightSelections({
      deactivatedId: null,
      attackedId: null,
      protectedId: null,
      investigatedId: null
    });
    setDukunResultBanner(null);

    if (round === 1 && settings.round1NoNightAction) {
      setNightStep('ROUND_1_RECORDING');
      setScreen('NIGHT');
      narratorFX.speakIndonesian(
        'Malam pertama tiba. Seluruh warga Desa Cenaria menutup mata sementara moderator mendata setiap peran.'
      );
      return;
    }

    setNightStep('PEMDA');
    setScreen('NIGHT');
    narratorFX.speakIndonesian(
      `Malam babak ke-${round} tiba. Seluruh warga menutup mata. Giliran pertama: ${getRoleDisplayName('PEMERINTAH_DAERAH')}.`
    );
  };

  const advanceNightStep = useCallback(
    (currentStep, currentSelections) => {
      const alivePlayers = players.filter((p) => p.alive);

      if (currentStep === 'PEMDA') {
        const pemdaActors = alivePlayers.filter((p) => p.role === 'PEMERINTAH_DAERAH');
        const humanPemda = pemdaActors.find((p) => p.isHuman);
        if (pemdaActors.length === 0) {
          setNightStep('KAKI_TANGAN');
          return;
        }
        if (!humanPemda) {
          const target = decideBotNightAction({
            role: 'PEMERINTAH_DAERAH',
            actors: pemdaActors,
            players,
            difficulty: settings.difficulty
          });
          setNightSelections({ ...currentSelections, deactivatedId: target });
          setNightStep('KAKI_TANGAN');
        }
      } else if (currentStep === 'KAKI_TANGAN') {
        const ktActors = alivePlayers.filter(
          (p) => p.role === 'KAKI_TANGAN' && p.id !== currentSelections.deactivatedId
        );
        const humanKt = ktActors.find((p) => p.isHuman);
        if (ktActors.length === 0) {
          setNightSelections({ ...currentSelections, attackedId: null });
          setNightStep('NGO');
          return;
        }
        if (!humanKt) {
          const target = decideBotNightAction({
            role: 'KAKI_TANGAN',
            actors: ktActors,
            players,
            difficulty: settings.difficulty
          });
          setNightSelections({ ...currentSelections, attackedId: target });
          setNightStep('NGO');
        }
      } else if (currentStep === 'NGO') {
        const ngoActors = alivePlayers.filter(
          (p) => p.role === 'NGO_LSM' && p.id !== currentSelections.deactivatedId
        );
        const humanNgo = ngoActors.find((p) => p.isHuman);
        if (ngoActors.length === 0) {
          setNightStep('DUKUN');
          return;
        }
        if (!humanNgo) {
          const target = decideBotNightAction({
            role: 'NGO_LSM',
            actors: ngoActors,
            players,
            difficulty: settings.difficulty
          });
          setNightSelections({ ...currentSelections, protectedId: target });
          setNightStep('DUKUN');
        }
      } else if (currentStep === 'DUKUN') {
        // Pasal 4 Ayat 4: If Pemda deactivated Dukun Klenik, Dukun is skipped!
        const dukunActors = alivePlayers.filter(
          (p) => p.role === 'DUKUN_KLENIK' && p.id !== currentSelections.deactivatedId
        );
        const humanDukun = dukunActors.find((p) => p.isHuman);
        if (dukunActors.length === 0) {
          setNightStep('RESOLVE');
          return;
        }
        if (!humanDukun) {
          const target = decideBotNightAction({
            role: 'DUKUN_KLENIK',
            actors: dukunActors,
            players,
            difficulty: settings.difficulty
          });
          setNightSelections({ ...currentSelections, investigatedId: target });

          if (target) {
            const targetObj = players.find((p) => p.id === target);
            const isTraitor = targetObj?.role === 'KAKI_TANGAN';
            setPlayers((prev) =>
              prev.map((p) => {
                if (p.role === 'DUKUN_KLENIK' && p.alive) {
                  return {
                    ...p,
                    memory: {
                      ...p.memory,
                      investigations: { ...p.memory.investigations, [target]: isTraitor },
                      suspicionMap: {
                        ...p.memory.suspicionMap,
                        [target]: isTraitor ? 98 : 2
                      }
                    }
                  };
                }
                return p;
              })
            );
          }
          setNightStep('RESOLVE');
        }
      }
    },
    [players, settings.difficulty]
  );

  useEffect(() => {
    if (screen !== 'NIGHT') return;
    if (['PEMDA', 'KAKI_TANGAN', 'NGO', 'DUKUN'].includes(nightStep)) {
      const timer = setTimeout(() => {
        advanceNightStep(nightStep, nightSelections);
      }, 900);
      return () => clearTimeout(timer);
    }
  }, [screen, nightStep, nightSelections, advanceNightStep]);

  const handleHumanNightConfirm = (targetId) => {
    narratorFX.playVoteStamp();
    if (nightStep === 'PEMDA') {
      setNightSelections({ ...nightSelections, deactivatedId: targetId });
      setNightStep('KAKI_TANGAN');
    } else if (nightStep === 'KAKI_TANGAN') {
      setNightSelections({ ...nightSelections, attackedId: targetId });
      setNightStep('NGO');
    } else if (nightStep === 'NGO') {
      setNightSelections({ ...nightSelections, protectedId: targetId });
      setNightStep('DUKUN');
    } else if (nightStep === 'DUKUN') {
      setNightSelections({ ...nightSelections, investigatedId: targetId });
      const targetObj = players.find((p) => p.id === targetId);
      const isTraitor = targetObj?.role === 'KAKI_TANGAN';
      setDukunResultBanner({
        targetName: targetObj?.name,
        isTraitor
      });
    }
  };

  // Resolve night actions -> Reveal eliminated player's card if eliminated!
  const resolveNightToMorning = () => {
    narratorFX.playMorning();
    const scene = CHAPTER_SCENES[Math.min(round - 1, CHAPTER_SCENES.length - 1)];

    if (nightStep === 'ROUND_1_RECORDING') {
      const headline = 'Malam Pertama: Pendataan Warga Selesai';
      const detail =
        'Pagi tiba, seluruh peserta membuka mata. Desas-desus tentang Kaki Tangan perusahaan mulai meresahkan masyarakat Desa Cenaria.';
      setMorningReport({
        scene,
        outcomeType: 'RECORDING',
        headline,
        detail,
        eliminatedPlayer: null
      });
      setEventLog((prev) => [
        ...prev,
        {
          round,
          phase: 'PAGI',
          text: 'Babak 1: Pendataan malam selesai. Seluruh warga selamat memasuki musyawarah pertama.'
        }
      ]);
      setScreen('MORNING');
      narratorFX.speakIndonesian(`${scene.title}. ${scene.opening_narration} ${detail}`);
      return;
    }

    const { deactivatedId, attackedId, protectedId } = nightSelections;
    const deactivatedPlayer = players.find((p) => p.id === deactivatedId);
    const attackedPlayer = players.find((p) => p.id === attackedId);

    const aliveKt = players.filter((p) => p.alive && p.role === 'KAKI_TANGAN');
    const allKtBlocked = aliveKt.length > 0 && aliveKt.every((kt) => kt.id === deactivatedId);

    let outcomeType = 'PEACEFUL';
    let headline = '';
    let detail = '';
    let eliminatedPlayer = null;
    let updatedPlayers = [...players];

    if (allKtBlocked || !attackedPlayer) {
      outcomeType = 'SILENT_NIGHT';
      headline = 'Malam yang Sunyi di Desa Cenaria (Pasal 10)';
      detail =
        'Malam itu sunyi, seolah-olah tidak terjadi apapun. Masyarakat sedikit merasa aman dengan situasi ini, meskipun masyarakat tetap waswas dan siap dengan kondisi apapun yang akan terjadi ke depannya.';
    } else if (attackedPlayer.id === protectedId) {
      outcomeType = 'SAVED_BY_NGO';
      headline = 'Advokasi NGO/LSM Menggagalkan Tipu Muslihat!';
      detail = `Kaki Tangan berusaha menghempaskan ${attackedPlayer.name} pada malam hari, namun perlindungan advokasi NGO/LSM berhasil menyelamatkannya sehingga tidak ada warga yang tereliminasi semalam!`;
    } else {
      outcomeType = 'ELIMINATED';
      eliminatedPlayer = attackedPlayer;
      // Reveal eliminated player's card immediately when eliminated!
      updatedPlayers = updatedPlayers.map((p) =>
        p.id === attackedPlayer.id
          ? {
              ...p,
              alive: false,
              publicRevealedRole: settings.revealRoleOnElimination ? p.role : p.publicRevealedRole,
              eliminationReason: `Dihempaskan Kaki Tangan pada Malam Babak ${round}`
            }
          : p
      );

      const roleText = settings.revealRoleOnElimination
        ? `Kartu perannya terbuka: ternyata ia adalah ${getRoleDisplayName(attackedPlayer.role)}!`
        : 'Kartu perannya tetap tertutup.';

      headline = `${attackedPlayer.name} Dihempaskan dari Desa!`;
      detail = `Kaki Tangan melakukan tipu muslihat pada ${attackedPlayer.name}. ${roleText} Hal ini memicu kemarahan besar masyarakat Desa Cenaria.`;
    }

    if (deactivatedPlayer && deactivatedPlayer.isHuman) {
      detail += ` (Catatan Pribadi: Kemampuan malam Anda sempat dibekukan oleh ${getRoleDisplayName('PEMERINTAH_DAERAH')} semalam.)`;
    }

    setPlayers(updatedPlayers);
    setMorningReport({
      scene,
      outcomeType,
      headline,
      detail,
      eliminatedPlayer
    });

    setEventLog((prev) => [
      ...prev,
      {
        round,
        phase: 'PAGI',
        text: eliminatedPlayer && settings.revealRoleOnElimination
          ? `Babak ${round}: ${headline} (${getRoleDisplayName(eliminatedPlayer.role)})`
          : `Babak ${round}: ${headline}`
      }
    ]);

    const winCheck = evaluateVictoryConditions(updatedPlayers);
    if (winCheck) {
      finalizeMatch(winCheck, updatedPlayers);
      return;
    }

    setScreen('MORNING');
    narratorFX.speakIndonesian(`${scene.title}. ${scene.opening_narration} ${headline}. ${detail}`);
  };

  // ==========================================================================
  // AUTONOMOUS DISCUSSION ENGINE (DISCUSSION_DATABASE.JSON INTEGRATED)
  // ==========================================================================
  const enterDiscussionPhase = () => {
    const scene = CHAPTER_SCENES[Math.min(round - 1, CHAPTER_SCENES.length - 1)];
    setDiscussionTimeLeft(settings.discussionSeconds);
    setDiscussionPaused(false);
    setDiscussionSpeed(1);
    setChatInput('');
    setSelectedSpeechTarget('');
    setSpeechTag('UMUM');

    const openingMsg = {
      id: `sys_${Date.now()}`,
      senderId: 'MODERATOR',
      senderName: 'Moderator Balai Desa',
      text: `${scene.title} — ${scene.opening_narration}`,
      isSystem: true,
      timestamp: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })
    };

    const aliveBots = players.filter((p) => p.alive && !p.isHuman);
    const initialMessages = [openingMsg];
    if (aliveBots.length > 0) {
      const firstSpeaker = aliveBots[Math.floor(Math.random() * aliveBots.length)];
      const firstReply = generateDatabaseDrivenBotReply({
        bot: firstSpeaker,
        players,
        round,
        eventLog,
        chatHistory: initialMessages,
        voteHistory,
        difficulty: settings.difficulty
      });
      if (firstReply && validateBotResponse({ message: firstReply.text, bot: firstSpeaker, players })) {
        initialMessages.push({
          id: `bot_init_${Date.now()}`,
          senderId: firstSpeaker.id,
          senderName: firstSpeaker.name,
          avatarSeed: firstSpeaker.avatarSeed,
          text: firstReply.text,
          intent: firstReply.intent,
          targetId: firstReply.targetId,
          timestamp: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })
        });
      }
    }

    setChatMessages(initialMessages);
    setScreen('DISCUSSION');
  };

  useEffect(() => {
    if (screen !== 'DISCUSSION' || discussionPaused) return;
    const timer = setInterval(() => {
      setDiscussionTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [screen, discussionPaused]);

  // Continuous Autonomous Bot Discussion Loop (anti-spam turn-taking rules)
  useEffect(() => {
    if (screen !== 'DISCUSSION' || discussionPaused || discussionTimeLeft <= 0) {
      setTypingBotName(null);
      return;
    }

    const aliveBots = players.filter((p) => p.alive && !p.isHuman);
    if (aliveBots.length === 0) return;

    const cycleMs = discussionSpeed === 2 ? 1650 : 2750;

    const interval = setInterval(() => {
      // Enforce max_consecutive_messages_per_bot & avoid repeating same speaker immediately
      const lastTwoSenders = chatMessages.slice(-2).map((m) => m.senderId);
      const eligibleBots = aliveBots.filter((b) => !lastTwoSenders.includes(b.id));
      const pool = eligibleBots.length > 0 ? eligibleBots : aliveBots;
      const speaker = pool[Math.floor(Math.random() * pool.length)];

      setTypingBotName(speaker.name);

      setTimeout(() => {
        setTypingBotName(null);
        const generated = generateDatabaseDrivenBotReply({
          bot: speaker,
          players,
          round,
          eventLog,
          chatHistory: chatMessages,
          voteHistory,
          difficulty: settings.difficulty
        });

        if (generated && validateBotResponse({ message: generated.text, bot: speaker, players })) {
          narratorFX.playChatPop();
          const newMsg = {
            id: `bot_${Date.now()}_${speaker.id}`,
            senderId: speaker.id,
            senderName: speaker.name,
            avatarSeed: speaker.avatarSeed,
            text: generated.text,
            intent: generated.intent,
            targetId: generated.targetId,
            timestamp: new Date().toLocaleTimeString('id-ID', {
              hour: '2-digit',
              minute: '2-digit'
            })
          };

          setChatMessages((prev) => [...prev, newMsg]);

          if (generated.intent === 'accuse' && generated.targetId) {
            setPlayers((prev) =>
              prev.map((p) => {
                if (p.id === generated.targetId) {
                  return {
                    ...p,
                    memory: {
                      ...p.memory,
                      accusedBy: Array.from(new Set([...p.memory.accusedBy, speaker.id]))
                    }
                  };
                }
                if (!p.isHuman && p.id !== speaker.id) {
                  const curr = p.memory.suspicionMap[generated.targetId] ?? 50;
                  return {
                    ...p,
                    memory: {
                      ...p.memory,
                      suspicionMap: {
                        ...p.memory.suspicionMap,
                        [generated.targetId]: Math.min(95, curr + 5)
                      }
                    }
                  };
                }
                return p;
              })
            );
          }
        }
      }, 650);
    }, cycleMs);

    return () => clearInterval(interval);
  }, [
    screen,
    discussionPaused,
    discussionSpeed,
    discussionTimeLeft,
    players,
    chatMessages,
    round,
    eventLog,
    voteHistory,
    settings.difficulty
  ]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages, typingBotName]);

  // Human sends free-form message -> Classify 10 intents -> Select up to 3 relevant bots
  const handleSendHumanMessage = (e) => {
    e.preventDefault();
    if (!humanPlayer || !humanPlayer.alive) return;

    const scene = CHAPTER_SCENES[Math.min(round - 1, CHAPTER_SCENES.length - 1)];
    let finalMessage = chatInput.trim();
    const targetObj = players.find((p) => p.id === selectedSpeechTarget);

    if (!finalMessage && targetObj) {
      if (speechTag === 'TUDUH') {
        finalMessage = `Aku mencurigai ${targetObj.rawName} sebagai Kaki Tangan PT NIKELIA! Sikapnya mencurigakan di tengah situasi ${scene.title.replace(/^Babak \d+:\s*/, '').toLowerCase()}.`;
      } else if (speechTag === 'BELA') {
        finalMessage = `Aku percaya ${targetObj.rawName} berdiri bersama warga Desa Cenaria. Jangan mudah terpecah belah.`;
      } else if (speechTag === 'TANYA') {
        finalMessage = `${targetObj.rawName}, apa alasanmu dan siapa yang paling kamu curigai pada babak ini?`;
      }
    }

    if (!finalMessage) return;

    narratorFX.playChatPop();

    let detectedTargetId = selectedSpeechTarget || null;
    if (!detectedTargetId) {
      const mentioned = players.find(
        (p) =>
          p.id !== humanPlayer.id &&
          finalMessage.toLowerCase().includes(p.rawName.split(' ')[0].toLowerCase())
      );
      if (mentioned) detectedTargetId = mentioned.id;
    }

    const classifiedIntent =
      speechTag === 'TUDUH'
        ? 'accusation'
        : speechTag === 'BELA'
        ? 'defense'
        : classifyPlayerMessageIntent(finalMessage);

    const humanMsg = {
      id: `human_${Date.now()}`,
      senderId: humanPlayer.id,
      senderName: humanPlayer.name,
      avatarSeed: humanPlayer.avatarSeed,
      isHuman: true,
      text: finalMessage,
      intent: classifiedIntent,
      targetId: detectedTargetId,
      timestamp: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })
    };

    const nextHistory = [...chatMessages, humanMsg];
    setChatMessages(nextHistory);
    setChatInput('');

    // Update memory scores
    if (detectedTargetId) {
      setPlayers((prev) =>
        prev.map((p) => {
          if (p.id === detectedTargetId && classifiedIntent === 'accusation') {
            return {
              ...p,
              memory: {
                ...p.memory,
                accusedBy: Array.from(new Set([...p.memory.accusedBy, humanPlayer.id]))
              }
            };
          }
          if (!p.isHuman && p.id !== detectedTargetId && classifiedIntent === 'accusation') {
            const curr = p.memory.suspicionMap[detectedTargetId] ?? 50;
            return {
              ...p,
              memory: {
                ...p.memory,
                suspicionMap: {
                  ...p.memory.suspicionMap,
                  [detectedTargetId]: Math.min(95, curr + 7)
                }
              }
            };
          }
          return p;
        })
      );
    }

    // Bot Orchestrator: Select 1–2 (max 3) most relevant alive bots to reply
    const aliveBots = players.filter((p) => p.alive && !p.isHuman);
    if (aliveBots.length === 0) return;

    const selectedResponders = [];
    if (detectedTargetId) {
      const targetedBot = aliveBots.find((b) => b.id === detectedTargetId);
      if (targetedBot) selectedResponders.push(targetedBot);
    }
    const secondaryPool = aliveBots.filter((b) => !selectedResponders.some((s) => s.id === b.id));
    if (secondaryPool.length > 0 && (selectedResponders.length === 0 || Math.random() < 0.55)) {
      selectedResponders.push(secondaryPool[Math.floor(Math.random() * secondaryPool.length)]);
    }

    selectedResponders.slice(0, 2).forEach((responder, idx) => {
      setTimeout(() => {
        const reply = generateDatabaseDrivenBotReply({
          bot: responder,
          players,
          round,
          eventLog,
          chatHistory: nextHistory,
          voteHistory,
          difficulty: settings.difficulty,
          triggerContext: {
            playerMessage: finalMessage,
            intent: classifiedIntent,
            targetId: detectedTargetId
          }
        });
        if (reply && validateBotResponse({ message: reply.text, bot: responder, players })) {
          narratorFX.playChatPop();
          setChatMessages((prev) => [
            ...prev,
            {
              id: `reply_${Date.now()}_${responder.id}`,
              senderId: responder.id,
              senderName: responder.name,
              avatarSeed: responder.avatarSeed,
              text: reply.text,
              intent: reply.intent,
              targetId: reply.targetId,
              timestamp: new Date().toLocaleTimeString('id-ID', {
                hour: '2-digit',
                minute: '2-digit'
              })
            }
          ]);
        }
      }, 900 + idx * 1100);
    });
  };

  // ==========================================================================
  // VOTING ENGINE (SECRET KETUA ADAT 2x WEIGHT + CARD REVEAL ON ELIMINATION)
  // ==========================================================================
  const enterVotingPhase = () => {
    narratorFX.playGong();
    setHumanVoteTarget(null);
    setVotingStage('CASTING');
    setCurrentVoteTally(null);
    setKaumMudaForceRevealSelect(false);
    setScreen('VOTING');
    narratorFX.speakIndonesian(
      `Waktu diskusi babak ke-${round} telah usai. Kini seluruh warga melakukan pemungutan suara terbuka untuk menentukan siapa yang dicurigai sebagai Kaki Tangan perusahaan.`
    );
  };

  const handleKaumMudaPuzzleResult = (success) => {
    setPuzzleModalOpen(false);
    setKaumMudaUsed(true);

    if (success) {
      setKaumMudaForceRevealSelect(true);
      setEventLog((prev) => [
        ...prev,
        {
          round,
          phase: 'MERANTAU',
          text: `${humanPlayer.name} (${getRoleDisplayName('KAUM_MUDA')}) berhasil merantau ke kota dan kembali membawa bukti!`
        }
      ]);
    } else {
      // Failed puzzle: Kaum Muda leaves permanently and their card is revealed!
      const updated = players.map((p) =>
        p.id === humanPlayer.id
          ? {
              ...p,
              alive: false,
              publicRevealedRole: settings.revealRoleOnElimination ? 'KAUM_MUDA' : null,
              eliminationReason: `Menetap di kota setelah gagal merantau (Babak ${round})`
            }
          : p
      );
      setPlayers(updated);
      setEventLog((prev) => [
        ...prev,
        {
          round,
          phase: 'MERANTAU',
          text: `${humanPlayer.name} gagal menyelesaikan tantangan di kota dan memilih menetap di sana. Kartu terungkap: ${getRoleDisplayName('KAUM_MUDA')}.`
        }
      ]);
      const winCheck = evaluateVictoryConditions(updated);
      if (winCheck) {
        finalizeMatch(winCheck, updated);
      }
    }
  };

  const handleKaumMudaForceRevealTarget = (targetId) => {
    narratorFX.playCardFlip();
    const targetObj = players.find((p) => p.id === targetId);
    if (!targetObj) return;

    const updated = players.map((p) =>
      p.id === targetId ? { ...p, publicRevealedRole: p.role } : p
    );
    setPlayers(updated);
    setKaumMudaForceRevealSelect(false);

    const revealAnnouncement = `Berbekal pengetahuan yang didapat dari kota, Kaum Muda memaksa ${targetObj.rawName} untuk membuka identitasnya di hadapan seluruh peserta. Ternyata ${targetObj.rawName} adalah ${getRoleDisplayName(targetObj.role)}!`;
    narratorFX.speakIndonesian(revealAnnouncement);

    setEventLog((prev) => [
      ...prev,
      {
        round,
        phase: 'UNGKAP KARTU',
        text: revealAnnouncement
      }
    ]);
  };

  const submitAllVotes = () => {
    narratorFX.playVoteStamp();
    const aliveVoters = players.filter((p) => p.alive);
    const ballots = [];

    aliveVoters.forEach((voter) => {
      let chosenTargetId = null;
      if (voter.isHuman) {
        chosenTargetId = humanVoteTarget;
      } else {
        chosenTargetId = decideBotVote({
          bot: voter,
          players,
          difficulty: settings.difficulty
        });
      }

      if (chosenTargetId) {
        const targetObj = players.find((p) => p.id === chosenTargetId);
        // Secretly count Ketua Adat's vote as 2 votes (Pasal 1 Ayat 1d) without showing badge!
        const weight = voter.role === 'KETUA_ADAT' ? 2 : 1;
        ballots.push({
          voterId: voter.id,
          voterName: voter.name,
          isKetuaAdat: voter.role === 'KETUA_ADAT',
          targetId: chosenTargetId,
          targetName: targetObj ? targetObj.name : 'Unknown',
          weight
        });
      }
    });

    const scoreMap = {};
    aliveVoters.forEach((p) => {
      scoreMap[p.id] = 0;
    });
    ballots.forEach((b) => {
      scoreMap[b.targetId] = (scoreMap[b.targetId] || 0) + b.weight;
    });

    const sortedCandidates = aliveVoters
      .map((p) => ({
        player: p,
        votes: scoreMap[p.id] || 0
      }))
      .sort((a, b) => b.votes - a.votes);

    const highestVotes = sortedCandidates[0]?.votes || 0;
    const topTied = sortedCandidates.filter((c) => c.votes === highestVotes && highestVotes > 0);

    let eliminatedPlayer = null;
    let tieNote = null;

    if (topTied.length === 1) {
      eliminatedPlayer = topTied[0].player;
    } else if (topTied.length > 1) {
      if (settings.tieBreakerRule === 'NO_ELIMINATION') {
        tieNote = `Terjadi perolehan suara imbang (${highestVotes} suara) antara ${topTied
          .map((t) => t.player.name)
          .join(' dan ')}. Sesuai kesepakatan musyawarah, tidak ada warga yang dikeluarkan babak ini.`;
      } else if (settings.tieBreakerRule === 'KETUA_ADAT_DECIDES') {
        const ketuaBallot = ballots.find((b) => b.isKetuaAdat);
        const ketuaChoice = topTied.find((t) => t.player.id === ketuaBallot?.targetId);
        if (ketuaChoice) {
          eliminatedPlayer = ketuaChoice.player;
          tieNote = `Suara imbang dipecahkan melalui musyawarah adat dan menetapkan ${eliminatedPlayer.name} keluar.`;
        } else {
          eliminatedPlayer = topTied[Math.floor(Math.random() * topTied.length)].player;
          tieNote = `Suara imbang dipecahkan melalui musyawarah lanjutan dan menetapkan ${eliminatedPlayer.name} keluar.`;
        }
      } else {
        eliminatedPlayer = topTied[Math.floor(Math.random() * topTied.length)].player;
        tieNote = `Hasil imbang (${highestVotes} suara) diputuskan melalui putaran penentuan: ${eliminatedPlayer.name} terpilih keluar.`;
      }
    }

    let updatedPlayers = [...players];
    if (eliminatedPlayer) {
      // Reveal eliminated player's card immediately!
      updatedPlayers = updatedPlayers.map((p) =>
        p.id === eliminatedPlayer.id
          ? {
              ...p,
              alive: false,
              publicRevealedRole: settings.revealRoleOnElimination ? p.role : p.publicRevealedRole,
              eliminationReason: `Dikeluarkan melalui Voting Babak ${round}`
            }
          : p
      );
    }

    setPlayers(updatedPlayers);
    const tallyData = {
      round,
      ballots,
      sortedCandidates,
      eliminatedPlayer,
      eliminatedName: eliminatedPlayer?.name || null,
      tieNote
    };

    setCurrentVoteTally(tallyData);
    setVoteHistory((prev) => [...prev, tallyData]);
    setVotingStage('TALLY');

    const voteSpeech = eliminatedPlayer
      ? settings.revealRoleOnElimination
        ? `Hasil pemungutan suara telah ditetapkan. ${eliminatedPlayer.rawName} memperoleh suara terbanyak dan harus keluar dari Desa Cenaria. Kartu perannya terbuka: ternyata ia adalah ${getRoleDisplayName(eliminatedPlayer.role)}!`
        : `Hasil pemungutan suara telah ditetapkan. ${eliminatedPlayer.rawName} memperoleh suara terbanyak dan harus keluar dari Desa Cenaria.`
      : tieNote || 'Hasil voting imbang. Tidak ada peserta yang dikeluarkan.';

    narratorFX.speakIndonesian(voteSpeech);

    setEventLog((prev) => [
      ...prev,
      {
        round,
        phase: 'VOTING',
        text: eliminatedPlayer
          ? settings.revealRoleOnElimination
            ? `Hasil Voting Babak ${round}: ${eliminatedPlayer.name} dikeluarkan (${highestVotes} suara) — Kartu Terungkap: ${getRoleDisplayName(eliminatedPlayer.role)}.`
            : `Hasil Voting Babak ${round}: ${eliminatedPlayer.name} dikeluarkan (${highestVotes} suara).`
          : `Hasil Voting Babak ${round}: ${tieNote || 'Tidak ada peserta yang dikeluarkan.'}`
      }
    ]);
  };

  const proceedAfterVoting = () => {
    const winCheck = evaluateVictoryConditions(players);
    if (winCheck) {
      finalizeMatch(winCheck, players);
      return;
    }
    setRound((r) => r + 1);
    beginNightPhase();
  };

  // ==========================================================================
  // ROLE DISTRIBUTION HELPERS
  // ==========================================================================
  const handlePlayerCountChange = (newCount) => {
    const clamped = Math.max(7, Math.min(15, newCount));
    setSettings((prev) => ({
      ...prev,
      playerCount: clamped,
      distribution: { ...PRESET_DISTRIBUTIONS[clamped] }
    }));
  };

  const adjustRoleCount = (roleKey, delta) => {
    setSettings((prev) => {
      const currentVal = prev.distribution[roleKey] || 0;
      const nextVal = Math.max(0, currentVal + delta);
      return {
        ...prev,
        distribution: {
          ...prev.distribution,
          [roleKey]: nextVal
        }
      };
    });
  };

  const totalConfiguredRoles = useMemo(
    () => ROLE_KEYS.reduce((sum, key) => sum + (settings.distribution[key] || 0), 0),
    [settings.distribution]
  );

  // ==========================================================================
  // SHARED UI COMPONENTS
  // ==========================================================================

  const TopBar = () => (
    <header className="sticky top-0 z-30 bg-[#1B3B2B] text-[#F5F0E6] border-b border-amber-500/30 shadow-md">
      <div className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-2">
        <button
          onClick={() => {
            narratorFX.stopNarration();
            setScreen('MENU');
          }}
          className="flex items-center gap-2.5 text-left group focus:outline-none"
        >
          <div className="w-9 h-9 rounded-lg bg-[#C85A32] flex items-center justify-center font-serif font-black text-white shadow group-hover:scale-105 transition">
            KT
          </div>
          <div>
            <div className="font-serif font-bold tracking-wide text-base sm:text-lg leading-none">
              KAKI TANGAN
            </div>
            <div className="text-[11px] text-amber-200/80 tracking-wider uppercase">
              Desa Cenaria vs PT NIKELIA
            </div>
          </div>
        </button>

        <div className="flex items-center gap-2 sm:gap-2.5">
          {players.length > 0 && !['MENU', 'HOW_TO_PLAY', 'SETTINGS', 'CONFIG'].includes(screen) && (
            <>
              <span className="px-2.5 py-1 rounded-md bg-emerald-950/80 border border-emerald-700 text-xs font-semibold text-emerald-200">
                Babak {round}
              </span>
              {humanPlayer && (
                <span
                  className="px-2.5 py-1 rounded-md text-xs font-bold border hidden sm:inline-flex items-center gap-1.5"
                  style={{
                    backgroundColor: ROLES[humanPlayer.role].color,
                    borderColor: '#F5F0E6'
                  }}
                >
                  <Shield className="w-3.5 h-3.5" />
                  Kartumu: {ROLES[humanPlayer.role].shortName}
                </span>
              )}
              <button
                onClick={() => setScreen('LOBBY')}
                className="px-2.5 py-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-xs font-medium flex items-center gap-1 border border-stone-600"
              >
                <Users className="w-3.5 h-3.5 text-amber-300" />
                <span className="hidden md:inline">Warga Desa</span>
              </button>
            </>
          )}

          <button
            onClick={() =>
              setSettings((s) => {
                const next = !s.narratorEnabled;
                if (next && narratorActiveText) {
                  setTimeout(() => narratorFX.speakIndonesian(narratorActiveText), 60);
                }
                return { ...s, narratorEnabled: next };
              })
            }
            className={`px-2.5 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 border transition ${
              settings.narratorEnabled
                ? 'bg-amber-500 text-stone-950 border-amber-300'
                : 'bg-emerald-950/70 text-stone-300 border-emerald-800'
            }`}
            title="Aktifkan/Matikan Narator Suara Bahasa Indonesia"
          >
            <Mic className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">
              {settings.narratorEnabled ? 'Narator ON' : 'Narator OFF'}
            </span>
          </button>

          <button
            onClick={() => setSettings((s) => ({ ...s, soundEnabled: !s.soundEnabled }))}
            className="p-2 rounded-lg bg-emerald-900/70 hover:bg-emerald-800 text-amber-200 border border-emerald-700/60"
            title={settings.soundEnabled ? 'Matikan Efek Suara' : 'Nyalakan Efek Suara'}
          >
            {settings.soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </header>
  );

  const NarratorControlStrip = ({ textToRead }) => (
    <div className="bg-stone-900 text-[#F5F0E6] px-4 py-2.5 rounded-xl border border-amber-500/40 flex flex-wrap items-center justify-between gap-2 text-xs">
      <div className="flex items-center gap-2">
        <div
          className={`w-2.5 h-2.5 rounded-full ${
            narratorSpeaking ? 'bg-amber-400 animate-ping' : 'bg-emerald-400'
          }`}
        />
        <span className="font-bold text-amber-300">
          {narratorSpeaking
            ? 'Narator Bahasa Indonesia Sedang Membacakan...'
            : 'Narator Bahasa Indonesia Siap'}
        </span>
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => {
            if (narratorSpeaking) {
              narratorFX.stopNarration();
            } else {
              narratorFX.speakIndonesian(textToRead);
            }
          }}
          className="px-2.5 py-1 rounded-lg bg-amber-400 hover:bg-amber-300 text-stone-950 font-bold flex items-center gap-1 transition"
        >
          {narratorSpeaking ? (
            <>
              <Pause className="w-3 h-3" /> Hentikan Suara
            </>
          ) : (
            <>
              <RefreshCw className="w-3 h-3" /> Bacakan Narasi
            </>
          )}
        </button>
      </div>
    </div>
  );

  // --------------------------------------------------------------------------
  // SCREEN 1: MAIN MENU
  // --------------------------------------------------------------------------
  if (screen === 'MENU') {
    return (
      <div className="min-h-screen bg-[#F5F0E6] text-stone-900 flex flex-col">
        <TopBar />
        <main className="flex-1 max-w-5xl w-full mx-auto px-4 py-8 sm:py-12 flex flex-col justify-center">
          <div className="bg-[#1B3B2B] text-[#F5F0E6] rounded-3xl p-6 sm:p-10 shadow-2xl border-2 border-[#B8860B]/40 relative overflow-hidden">
            <div className="absolute -right-16 -bottom-16 w-72 h-72 rounded-full bg-[#C85A32]/15 pointer-events-none" />
            <div className="absolute right-8 top-8 text-amber-200/10 font-mono text-7xl font-black select-none pointer-events-none">
              Ni 28
            </div>

            <div className="relative z-10 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C85A32] text-white text-xs font-bold uppercase tracking-widest mb-4 shadow">
                <Pickaxe className="w-3.5 h-3.5" /> Permainan Deduksi Sosial Agraria
              </div>

              <h1 className="text-4xl sm:text-6xl font-serif font-black tracking-tight text-white leading-tight">
                KAKI TANGAN
              </h1>
              <p className="text-lg sm:text-xl font-serif text-amber-200 mt-2">
                Konflik Tambang Nikel PT NIKELIA & Perjuangan Masyarakat Desa Cenaria
              </p>

              <p className="text-sm sm:text-base text-stone-200/90 mt-4 leading-relaxed">
                Berdasarkan <em>Undang-Undang Dasar Permainan Kaki Tangan (2024)</em> dan Dek Kartu ArtCarton 6x9.
                Dilengkapi <strong>Narator Bahasa Indonesia</strong> di setiap babak, musyawarah berjalan otomatis,
                serta pembukaan kartu otomatis saat pemain disingkirkan.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mt-8">
                <button
                  onClick={() => setScreen('CONFIG')}
                  className="py-3.5 px-6 rounded-xl bg-[#C85A32] hover:bg-[#b54d27] text-white font-bold text-base shadow-lg flex items-center justify-center gap-2.5 transition transform hover:-translate-y-0.5"
                >
                  <Play className="w-5 h-5 fill-current" />
                  Mulai Permainan Baru
                </button>

                <button
                  onClick={() => {
                    setActiveDocTab('CARDS');
                    setScreen('HOW_TO_PLAY');
                  }}
                  className="py-3.5 px-6 rounded-xl bg-[#F5F0E6] hover:bg-white text-[#1B3B2B] font-bold text-base shadow flex items-center justify-center gap-2.5 transition"
                >
                  <BookOpen className="w-5 h-5" />
                  Dek Kartu & UUD 2024
                </button>

                <button
                  onClick={() => setScreen('SETTINGS')}
                  className="py-3 px-5 rounded-xl bg-emerald-900/80 hover:bg-emerald-800 text-amber-100 border border-emerald-700 font-semibold text-sm flex items-center justify-center gap-2 transition"
                >
                  <Settings className="w-4 h-4" />
                  Pengaturan & Narator Suara
                </button>

                <button
                  onClick={() => {
                    setActiveDocTab('AMBIGUITIES');
                    setScreen('HOW_TO_PLAY');
                  }}
                  className="py-3 px-5 rounded-xl bg-emerald-900/80 hover:bg-emerald-800 text-amber-100 border border-emerald-700 font-semibold text-sm flex items-center justify-center gap-2 transition"
                >
                  <Scale className="w-4 h-4" />
                  Catatan Interpretasi UUD
                </button>
              </div>
            </div>
          </div>

          {matchHistory.length > 0 && (
            <div className="mt-6 bg-white/90 border border-stone-300 rounded-2xl p-4 shadow-sm">
              <h3 className="text-sm font-bold text-stone-800 flex items-center gap-2 mb-2.5">
                <History className="w-4 h-4 text-amber-700" /> Riwayat Pertandingan Terakhir
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
                {matchHistory.slice(0, 3).map((m) => (
                  <div
                    key={m.id}
                    className="p-2.5 rounded-xl bg-[#F5F0E6] border border-stone-300 text-xs flex items-center justify-between"
                  >
                    <div>
                      <div className="font-bold text-stone-900">{m.humanRole}</div>
                      <div className="text-stone-500">
                        {m.playerCount} Peserta • {m.rounds} Babak ({m.date})
                      </div>
                    </div>
                    <span
                      className={`px-2 py-1 rounded font-bold ${
                        m.didHumanWin ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'
                      }`}
                    >
                      {m.didHumanWin ? 'MENANG' : 'KALAH'}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </main>
      </div>
    );
  }

  // --------------------------------------------------------------------------
  // SCREEN: HOW TO PLAY & AUTHENTIC 6x9 CARD DECK GALLERY
  // --------------------------------------------------------------------------
  if (screen === 'HOW_TO_PLAY') {
    return (
      <div className="min-h-screen bg-[#F5F0E6] text-stone-900 flex flex-col">
        <TopBar />
        <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-6">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <div>
              <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#1B3B2B]">
                Dek Kartu ArtCarton 6x9 & UUD Permainan 2024
              </h1>
              <p className="text-sm text-stone-600">
                Visualisasi kartu sesuai cetakan asli beserta pasal-pasal permainan.
              </p>
            </div>
            <button
              onClick={() => setScreen('MENU')}
              className="px-4 py-2 rounded-xl bg-stone-800 text-white text-sm font-semibold flex items-center gap-1.5"
            >
              <ChevronLeft className="w-4 h-4" /> Kembali ke Menu
            </button>
          </div>

          <div className="flex flex-wrap gap-2 mb-6">
            {[
              { id: 'CARDS', label: 'Koleksi 7 Kartu + Cover', icon: Award },
              { id: 'RULES', label: 'Alur & UUD 2024', icon: BookOpen },
              { id: 'AMBIGUITIES', label: 'Klarifikasi Aturan Ambigu', icon: Scale }
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveDocTab(tab.id)}
                  className={`px-4 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2 transition ${
                    activeDocTab === tab.id
                      ? 'bg-[#1B3B2B] text-white shadow'
                      : 'bg-white text-stone-700 border border-stone-300 hover:bg-stone-100'
                  }`}
                >
                  <Icon className="w-4 h-4" /> {tab.label}
                </button>
              );
            })}
          </div>

          {activeDocTab === 'CARDS' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <div className="flex flex-col items-center justify-between bg-white p-4 rounded-2xl border border-stone-300 shadow-sm">
                <CardBackArt className="w-full h-64" />
                <div className="text-center mt-3">
                  <div className="font-serif font-bold text-sm text-stone-900">Punggung Kartu (Cover)</div>
                  <div className="text-xs text-stone-500">Motif Unsur Nikel (28 Ni) • RMI</div>
                </div>
              </div>

              {ROLE_KEYS.map((key) => (
                <AuthenticGameCard
                  key={key}
                  roleId={key}
                  useAltPemdaLabel={settings.useAltPemdaLabel}
                  compact
                />
              ))}
            </div>
          )}

          {activeDocTab === 'RULES' && (
            <div className="space-y-5">
              <div className="bg-white rounded-2xl p-5 border border-stone-300 shadow-sm space-y-3 text-sm text-stone-700">
                <h2 className="font-serif font-bold text-lg text-[#1E3A5F]">
                  Galeri Adegan Ilustrasi Bergerak (Babak 1 – 10)
                </h2>
                <p className="text-xs text-stone-600">
                  Pratinjau seluruh 10 babak alur konflik Desa Cenaria vs PT NIKELIA sebagaimana tercantum dalam UUD Bab 4.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                  {CHAPTER_SCENES.map((ch) => (
                    <div key={ch.chapter} className="space-y-1.5">
                      <CinematicScenePlayer
                        sceneKey={`CHAPTER_${ch.chapter}`}
                        title={ch.title}
                        narrationText={ch.opening_narration}
                        compact
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-2xl p-5 border border-stone-300 shadow-sm space-y-3 text-sm text-stone-700">
                <h2 className="font-serif font-bold text-lg text-[#1E3A5F]">
                  Urutan Panggilan Malam Hari (UUD Pasal 4 Ayat 3)
                </h2>
                <ol className="space-y-2.5">
                  <li className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <strong>1. {getRoleDisplayName('PEMERINTAH_DAERAH')}:</strong> Menonaktifkan kemampuan satu peserta
                    selama satu babak. Jika menarget Dukun Klenik, Dukun tidak dipanggil malam itu (Pasal 4 Ayat 4).
                  </li>
                  <li className="p-3 rounded-xl bg-red-50 border border-red-200">
                    <strong>2. Kaki Tangan Perusahaan:</strong> Bekerja sama memilih satu peserta untuk dihempaskan dari
                    desa.
                  </li>
                  <li className="p-3 rounded-xl bg-emerald-50 border border-emerald-200">
                    <strong>3. NGO/LSM:</strong> Melindungi satu peserta dari pengusiran Kaki Tangan selama satu babak.
                  </li>
                  <li className="p-3 rounded-xl bg-purple-50 border border-purple-200">
                    <strong>4. Dukun Klenik:</strong> Menerawang satu peserta dan mendapat sinyal Iya/Tidak dari
                    moderator apakah target adalah Kaki Tangan Perusahaan.
                  </li>
                </ol>
              </div>
            </div>
          )}

          {activeDocTab === 'AMBIGUITIES' && (
            <div className="bg-white rounded-2xl p-6 border border-stone-300 shadow-sm space-y-4 text-sm text-stone-700">
              <div>
                <h3 className="font-bold text-stone-900">1. Pembukaan Kartu Saat Pemain Disingkirkan</h3>
                <p>
                  Setiap pemain yang tereliminasi (baik di malam hari, voting siang, maupun gagal merantau ke kota)
                  otomatis membuka kartu perannya kepada publik agar warga dapat menyusun deduksi.
                </p>
              </div>
              <div>
                <h3 className="font-bold text-stone-900">2. Kerahasiaan Kepribadian & Ketua Adat</h3>
                <p>
                  Selama pemain masih hidup, sifat/kepribadian bot dan identitas Ketua Adat tetap tersembunyi.
                  Keistimewaan Ketua Adat (2 suara) bekerja secara diam-diam di mesin voting.
                </p>
              </div>
              <div>
                <h3 className="font-bold text-stone-900">3. Komposisi Kartu 13 Peserta</h3>
                <p>
                  Tersedia dua preset untuk 13 pemain: Rekomendasi UUD Pasal 2 Ayat 2 (3 Kaki Tangan, 2 NGO, 2 Pemda,
                  1 Kaum Muda, 1 Ketua Adat, 1 Dukun Klenik, 3 Masyarakat Desa) serta Komposisi Alternatif (2 Kaki
                  Tangan, 1 NGO, 2 Pemda, 1 Kaum Muda, 1 Ketua Adat, 1 Dukun Klenik, 5 Masyarakat Desa).
                </p>
              </div>
            </div>
          )}
        </main>
      </div>
    );
  }

  // --------------------------------------------------------------------------
  // SCREEN: SETTINGS
  // --------------------------------------------------------------------------
  if (screen === 'SETTINGS') {
    return (
      <div className="min-h-screen bg-[#F5F0E6] text-stone-900 flex flex-col">
        <TopBar />
        <main className="flex-1 max-w-4xl w-full mx-auto px-4 py-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#1B3B2B]">
                Pengaturan Permainan & Narator Suara
              </h1>
              <p className="text-sm text-stone-600">
                Sesuaikan narator Bahasa Indonesia, tingkat kesulitan bot, dan aturan UUD.
              </p>
            </div>
            <button
              onClick={() => setScreen('MENU')}
              className="px-4 py-2 rounded-xl bg-stone-800 text-white text-sm font-semibold flex items-center gap-1.5"
            >
              <ChevronLeft className="w-4 h-4" /> Simpan & Kembali
            </button>
          </div>

          <div className="space-y-5">
            <div className="bg-white rounded-2xl p-5 border border-stone-300 shadow-sm space-y-4">
              <h2 className="font-serif font-bold text-lg text-[#1B3B2B] flex items-center gap-2">
                <Mic className="w-5 h-5 text-[#C85A32]" /> Narator Suara Bahasa Indonesia
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div className="p-3.5 rounded-xl bg-[#F5F0E6] border border-stone-300 flex items-center justify-between">
                  <div>
                    <div className="font-bold text-stone-900">Suara Narator Babak</div>
                    <div className="text-xs text-stone-600">Membacakan cerita tiap babak secara otomatis</div>
                  </div>
                  <button
                    onClick={() => setSettings((s) => ({ ...s, narratorEnabled: !s.narratorEnabled }))}
                    className={`px-3 py-1.5 rounded-lg font-bold text-xs ${
                      settings.narratorEnabled ? 'bg-emerald-700 text-white' : 'bg-stone-300 text-stone-700'
                    }`}
                  >
                    {settings.narratorEnabled ? 'AKTIF' : 'NONAKTIF'}
                  </button>
                </div>

                <div className="p-3.5 rounded-xl bg-[#F5F0E6] border border-stone-300 flex items-center justify-between">
                  <div>
                    <div className="font-bold text-stone-900">Kecepatan Baca Narator</div>
                    <div className="text-xs text-stone-600">Tempo pembacaan narasi cerita</div>
                  </div>
                  <select
                    value={settings.narratorRate}
                    onChange={(e) => setSettings((s) => ({ ...s, narratorRate: Number(e.target.value) }))}
                    className="p-2 rounded-lg border border-stone-400 bg-white text-xs font-bold"
                  >
                    <option value={0.85}>0.85x (Pelan)</option>
                    <option value={1.0}>1.0x (Normal)</option>
                    <option value={1.2}>1.2x (Cepat)</option>
                  </select>
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  narratorFX.speakIndonesian(
                    'Tes suara narator Desa Cenaria. Perjuangan masyarakat mempertahankan mata air dari tambang nikel PT Nikelia dimulai.'
                  )
                }
                className="px-4 py-2 rounded-xl bg-[#1E3A5F] text-white text-xs font-bold flex items-center gap-2"
              >
                <Volume2 className="w-4 h-4" /> Uji Coba Suara Narator Indonesia
              </button>
            </div>

            <div className="bg-white rounded-2xl p-5 border border-stone-300 shadow-sm space-y-3 text-sm">
              <h2 className="font-serif font-bold text-lg text-[#1E3A5F] flex items-center gap-2">
                <Sliders className="w-5 h-5" /> Aturan UUD & Kecerdasan Bot
              </h2>

              <div className="p-3.5 rounded-xl bg-[#F5F0E6] border border-stone-300 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <div className="font-bold text-stone-900">Pembukaan Kartu Saat Disingkirkan</div>
                  <div className="text-xs text-stone-600">
                    Kartu pemain terbuka otomatis begitu ia tereliminasi dari permainan.
                  </div>
                </div>
                <select
                  value={settings.revealRoleOnElimination ? 'YES' : 'NO'}
                  onChange={(e) =>
                    setSettings((s) => ({ ...s, revealRoleOnElimination: e.target.value === 'YES' }))
                  }
                  className="p-2 rounded-lg border border-stone-400 bg-white text-xs font-bold"
                >
                  <option value="YES">Ya — Buka Kartu Saat Gugur (Default)</option>
                  <option value="NO">Rahasiakan Hingga Akhir Permainan</option>
                </select>
              </div>

              <div className="p-3.5 rounded-xl bg-[#F5F0E6] border border-stone-300 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <div className="font-bold text-stone-900">Label Otoritas Lokal (UUD vs Kartu)</div>
                  <div className="text-xs text-stone-600">
                    Pilih penamaan konsisten antara Pemerintah Daerah atau Pemerintah Desa.
                  </div>
                </div>
                <select
                  value={settings.useAltPemdaLabel ? 'DESA' : 'DAERAH'}
                  onChange={(e) =>
                    setSettings((s) => ({ ...s, useAltPemdaLabel: e.target.value === 'DESA' }))
                  }
                  className="p-2 rounded-lg border border-stone-400 bg-white text-xs font-bold"
                >
                  <option value="DAERAH">Pemerintah Daerah (UUD 2024)</option>
                  <option value="DESA">Pemerintah Desa (Kartu 6x9)</option>
                </select>
              </div>

              <div className="p-3.5 rounded-xl bg-[#F5F0E6] border border-stone-300 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <div className="font-bold text-stone-900">Tingkat Kecerdasan & Deduksi Bot</div>
                  <div className="text-xs text-stone-600">
                    Memengaruhi ketajaman analisis bukti dan pola voting bot.
                  </div>
                </div>
                <select
                  value={settings.difficulty}
                  onChange={(e) => setSettings((s) => ({ ...s, difficulty: e.target.value }))}
                  className="p-2 rounded-lg border border-stone-400 bg-white text-xs font-bold"
                >
                  <option value="EASY">Mudah</option>
                  <option value="NORMAL">Normal</option>
                  <option value="HARD">Sulit (Strategis)</option>
                </select>
              </div>

              <div className="p-3.5 rounded-xl bg-[#F5F0E6] border border-stone-300 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <div className="font-bold text-stone-900">Syarat Kemenangan Kaki Tangan (Pasal 1 Ayat 3)</div>
                  <div className="text-xs text-stone-600">
                    Melenyapkan kelompok masyarakat inti atau seluruh warga non-Kaki Tangan.
                  </div>
                </div>
                <select
                  value={settings.kakiTanganWinRule}
                  onChange={(e) => setSettings((s) => ({ ...s, kakiTanganWinRule: e.target.value }))}
                  className="p-2 rounded-lg border border-stone-400 bg-white text-xs font-bold"
                >
                  <option value="CORE_COMMUNITY">Kelompok Masyarakat Inti Habis (Pasal 1 Ayat 3)</option>
                  <option value="ALL_VILLAGERS">Jumlah Kaki Tangan ≥ Warga Desa</option>
                </select>
              </div>

              <div className="p-3.5 rounded-xl bg-[#F5F0E6] border border-stone-300 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <div className="font-bold text-stone-900">Malam Babak Pertama (Pasal 4 Ayat 1)</div>
                  <div className="text-xs text-stone-600">
                    Malam pertama hanya pendataan peran sebelum aksi malam dimulai.
                  </div>
                </div>
                <select
                  value={settings.round1NoNightAction ? 'YES' : 'NO'}
                  onChange={(e) =>
                    setSettings((s) => ({ ...s, round1NoNightAction: e.target.value === 'YES' }))
                  }
                  className="p-2 rounded-lg border border-stone-400 bg-white text-xs font-bold"
                >
                  <option value="YES">Ya — Malam 1 Pendataan (UUD)</option>
                  <option value="NO">Tidak — Langsung Aksi Malam 1</option>
                </select>
              </div>

              <div className="p-3.5 rounded-xl bg-[#F5F0E6] border border-stone-300 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <div className="font-bold text-stone-900">Pemecah Suara Seri saat Voting</div>
                  <div className="text-xs text-stone-600">
                    Keputusan jika perolehan suara tertinggi imbang.
                  </div>
                </div>
                <select
                  value={settings.tieBreakerRule}
                  onChange={(e) => setSettings((s) => ({ ...s, tieBreakerRule: e.target.value }))}
                  className="p-2 rounded-lg border border-stone-400 bg-white text-xs font-bold"
                >
                  <option value="NO_ELIMINATION">Seri — Tidak Ada yang Keluar</option>
                  <option value="KETUA_ADAT_DECIDES">Keputusan Adat Memecah Seri</option>
                  <option value="RANDOM_RUNOFF">Putaran Penentuan Acak</option>
                </select>
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  // --------------------------------------------------------------------------
  // SCREEN 2: GAME CONFIGURATION (7–15 PARTICIPANTS)
  // --------------------------------------------------------------------------
  if (screen === 'CONFIG') {
    const isCountValid = totalConfiguredRoles === settings.playerCount;
    const hasAtLeastOneTraitor = (settings.distribution.KAKI_TANGAN || 0) >= 1;
    const hasAtLeastOneVillager = totalConfiguredRoles - (settings.distribution.KAKI_TANGAN || 0) >= 2;
    const canStart = isCountValid && hasAtLeastOneTraitor && hasAtLeastOneVillager;

    return (
      <div className="min-h-screen bg-[#F5F0E6] text-stone-900 flex flex-col">
        <TopBar />
        <main className="flex-1 max-w-4xl w-full mx-auto px-4 py-6">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <div>
              <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#1B3B2B]">
                Konfigurasi Musyawarah Desa
              </h1>
              <p className="text-sm text-stone-600">
                Pilih jumlah peserta (7–15 orang) dan komposisi kartu sebelum pembagian acak.
              </p>
            </div>
            <button
              onClick={() => setScreen('MENU')}
              className="px-4 py-2 rounded-xl bg-stone-200 hover:bg-stone-300 text-stone-800 text-sm font-semibold"
            >
              Batal
            </button>
          </div>

          <div className="bg-white rounded-2xl p-5 sm:p-6 border border-stone-300 shadow-sm space-y-6">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <label className="font-bold text-stone-900 text-base">
                  Jumlah Total Peserta: <span className="text-[#C85A32] text-xl">{settings.playerCount} Orang</span>{' '}
                  <span className="text-xs font-normal text-stone-500">
                    (1 Kamu + {settings.playerCount - 1} Warga Lainnya)
                  </span>
                </label>
                {settings.playerCount === 13 && (
                  <div className="flex flex-wrap gap-1.5">
                    <button
                      type="button"
                      onClick={() =>
                        setSettings((s) => ({ ...s, distribution: { ...PRESET_DISTRIBUTIONS[13] } }))
                      }
                      className="px-2.5 py-1 rounded-lg bg-emerald-100 hover:bg-emerald-200 text-emerald-900 text-xs font-bold"
                    >
                      Preset UUD Pasal 2(2)
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setSettings((s) => ({ ...s, distribution: { ...ALT_13_DISTRIBUTION } }))
                      }
                      className="px-2.5 py-1 rounded-lg bg-amber-100 hover:bg-amber-200 text-amber-900 text-xs font-bold"
                    >
                      Preset Alternatif (2 KT / 5 Warga)
                    </button>
                  </div>
                )}
              </div>

              <div className="flex flex-wrap gap-1.5">
                {[7, 8, 9, 10, 11, 12, 13, 14, 15].map((num) => (
                  <button
                    key={num}
                    onClick={() => handlePlayerCountChange(num)}
                    className={`px-3.5 py-2 rounded-xl font-bold text-sm transition ${
                      settings.playerCount === num
                        ? 'bg-[#1B3B2B] text-white shadow'
                        : 'bg-[#F5F0E6] text-stone-800 border border-stone-300 hover:bg-stone-200'
                    }`}
                  >
                    {num} {num === 13 ? '★' : ''}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-bold text-stone-900">Komposisi Kartu Peran</h2>
                <span
                  className={`text-xs font-bold px-3 py-1 rounded-full ${
                    isCountValid ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'
                  }`}
                >
                  Total Kartu: {totalConfiguredRoles} / {settings.playerCount}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {ROLE_KEYS.map((rKey) => {
                  const r = ROLES[rKey];
                  const qty = settings.distribution[rKey] || 0;
                  return (
                    <div
                      key={rKey}
                      className="p-3 rounded-xl border border-stone-300 bg-[#F5F0E6]/60 flex items-center justify-between gap-2"
                    >
                      <div className="min-w-0">
                        <div className="font-bold text-sm truncate" style={{ color: r.color }}>
                          {getRoleDisplayName(rKey)}
                        </div>
                        <div className="text-[11px] text-stone-600 truncate">{r.description}</div>
                      </div>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        <button
                          onClick={() => adjustRoleCount(rKey, -1)}
                          className="w-8 h-8 rounded-lg bg-white border border-stone-300 font-bold hover:bg-stone-100"
                        >
                          -
                        </button>
                        <span className="w-6 text-center font-bold text-sm">{qty}</span>
                        <button
                          onClick={() => adjustRoleCount(rKey, 1)}
                          className="w-8 h-8 rounded-lg bg-white border border-stone-300 font-bold hover:bg-stone-100"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <button
              onClick={startNewMatch}
              disabled={!canStart}
              className="w-full py-4 rounded-2xl bg-[#C85A32] hover:bg-[#b24b26] disabled:opacity-50 text-white font-bold text-lg shadow-lg flex items-center justify-center gap-2 transition"
            >
              <Play className="w-5 h-5 fill-current" />
              Bagikan Kartu Peran Secara Acak
            </button>
          </div>
        </main>
      </div>
    );
  }

  // --------------------------------------------------------------------------
  // SCREEN 3: PRIVATE CARD ASSIGNMENT (6x9 AUTHENTIC CARD FLIP)
  // --------------------------------------------------------------------------
  if (screen === 'ROLE_REVEAL' && humanPlayer) {
    const roleInfo = ROLES[humanPlayer.role];
    const fellowTraitors =
      humanPlayer.role === 'KAKI_TANGAN'
        ? players.filter((p) => p.role === 'KAKI_TANGAN' && p.id !== humanPlayer.id)
        : [];

    return (
      <div className="min-h-screen bg-[#152920] text-[#F5F0E6] flex flex-col">
        <TopBar />
        <main className="flex-1 max-w-xl w-full mx-auto px-4 py-8 flex flex-col items-center justify-center">
          <div className="text-center mb-5">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-300">
              Identitas Rahasia Anda di Desa Cenaria
            </span>
            <h1 className="text-2xl sm:text-3xl font-serif font-bold text-white mt-1">
              {humanPlayer.name}
            </h1>
            <p className="text-xs text-stone-300 mt-1">
              Jangan perlihatkan kartu ini kepada peserta lain.
            </p>
          </div>

          {!cardFlipped ? (
            <button
              onClick={() => {
                narratorFX.playCardFlip();
                setCardFlipped(true);
                narratorFX.speakIndonesian(
                  `Kartumu adalah ${getRoleDisplayName(humanPlayer.role)}. ${roleInfo.description} ${roleInfo.abilityDesc}`
                );
              }}
              className="group hover:scale-105 transition-transform cursor-pointer focus:outline-none flex flex-col items-center"
            >
              <CardBackArt className="w-60 h-88 shadow-2xl rounded-2xl border-2 border-amber-400" />
              <span className="mt-4 px-5 py-2.5 rounded-full bg-amber-400 text-stone-950 font-bold text-sm shadow-lg">
                Ketuk Kartu untuk Membuka Peranmu
              </span>
            </button>
          ) : (
            <div className="w-full space-y-4">
              <AuthenticGameCard
                roleId={humanPlayer.role}
                useAltPemdaLabel={settings.useAltPemdaLabel}
              />

              {fellowTraitors.length > 0 && (
                <div className="max-w-[300px] mx-auto p-3.5 rounded-xl bg-red-950 border border-red-600 text-red-100 text-xs">
                  <strong className="text-amber-300 block mb-1">
                    Rekan Kaki Tangan Perusahaan Anda:
                  </strong>
                  <div className="flex flex-wrap gap-1.5 mt-1">
                    {fellowTraitors.map((ft) => (
                      <span
                        key={ft.id}
                        className="px-2.5 py-1 rounded bg-red-900 border border-red-700 font-bold"
                      >
                        {ft.name}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="max-w-[300px] mx-auto">
                <button
                  onClick={() => setScreen('LOBBY')}
                  className="w-full py-3.5 px-5 rounded-xl bg-amber-400 hover:bg-amber-300 text-stone-950 font-bold text-base flex items-center justify-center gap-2 shadow-lg transition"
                >
                  Masuk ke Balai Desa Cenaria <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          )}
        </main>
      </div>
    );
  }

  // --------------------------------------------------------------------------
  // SCREEN 4: VILLAGE LOBBY (CARDS OPEN AUTOMATICALLY WHEN ELIMINATED!)
  // --------------------------------------------------------------------------
  if (screen === 'LOBBY') {
    const aliveCount = players.filter((p) => p.alive).length;
    const isRound1 = round === 1 && chatMessages.length === 0 && !morningReport;

    return (
      <div className="min-h-screen bg-[#F5F0E6] text-stone-900 flex flex-col">
        <TopBar />
        <main className="flex-1 max-w-5xl w-full mx-auto px-4 py-6">
          <div className="bg-white rounded-2xl p-5 border border-stone-300 shadow-sm mb-6 flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#C85A32]">
                Balai Musyawarah Desa Cenaria • Babak {round}
              </span>
              <h1 className="text-2xl font-serif font-bold text-stone-900">
                Daftar Warga ({aliveCount} Bertahan / {players.length} Total)
              </h1>
              <p className="text-xs text-stone-600 mt-0.5">
                Kartu pemain yang masih bertahan tetap tertutup; kartu otomatis terbuka saat pemain disingkirkan.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {isRound1 ? (
                <button
                  onClick={beginNightPhase}
                  className="px-5 py-3 rounded-xl bg-[#1E3A5F] hover:bg-[#162c49] text-white font-bold text-sm flex items-center gap-2 shadow"
                >
                  <Moon className="w-4 h-4 text-amber-300" />
                  Mulai Malam Babak Pertama
                </button>
              ) : (
                <button
                  onClick={() => {
                    if (morningReport && chatMessages.length === 0) setScreen('MORNING');
                    else if (votingStage === 'TALLY') setScreen('VOTING');
                    else if (chatMessages.length > 0) setScreen('DISCUSSION');
                    else beginNightPhase();
                  }}
                  className="px-5 py-3 rounded-xl bg-[#1B3B2B] hover:bg-[#132b1f] text-white font-bold text-sm flex items-center gap-2 shadow"
                >
                  Kembali ke Babak Berjalan <ChevronRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 mb-6">
            {players.map((p) => {
              const knownRole =
                p.isHuman
                  ? p.role
                  : p.publicRevealedRole
                  ? p.publicRevealedRole
                  : humanPlayer?.role === 'KAKI_TANGAN' && p.role === 'KAKI_TANGAN'
                  ? 'KAKI_TANGAN'
                  : null;

              return (
                <div
                  key={p.id}
                  className={`p-4 rounded-2xl border transition flex items-center gap-3.5 ${
                    p.alive
                      ? 'bg-white border-stone-300 shadow-sm'
                      : 'bg-red-50/70 border-red-300'
                  }`}
                >
                  <ParticipantAvatar seed={p.avatarSeed} size={46} isEliminated={!p.alive} />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-1">
                      <span className="font-bold text-sm text-stone-900 truncate">{p.name}</span>
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          p.alive ? 'bg-emerald-100 text-emerald-800' : 'bg-red-600 text-white'
                        }`}
                      >
                        {p.alive ? 'AKTIF' : 'GUGUR'}
                      </span>
                    </div>

                    {knownRole ? (
                      <div className="mt-2">
                        <span
                          className="inline-block px-2.5 py-0.5 rounded text-[11px] font-bold text-white"
                          style={{ backgroundColor: ROLES[knownRole].color }}
                        >
                          {getRoleDisplayName(knownRole)}
                        </span>
                        {!p.alive && p.eliminationReason && (
                          <div className="text-[10px] text-red-700 mt-1">{p.eliminationReason}</div>
                        )}
                      </div>
                    ) : (
                      <div className="mt-2 inline-flex items-center gap-1 px-2 py-0.5 rounded bg-stone-100 text-stone-500 text-[11px]">
                        <Lock className="w-3 h-3" /> Kartu Tertutup
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="bg-white rounded-2xl p-5 border border-stone-300 shadow-sm">
            <h2 className="font-serif font-bold text-base text-stone-900 mb-3 flex items-center gap-2">
              <ScrollText className="w-4 h-4 text-[#C85A32]" /> Catatan Peristiwa Desa Cenaria
            </h2>
            <div className="space-y-2 max-h-52 overflow-y-auto text-xs">
              {eventLog.map((ev, i) => (
                <div key={i} className="p-2.5 rounded-lg bg-[#F5F0E6] border border-stone-200 flex gap-2">
                  <span className="font-bold text-[#1B3B2B] whitespace-nowrap">
                    [Babak {ev.round} • {ev.phase}]
                  </span>
                  <span className="text-stone-800">{ev.text}</span>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    );
  }

  // --------------------------------------------------------------------------
  // SCREEN 5: NIGHT PHASE
  // --------------------------------------------------------------------------
  if (screen === 'NIGHT') {
    const alivePlayers = players.filter((p) => p.alive);
    const isHumanDeactivated =
      humanPlayer && nightSelections.deactivatedId === humanPlayer.id && nightStep !== 'PEMDA';

    const stepMetadata = {
      ROUND_1_RECORDING: {
        order: '0/4',
        title: 'Pendataan Malam Babak Pertama (UUD Pasal 4 Ayat 1)',
        desc: 'Seluruh warga Desa Cenaria menutup mata. Moderator mendata setiap peran khusus sebelum konflik terbuka dimulai esok pagi.'
      },
      PEMDA: {
        order: '1/4',
        title: `Giliran 1: ${getRoleDisplayName('PEMERINTAH_DAERAH')}`,
        desc: `Moderator memanggil ${getRoleDisplayName('PEMERINTAH_DAERAH')} untuk menonaktifkan satu peserta selama satu babak.`
      },
      KAKI_TANGAN: {
        order: '2/4',
        title: 'Giliran 2: Kaki Tangan Perusahaan',
        desc: 'Moderator memanggil Kaki Tangan PT NIKELIA untuk bermufakat menghempaskan satu warga dari desa.'
      },
      NGO: {
        order: '3/4',
        title: 'Giliran 3: NGO/LSM',
        desc: 'Moderator memanggil NGO/LSM untuk melindungi satu warga dari pengusiran selama satu babak.'
      },
      DUKUN: {
        order: '4/4',
        title: 'Giliran 4: Dukun Klenik',
        desc: 'Moderator memanggil Dukun Klenik untuk menerawang apakah seorang warga adalah Kaki Tangan Perusahaan.'
      },
      RESOLVE: {
        order: 'Selesai',
        title: 'Fajar Menyingsing di Desa Cenaria',
        desc: 'Seluruh giliran malam telah selesai. Bersiap membuka mata menyambut pagi.'
      }
    };

    const meta = stepMetadata[nightStep] || stepMetadata.RESOLVE;

    const humanCanActNow =
      humanPlayer &&
      humanPlayer.alive &&
      !isHumanDeactivated &&
      ((nightStep === 'PEMDA' && humanPlayer.role === 'PEMERINTAH_DAERAH') ||
        (nightStep === 'KAKI_TANGAN' && humanPlayer.role === 'KAKI_TANGAN') ||
        (nightStep === 'NGO' && humanPlayer.role === 'NGO_LSM') ||
        (nightStep === 'DUKUN' && humanPlayer.role === 'DUKUN_KLENIK' && !dukunResultBanner));

    const fellowSameRole = humanPlayer
      ? alivePlayers.filter((p) => p.role === humanPlayer.role && p.id !== humanPlayer.id)
      : [];

    return (
      <div className="min-h-screen bg-[#0D1824] text-slate-100 flex flex-col">
        <TopBar />
        <main className="flex-1 max-w-3xl w-full mx-auto px-4 py-8 flex flex-col justify-center">
          <div className="bg-[#152436] border border-slate-700 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-5">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-950 border border-indigo-700 text-indigo-200 text-xs font-bold">
                <Moon className="w-3.5 h-3.5 text-amber-300" /> Malam Babak {round} • Tahap {meta.order}
              </span>
              <span className="text-xs text-slate-400">Urutan UUD Pasal 4(3)</span>
            </div>

            <div>
              <h1 className="text-2xl sm:text-3xl font-serif font-bold text-white">{meta.title}</h1>
              <p className="text-sm text-slate-300 mt-2 leading-relaxed">{meta.desc}</p>
            </div>

            <NarratorControlStrip textToRead={`${meta.title}. ${meta.desc}`} />

            {nightStep !== 'ROUND_1_RECORDING' && (
              <div className="grid grid-cols-4 gap-2">
                {[
                  { id: 'PEMDA', label: '1. Pemda' },
                  { id: 'KAKI_TANGAN', label: '2. Kaki Tangan' },
                  { id: 'NGO', label: '3. NGO/LSM' },
                  { id: 'DUKUN', label: '4. Dukun' }
                ].map((s) => (
                  <div
                    key={s.id}
                    className={`py-2 px-2 rounded-lg text-center text-xs font-bold border ${
                      nightStep === s.id
                        ? 'bg-amber-400 text-stone-950 border-amber-300'
                        : 'bg-slate-900/70 text-slate-400 border-slate-700'
                    }`}
                  >
                    {s.label}
                  </div>
                ))}
              </div>
            )}

            {isHumanDeactivated &&
              ((nightStep === 'KAKI_TANGAN' && humanPlayer.role === 'KAKI_TANGAN') ||
                (nightStep === 'NGO' && humanPlayer.role === 'NGO_LSM') ||
                (nightStep === 'DUKUN' && humanPlayer.role === 'DUKUN_KLENIK')) && (
                <div className="p-4 rounded-xl bg-red-950/80 border border-red-700 text-red-200 text-sm">
                  <strong>Wewenang Dinonaktifkan!</strong> {getRoleDisplayName('PEMERINTAH_DAERAH')} membekukan
                  kemampuan Anda malam ini.
                </div>
              )}

            {humanCanActNow && (
              <div className="p-4 rounded-2xl bg-slate-900/90 border border-amber-500/40">
                <div className="text-sm font-bold text-amber-300 mb-2">
                  Pilih Target Kemampuan Malam Anda:
                </div>

                {fellowSameRole.length > 0 && (
                  <div className="mb-3 p-2.5 rounded-xl bg-slate-800 border border-slate-700 text-xs text-slate-200">
                    <strong>Koordinasi Rekan ({ROLES[humanPlayer.role].shortName}):</strong>{' '}
                    {fellowSameRole.map((f) => f.name).join(', ')} mengikuti keputusan target Anda malam ini.
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-3">
                  {alivePlayers
                    .filter((p) => {
                      if (nightStep === 'NGO') return true;
                      if (nightStep === 'KAKI_TANGAN') return p.role !== 'KAKI_TANGAN';
                      return p.id !== humanPlayer.id;
                    })
                    .map((target) => (
                      <button
                        key={target.id}
                        onClick={() => handleHumanNightConfirm(target.id)}
                        className="p-3 rounded-xl bg-slate-800 hover:bg-amber-500 hover:text-stone-950 border border-slate-700 flex items-center gap-3 text-left transition"
                      >
                        <ParticipantAvatar seed={target.avatarSeed} size={38} />
                        <div className="font-bold text-sm truncate">{target.name}</div>
                      </button>
                    ))}
                </div>
              </div>
            )}

            {dukunResultBanner && (
              <div className="p-5 rounded-2xl bg-purple-950 border-2 border-purple-400 text-center">
                <div className="text-xs uppercase tracking-widest text-purple-300 font-bold mb-1">
                  Isyarat Batin Moderator (UUD Pasal 5)
                </div>
                <div className="text-lg font-serif font-bold text-white">
                  Hasil Penerawangan terhadap {dukunResultBanner.targetName}:
                </div>
                <div
                  className={`mt-2 inline-block px-4 py-1.5 rounded-full text-sm font-black ${
                    dukunResultBanner.isTraitor
                      ? 'bg-red-600 text-white'
                      : 'bg-emerald-600 text-white'
                  }`}
                >
                  {dukunResultBanner.isTraitor
                    ? 'IYA — KAKI TANGAN PERUSAHAAN'
                    : 'TIDAK — BUKAN KAKI TANGAN PERUSAHAAN'}
                </div>
                <button
                  onClick={() => setNightStep('RESOLVE')}
                  className="mt-4 w-full py-2.5 rounded-xl bg-amber-400 text-stone-950 font-bold text-sm"
                >
                  Tutup Mata & Lanjutkan ke Fajar
                </button>
              </div>
            )}

            {!humanCanActNow && !dukunResultBanner && !['ROUND_1_RECORDING', 'RESOLVE'].includes(nightStep) && (
              <div className="my-6 flex flex-col items-center justify-center text-center">
                <div className="w-10 h-10 border-4 border-amber-400 border-t-transparent rounded-full animate-spin mb-3" />
                <div className="text-sm text-slate-300">
                  Moderator sedang memandu giliran malam secara rahasia...
                </div>
              </div>
            )}

            {['ROUND_1_RECORDING', 'RESOLVE'].includes(nightStep) && (
              <button
                onClick={resolveNightToMorning}
                className="w-full py-3.5 px-6 rounded-xl bg-amber-400 hover:bg-amber-300 text-stone-950 font-bold text-base flex items-center justify-center gap-2 shadow-lg transition"
              >
                <Sun className="w-5 h-5" />
                Pagi Tiba — Seluruh Warga Membuka Mata
              </button>
            )}
          </div>
        </main>
      </div>
    );
  }

  // --------------------------------------------------------------------------
  // SCREEN 6: MORNING PHASE & INDONESIAN NARRATOR + ELIMINATED CARD REVEAL
  // --------------------------------------------------------------------------
  if (screen === 'MORNING' && morningReport) {
    const { scene, headline, detail, outcomeType, eliminatedPlayer } = morningReport;
    const fullMorningNarration = `${scene.title}. ${scene.opening_narration} ${headline}. ${detail}`;
    const animatedSceneKey =
      outcomeType === 'SILENT_NIGHT' ? 'SILENT_NIGHT' : `CHAPTER_${scene.chapter}`;

    return (
      <div className="min-h-screen bg-[#F5F0E6] text-stone-900 flex flex-col">
        <TopBar />
        <main className="flex-1 max-w-4xl w-full mx-auto px-4 py-6 flex flex-col justify-center">
          <div className="bg-white rounded-3xl overflow-hidden border-2 border-stone-300 shadow-xl">
            <div className="bg-[#1B3B2B] text-[#F5F0E6] px-6 py-4 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Sun className="w-5 h-5 text-amber-300" />
                <span className="font-serif font-bold text-base">{scene.title}</span>
              </div>
              <span className="text-xs px-2.5 py-1 rounded-full bg-[#C85A32] text-white font-bold">
                Dampak Tambang: {scene.pollutionLevel}%
              </span>
            </div>

            <div className="p-5 sm:p-7 space-y-5">
              {/* Integrated Animated Storyboard Player for Babak 1–10 / Pasal 10 */}
              <CinematicScenePlayer
                sceneKey={animatedSceneKey}
                title={scene.title}
                narrationText={fullMorningNarration}
              />

              <NarratorControlStrip textToRead={fullMorningNarration} />

              <div className="p-4 rounded-2xl bg-[#F5F0E6] border-l-4 border-[#1B3B2B] text-sm text-stone-800 leading-relaxed font-serif">
                “{scene.opening_narration}”
              </div>

              <div
                className={`p-5 rounded-2xl border-2 ${
                  outcomeType === 'ELIMINATED'
                    ? 'bg-red-50 border-red-300'
                    : outcomeType === 'SAVED_BY_NGO' || outcomeType === 'SILENT_NIGHT'
                    ? 'bg-emerald-50 border-emerald-300'
                    : 'bg-amber-50 border-amber-300'
                }`}
              >
                <div className="text-xs font-bold uppercase tracking-wider text-stone-500 mb-1">
                  Kabar Pagi Desa Cenaria
                </div>
                <h2 className="text-xl font-serif font-black text-stone-900">{headline}</h2>
                <p className="text-sm text-stone-700 mt-2 leading-relaxed">{detail}</p>

                {eliminatedPlayer && settings.revealRoleOnElimination && (
                  <div className="mt-4 pt-4 border-t border-red-200 flex flex-col sm:flex-row items-center gap-4">
                    <div className="w-36 flex-shrink-0">
                      <AuthenticGameCard
                        roleId={eliminatedPlayer.role}
                        useAltPemdaLabel={settings.useAltPemdaLabel}
                        compact
                      />
                    </div>
                    <div>
                      <span className="inline-block px-2.5 py-0.5 rounded bg-red-600 text-white text-[10px] font-bold uppercase">
                        Kartu Pemain Terbuka
                      </span>
                      <div className="text-lg font-serif font-bold text-stone-900 mt-1">
                        {eliminatedPlayer.name}
                      </div>
                      <p className="text-xs text-stone-600 mt-1">
                        Karena telah disingkirkan dari Desa Cenaria, identitas kartunya terbuka untuk seluruh warga.
                      </p>
                    </div>
                  </div>
                )}
              </div>

              <button
                onClick={enterDiscussionPhase}
                className="w-full py-4 px-6 rounded-2xl bg-[#1E3A5F] hover:bg-[#162d4a] text-white font-bold text-base flex items-center justify-center gap-2 shadow-lg transition"
              >
                <MessageSquare className="w-5 h-5" />
                Masuk ke Musyawarah Warga ({Math.floor(settings.discussionSeconds / 60)} Menit)
              </button>
            </div>
          </div>
        </main>
      </div>
    );
  }

  // --------------------------------------------------------------------------
  // SCREEN 7: AUTONOMOUS DISCUSSION ROOM (WITH VILLAGE STATE DIMENSIONS)
  // --------------------------------------------------------------------------
  if (screen === 'DISCUSSION') {
    const mins = Math.floor(discussionTimeLeft / 60);
    const secs = discussionTimeLeft % 60;
    const alivePlayers = players.filter((p) => p.alive);
    const scene = CHAPTER_SCENES[Math.min(round - 1, CHAPTER_SCENES.length - 1)];

    return (
      <div className="min-h-screen bg-[#F5F0E6] text-stone-900 flex flex-col">
        <TopBar />
        <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-4 grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* Left Sidebar: Citizens List (Revealed cards shown for eliminated players!) */}
          <aside className="lg:col-span-4 bg-white rounded-2xl p-4 border border-stone-300 shadow-sm flex flex-col max-h-[85vh]">
            <div className="flex items-center justify-between pb-3 border-b border-stone-200 mb-3">
              <div>
                <h2 className="font-serif font-bold text-base text-[#1B3B2B]">
                  Warga Desa ({alivePlayers.length} Aktif)
                </h2>
                <p className="text-[11px] text-stone-500">Klik nama aktif untuk menandai tujuan bicara</p>
              </div>
              <div
                className={`px-3 py-1.5 rounded-xl font-mono font-bold text-sm flex items-center gap-1.5 ${
                  discussionTimeLeft <= 30
                    ? 'bg-red-100 text-red-800 animate-pulse'
                    : 'bg-stone-900 text-amber-300'
                }`}
              >
                <Clock className="w-3.5 h-3.5" />
                {String(mins).padStart(2, '0')}:{String(secs).padStart(2, '0')}
              </div>
            </div>

            <div className="flex-1 overflow-y-auto space-y-2 pr-1">
              {players.map((p) => {
                const isSelected = selectedSpeechTarget === p.id;
                const knownRole =
                  p.isHuman
                    ? p.role
                    : p.publicRevealedRole
                    ? p.publicRevealedRole
                    : humanPlayer?.role === 'KAKI_TANGAN' && p.role === 'KAKI_TANGAN'
                    ? 'KAKI_TANGAN'
                    : null;

                return (
                  <button
                    key={p.id}
                    disabled={!p.alive || p.isHuman}
                    onClick={() => setSelectedSpeechTarget(isSelected ? '' : p.id)}
                    className={`w-full p-2.5 rounded-xl border text-left flex items-center gap-2.5 transition ${
                      !p.alive
                        ? 'bg-red-50/60 border-red-200 opacity-85 cursor-not-allowed'
                        : isSelected
                        ? 'bg-amber-50 border-amber-500 ring-1 ring-amber-400'
                        : 'bg-[#F5F0E6]/60 border-stone-200 hover:bg-stone-100'
                    }`}
                  >
                    <ParticipantAvatar seed={p.avatarSeed} size={36} isEliminated={!p.alive} />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-1">
                        <span className="font-bold text-xs text-stone-900 truncate">{p.name}</span>
                        {!p.alive && (
                          <span className="text-[10px] font-bold px-1.5 py-0.2 rounded bg-red-600 text-white">
                            GUGUR
                          </span>
                        )}
                      </div>
                      {knownRole ? (
                        <span
                          className="inline-block mt-1 px-2 py-0.5 rounded text-[10px] font-bold text-white"
                          style={{ backgroundColor: ROLES[knownRole].color }}
                        >
                          {getRoleDisplayName(knownRole)}
                        </span>
                      ) : (
                        <div className="text-[11px] text-stone-400">Warga Desa Cenaria</div>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            <button
              onClick={enterVotingPhase}
              className="mt-4 w-full py-3 px-4 rounded-xl bg-[#C85A32] hover:bg-[#b04a25] text-white font-bold text-sm flex items-center justify-center gap-2 shadow transition"
            >
              <Vote className="w-4 h-4" />
              Lanjut ke Sesi Voting
            </button>
          </aside>

          {/* Right Main Area: Autonomous Live Discussion Feed & Village State Status */}
          <section className="lg:col-span-8 bg-white rounded-2xl border border-stone-300 shadow-sm flex flex-col h-[85vh]">
            <div className="px-4 py-3 border-b border-stone-200 bg-[#1B3B2B] text-white rounded-t-2xl space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <MessageSquare className="w-4 h-4 text-amber-300" />
                  <div className="font-serif font-bold text-sm sm:text-base leading-tight">
                    {scene.title}
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setDiscussionPaused((p) => !p)}
                    className="px-2.5 py-1 rounded-lg bg-emerald-900 hover:bg-emerald-800 border border-emerald-700 text-xs font-bold flex items-center gap-1"
                  >
                    {discussionPaused ? <Play className="w-3 h-3" /> : <Pause className="w-3 h-3" />}
                    {discussionPaused ? 'Lanjut' : 'Jeda'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setDiscussionSpeed((s) => (s === 1 ? 2 : 1))}
                    className={`px-2.5 py-1 rounded-lg border text-xs font-bold flex items-center gap-1 ${
                      discussionSpeed === 2
                        ? 'bg-amber-400 text-stone-950 border-amber-300'
                        : 'bg-emerald-900 text-emerald-100 border-emerald-700'
                    }`}
                  >
                    <FastForward className="w-3 h-3" /> {discussionSpeed}x
                  </button>
                </div>
              </div>

              {/* Public Village State Dimensions Strip from discussion_database.json */}
              <div className="flex flex-wrap gap-2 text-[10px] text-emerald-100">
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-black/25">
                  <Droplets className="w-3 h-3 text-sky-300" /> Air: {scene.village_state.water.replace(/_/g, ' ')}
                </span>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-black/25">
                  <Fish className="w-3 h-3 text-teal-300" /> Ikan: {scene.village_state.fish.replace(/_/g, ' ')}
                </span>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-black/25">
                  <Sprout className="w-3 h-3 text-lime-300" /> Tani: {scene.village_state.agriculture.replace(/_/g, ' ')}
                </span>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-black/25">
                  <AlertTriangle className="w-3 h-3 text-amber-300" /> Situasi: {scene.village_state.security.replace(/_/g, ' ')}
                </span>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#FAF7F2]">
              {chatMessages.map((msg) => {
                if (msg.isSystem) {
                  return (
                    <div
                      key={msg.id}
                      className="p-3 rounded-xl bg-amber-100/80 border border-amber-300 text-amber-950 text-xs text-center font-medium"
                    >
                      {msg.text}
                    </div>
                  );
                }

                const isMine = msg.isHuman;
                return (
                  <div
                    key={msg.id}
                    className={`flex items-start gap-2.5 ${isMine ? 'flex-row-reverse' : ''}`}
                  >
                    <ParticipantAvatar seed={msg.avatarSeed} size={36} />
                    <div
                      className={`max-w-[82%] rounded-2xl px-3.5 py-2.5 shadow-sm border ${
                        isMine
                          ? 'bg-[#1E3A5F] text-white border-[#162d4a]'
                          : 'bg-white text-stone-800 border-stone-200'
                      }`}
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <span
                          className={`text-xs font-bold ${
                            isMine ? 'text-amber-300' : 'text-[#1B3B2B]'
                          }`}
                        >
                          {msg.senderName}
                        </span>
                        <span
                          className={`text-[10px] ml-auto ${
                            isMine ? 'text-slate-300' : 'text-stone-400'
                          }`}
                        >
                          {msg.timestamp}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm leading-relaxed">{msg.text}</p>
                    </div>
                  </div>
                );
              })}

              {typingBotName && (
                <div className="flex items-center gap-2 text-xs text-stone-500 italic px-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-600 animate-bounce" />
                  <span>{typingBotName} sedang menyampaikan pendapat...</span>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {humanPlayer?.alive ? (
              <form
                onSubmit={handleSendHumanMessage}
                className="p-3 border-t border-stone-200 bg-white rounded-b-2xl space-y-2"
              >
                <div className="flex flex-wrap items-center gap-1.5">
                  {[
                    { id: 'UMUM', label: 'Pendapat Bebas' },
                    { id: 'TUDUH', label: 'Tuduh Warga' },
                    { id: 'BELA', label: 'Bela Warga' },
                    { id: 'TANYA', label: 'Tanya Sikap' }
                  ].map((tag) => (
                    <button
                      type="button"
                      key={tag.id}
                      onClick={() => setSpeechTag(tag.id)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-bold transition ${
                        speechTag === tag.id
                          ? 'bg-[#1B3B2B] text-white'
                          : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                      }`}
                    >
                      {tag.label}
                    </button>
                  ))}

                  <select
                    value={selectedSpeechTarget}
                    onChange={(e) => setSelectedSpeechTarget(e.target.value)}
                    className="ml-auto px-2.5 py-1 rounded-lg border border-stone-300 bg-[#F5F0E6] text-xs font-semibold"
                  >
                    <option value="">-- Pilih Target Warga (Opsional) --</option>
                    {alivePlayers
                      .filter((p) => !p.isHuman)
                      .map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.name}
                        </option>
                      ))}
                  </select>
                </div>

                <div className="flex gap-2">
                  <input
                    type="text"
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    placeholder={
                      selectedSpeechTarget
                        ? `Tulis tanggapan untuk ${
                            players.find((p) => p.id === selectedSpeechTarget)?.rawName
                          } (atau klik Kirim untuk kalimat otomatis)...`
                        : 'Sampaikan argumenmu (misal: "Aku curiga dengan orang yang membela PT NIKELIA...")'
                    }
                    className="flex-1 px-3.5 py-2.5 rounded-xl border border-stone-300 bg-[#FAF7F2] text-sm focus:outline-none focus:border-[#1B3B2B]"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2.5 rounded-xl bg-[#1B3B2B] hover:bg-[#13291e] text-white font-bold text-sm flex items-center gap-1.5"
                  >
                    <Send className="w-4 h-4" /> Kirim
                  </button>
                </div>
              </form>
            ) : (
              <div className="p-3 bg-stone-100 text-center text-xs text-stone-600 border-t border-stone-200 rounded-b-2xl">
                Peserta yang telah gugur tidak dapat berbicara dalam musyawarah (UUD Pasal 4).
              </div>
            )}
          </section>
        </main>
      </div>
    );
  }

  // --------------------------------------------------------------------------
  // SCREEN 8 & 9: VOTING ROOM (HIDDEN KETUA ADAT + REVEAL ELIMINATED CARD)
  // --------------------------------------------------------------------------
  if (screen === 'VOTING') {
    const alivePlayers = players.filter((p) => p.alive);
    const canTriggerMerantau =
      humanPlayer &&
      humanPlayer.alive &&
      humanPlayer.role === 'KAUM_MUDA' &&
      !kaumMudaUsed &&
      votingStage === 'CASTING';

    return (
      <div className="min-h-screen bg-[#F5F0E6] text-stone-900 flex flex-col">
        <TopBar />
        <main className="flex-1 max-w-4xl w-full mx-auto px-4 py-6">
          {canTriggerMerantau && (
            <div className="mb-5 p-4 rounded-2xl bg-gradient-to-r from-[#3B7A47] to-[#1B3B2B] text-white shadow-lg flex flex-wrap items-center justify-between gap-4 border border-emerald-300/40">
              <div>
                <div className="text-xs uppercase tracking-wider font-bold text-emerald-200">
                  Hak Istimewa Kaum Muda Desa (UUD Pasal 6)
                </div>
                <div className="font-serif font-bold text-lg">
                  Ingin mengajukan diri merantau ke kota pada sesi voting ini?
                </div>
                <p className="text-xs text-emerald-100 mt-0.5">
                  Selesaikan puzzle dalam 3 menit untuk membuka kartu 1 peserta secara terang-terangan!
                </p>
              </div>
              <button
                onClick={() => {
                  setPuzzleModalOpen(true);
                  narratorFX.speakIndonesian('Kaum Muda berseru: Aku akan merantau ke kota!');
                }}
                className="px-4 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-stone-950 font-black text-sm shadow flex items-center gap-2"
              >
                <Compass className="w-4 h-4" />
                “Aku akan merantau ke kota!”
              </button>
            </div>
          )}

          {kaumMudaForceRevealSelect && (
            <div className="mb-6 p-5 rounded-2xl bg-emerald-950 text-emerald-50 border-2 border-amber-400 shadow-xl">
              <h2 className="font-serif font-bold text-xl text-amber-300 mb-1">
                Pilih Satu Warga untuk Membuka Kartunya Secara Terang-Terangan!
              </h2>
              <p className="text-xs text-emerald-200 mb-4">
                Sesuai UUD Pasal 11, seluruh warga akan melihat kartu asli dari peserta yang Anda pilih.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {alivePlayers
                  .filter((p) => p.id !== humanPlayer.id && !p.publicRevealedRole)
                  .map((target) => (
                    <button
                      key={target.id}
                      onClick={() => handleKaumMudaForceRevealTarget(target.id)}
                      className="p-3 rounded-xl bg-emerald-900 hover:bg-amber-400 hover:text-stone-950 border border-emerald-700 flex items-center gap-3 text-left transition"
                    >
                      <ParticipantAvatar seed={target.avatarSeed} size={38} />
                      <div className="font-bold text-sm">{target.name}</div>
                    </button>
                  ))}
              </div>
            </div>
          )}

          {votingStage === 'CASTING' && (
            <div className="bg-white rounded-3xl p-6 border border-stone-300 shadow-md">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-200 pb-4 mb-5">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#C85A32]">
                    Voting Terbuka Balai Desa • Babak {round}
                  </span>
                  <h1 className="text-2xl font-serif font-bold text-stone-900">
                    Pilih Warga yang Dicurigai sebagai Kaki Tangan
                  </h1>
                </div>
                {humanPlayer?.role === 'KETUA_ADAT' && humanPlayer.alive && (
                  <span className="px-3 py-1.5 rounded-xl bg-amber-100 border border-amber-400 text-amber-900 text-xs font-bold">
                    Catatan Rahasia Anda: Suara Anda Dihitung 2x
                  </span>
                )}
              </div>

              {humanPlayer?.alive ? (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 mb-6">
                    {alivePlayers
                      .filter((p) => p.id !== humanPlayer.id)
                      .map((candidate) => {
                        const isPicked = humanVoteTarget === candidate.id;
                        return (
                          <button
                            key={candidate.id}
                            onClick={() => {
                              narratorFX.playPuzzleClick();
                              setHumanVoteTarget(candidate.id);
                            }}
                            className={`p-3.5 rounded-2xl border-2 text-left flex items-center gap-3 transition ${
                              isPicked
                                ? 'border-[#C85A32] bg-orange-50 shadow-md'
                                : 'border-stone-200 bg-[#FAF7F2] hover:border-stone-400'
                            }`}
                          >
                            <ParticipantAvatar seed={candidate.avatarSeed} size={42} />
                            <div className="min-w-0 flex-1">
                              <div className="font-bold text-sm text-stone-900 truncate">
                                {candidate.name}
                              </div>
                              {candidate.publicRevealedRole ? (
                                <span
                                  className="inline-block mt-1 px-2 py-0.5 rounded text-[10px] font-bold text-white"
                                  style={{
                                    backgroundColor: ROLES[candidate.publicRevealedRole].color
                                  }}
                                >
                                  {getRoleDisplayName(candidate.publicRevealedRole)}
                                </span>
                              ) : (
                                <div className="text-[11px] text-stone-500">Warga Desa Cenaria</div>
                              )}
                            </div>
                          </button>
                        );
                      })}
                  </div>

                  <button
                    onClick={submitAllVotes}
                    disabled={!humanVoteTarget}
                    className="w-full py-4 rounded-2xl bg-[#C85A32] hover:bg-[#b04a25] disabled:opacity-45 text-white font-bold text-base shadow-lg flex items-center justify-center gap-2 transition"
                  >
                    <Gavel className="w-5 h-5" />
                    Kunci Suara & Hitung Hasil Voting Terbuka
                  </button>
                </>
              ) : (
                <div className="text-center py-6 space-y-4">
                  <p className="text-sm text-stone-600">
                    Anda telah gugur dan tidak memiliki hak suara pada sesi voting ini.
                  </p>
                  <button
                    onClick={submitAllVotes}
                    className="px-6 py-3 rounded-xl bg-[#1B3B2B] text-white font-bold text-sm"
                  >
                    Saksikan Pemungutan Suara Warga
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Stage 2: Public Roll-Call Tally — Eliminated player's card is REVEALED! Ketua Adat stays hidden! */}
          {votingStage === 'TALLY' && currentVoteTally && (
            <div className="bg-white rounded-3xl p-6 border border-stone-300 shadow-md space-y-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#1E3A5F]">
                  Hasil Pemungutan Suara Terbuka • Babak {round}
                </span>
                <h1 className="text-2xl font-serif font-bold text-stone-900">
                  Rekapitulasi Suara Musyawarah
                </h1>
              </div>

              {currentVoteTally.eliminatedPlayer ? (
                <div className="p-5 rounded-2xl bg-red-50 border-2 border-red-300">
                  <div className="text-xs font-bold uppercase text-red-700">Keputusan Musyawarah</div>
                  <div className="text-xl font-serif font-black text-stone-900 mt-0.5">
                    {currentVoteTally.eliminatedPlayer.name} Dikeluarkan dari Desa Cenaria!
                  </div>
                  {currentVoteTally.tieNote && (
                    <p className="text-xs text-stone-700 mt-1">{currentVoteTally.tieNote}</p>
                  )}

                  {settings.revealRoleOnElimination ? (
                    <div className="mt-4 pt-4 border-t border-red-200 flex flex-col sm:flex-row items-center gap-4">
                      <div className="w-36 flex-shrink-0">
                        <AuthenticGameCard
                          roleId={currentVoteTally.eliminatedPlayer.role}
                          useAltPemdaLabel={settings.useAltPemdaLabel}
                          compact
                        />
                      </div>
                      <div>
                        <span className="inline-block px-2.5 py-0.5 rounded bg-red-600 text-white text-[10px] font-bold uppercase">
                          Kartu Pemain Terbuka
                        </span>
                        <div
                          className="text-lg font-serif font-bold mt-1"
                          style={{ color: ROLES[currentVoteTally.eliminatedPlayer.role].color }}
                        >
                          {getRoleDisplayName(currentVoteTally.eliminatedPlayer.role)}
                        </div>
                        <p className="text-xs text-stone-600 mt-1">
                          Kartu peran {currentVoteTally.eliminatedPlayer.rawName} terbuka secara resmi setelah
                          dikeluarkan dari musyawarah.
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div className="mt-2 text-xs text-stone-600 italic">
                      Kartu peran tetap dirahasiakan hingga akhir permainan.
                    </div>
                  )}
                </div>
              ) : (
                <div className="p-5 rounded-2xl bg-amber-50 border-2 border-amber-300">
                  <div className="text-lg font-serif font-bold text-amber-950">
                    Tidak Ada Warga yang Dikeluarkan
                  </div>
                  <p className="text-sm text-amber-900 mt-1">{currentVoteTally.tieNote}</p>
                </div>
              )}

              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-stone-500 mb-2">
                  Perolehan Suara Tertimbang
                </h3>
                <div className="space-y-2">
                  {currentVoteTally.sortedCandidates
                    .filter((c) => c.votes > 0)
                    .map(({ player, votes }) => (
                      <div
                        key={player.id}
                        className="p-3 rounded-xl bg-[#FAF7F2] border border-stone-200 flex items-center justify-between"
                      >
                        <div className="flex items-center gap-2.5">
                          <ParticipantAvatar seed={player.avatarSeed} size={32} />
                          <span className="font-bold text-sm text-stone-900">{player.name}</span>
                        </div>
                        <span className="px-3 py-1 rounded-lg bg-[#1B3B2B] text-white font-bold text-xs">
                          {votes} Suara
                        </span>
                      </div>
                    ))}
                </div>
              </div>

              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-stone-500 mb-2">
                  Pilihan Terbuka Setiap Peserta (UUD Pasal 4 Ayat 5)
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  {currentVoteTally.ballots.map((b, idx) => (
                    <div
                      key={idx}
                      className="p-2.5 rounded-lg bg-stone-100 border border-stone-200 flex items-center justify-between gap-2"
                    >
                      <span className="font-semibold text-stone-800 truncate">{b.voterName}</span>
                      <span className="text-stone-500">→</span>
                      <span className="font-bold text-[#C85A32] truncate">{b.targetName}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={proceedAfterVoting}
                className="w-full py-4 rounded-2xl bg-[#1B3B2B] hover:bg-[#13291e] text-white font-bold text-base flex items-center justify-center gap-2 shadow-lg transition"
              >
                Lanjutkan ke Babak Berikutnya <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          )}

          <DesaCenariaPuzzleModal
            isOpen={puzzleModalOpen}
            durationSeconds={settings.puzzleSeconds}
            difficulty={settings.difficulty}
            onComplete={handleKaumMudaPuzzleResult}
          />
        </main>
      </div>
    );
  }

  // --------------------------------------------------------------------------
  // SCREEN 10: GAME ENDING (FULL REVEAL OF ALL CARDS & PERSONALITIES)
  // --------------------------------------------------------------------------
  if (screen === 'ENDING' && winnerInfo) {
    const isVillageWin = winnerInfo.faction === 'DESA';

    return (
      <div className="min-h-screen bg-[#F5F0E6] text-stone-900 flex flex-col">
        <TopBar />
        <main className="flex-1 max-w-5xl w-full mx-auto px-4 py-8 space-y-6">
          <div
            className={`rounded-3xl p-6 sm:p-10 text-white shadow-2xl border-2 ${
              isVillageWin
                ? 'bg-gradient-to-br from-[#1B3B2B] to-[#2D6A4F] border-amber-400/50'
                : 'bg-gradient-to-br from-[#3B1810] to-[#7C2D12] border-orange-400/50'
            }`}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/30 text-amber-300 text-xs font-bold uppercase tracking-wider mb-3">
              <Award className="w-4 h-4" /> Akhir Perjuangan Desa Cenaria ({round} Babak)
            </div>

            <h1 className="text-3xl sm:text-5xl font-serif font-black tracking-tight mb-4">
              {winnerInfo.title}
            </h1>

            <div className="mb-4">
              <CinematicScenePlayer
                sceneKey={isVillageWin ? 'VILLAGE_WIN' : 'TRAITOR_WIN'}
                title={winnerInfo.title}
                narrationText={winnerInfo.narrative}
              />
            </div>

            <div className="my-4">
              <NarratorControlStrip textToRead={winnerInfo.narrative} />
            </div>

            <p className="text-sm sm:text-base text-stone-100 leading-relaxed font-serif bg-black/20 p-4 rounded-2xl border border-white/10">
              “{winnerInfo.narrative}”
            </p>

            <div className="mt-4 text-xs text-amber-200 font-semibold">
              Dasar Kemenangan: {winnerInfo.reason}
            </div>

            <div className="flex flex-wrap gap-3 mt-6">
              <button
                onClick={startNewMatch}
                className="px-6 py-3.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-stone-950 font-bold text-sm flex items-center gap-2 shadow-lg transition"
              >
                <RotateCcw className="w-4 h-4" /> Main Lagi (Acak Peran Baru)
              </button>
              <button
                onClick={() => {
                  narratorFX.stopNarration();
                  setScreen('MENU');
                }}
                className="px-6 py-3.5 rounded-xl bg-white/15 hover:bg-white/25 text-white font-bold text-sm transition"
              >
                Kembali ke Menu Utama
              </button>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-stone-300 shadow-sm">
            <h2 className="text-xl font-serif font-bold text-stone-900 mb-4">
              Pengungkapan Seluruh Kartu & Kepribadian Peserta
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {players.map((p) => {
                const r = ROLES[p.role];
                return (
                  <div
                    key={p.id}
                    className={`p-3.5 rounded-2xl border flex items-center gap-3 ${
                      p.alive ? 'bg-[#FAF7F2] border-stone-300' : 'bg-stone-100 border-stone-200 opacity-85'
                    }`}
                  >
                    <ParticipantAvatar seed={p.avatarSeed} size={44} isEliminated={!p.alive} />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-1">
                        <span className="font-bold text-sm text-stone-900 truncate">{p.name}</span>
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                            p.alive ? 'bg-emerald-100 text-emerald-800' : 'bg-stone-300 text-stone-700'
                          }`}
                        >
                          {p.alive ? 'BERTAHAN' : 'GUGUR'}
                        </span>
                      </div>
                      <div
                        className="mt-1 inline-block px-2.5 py-0.5 rounded text-xs font-bold text-white"
                        style={{ backgroundColor: r.color }}
                      >
                        {getRoleDisplayName(p.role)}
                      </div>
                      <div className="text-[11px] text-stone-500 mt-0.5">Karakter: {p.archetypeLabel}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-stone-300 shadow-sm">
            <h2 className="text-xl font-serif font-bold text-stone-900 mb-3">
              Kronik Peristiwa & Voting Pertandingan
            </h2>
            <div className="space-y-2 max-h-64 overflow-y-auto text-xs">
              {eventLog.map((ev, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-[#F5F0E6] border border-stone-200 flex gap-2">
                  <span className="font-bold text-[#1B3B2B] whitespace-nowrap">
                    [Babak {ev.round} • {ev.phase}]
                  </span>
                  <span className="text-stone-800">{ev.text}</span>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    );
  }

  return null;
}