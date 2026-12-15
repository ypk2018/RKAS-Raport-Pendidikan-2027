export interface RecommendationItem {
  id: number;
  indikatorUtama: string;
  capaian: string;
  skor: string;
  akarMasalahLevel1: string;
  akarMasalahLevel2: string;
  kegiatanBenahi: string;
  inspirasiBenahi: string[];
  tautanReferensi: string;
  kegiatanArkasOptions: string[];
}

export interface RkasItem {
  id: string;
  no: number;
  kegiatanBenahi: string;
  penjelasanImplementasi: string;
  kegiatanArkas: string;
  uraianKegiatanArkas: string;
  bulanDianggarkan: string;
  jumlah: number;
  satuan: string;
  hargaSatuan: number;
  total: number;
  kategori: string; // e.g. Literasi, Numerasi, Karakter, Iklim Aman, Iklim Kebinekaan, Manajemen
}

export const SCHOOL_INFO = {
  name: "SMP NEGERI 7 SENTANI",
  npsn: "60300163",
  kabupaten: "Kab. Jayapura",
  provinsi: "Provinsi Papua",
  tahunRujukan: "2026",
  tahunAnggaran: "2027",
  sumberDana: "BOS Reguler (BOSP)",
  kepalaSekolah: "Kepala Sekolah SMPN 7 Sentani",
  bendahara: "Tim ARKAS Sekolah",
};

export const RAPOR_PENDIDIKAN_RECOMMENDATIONS: RecommendationItem[] = [
  {
    id: 1,
    indikatorUtama: "D.1 Kualitas Pembelajaran",
    capaian: "Sedang",
    skor: "57,09",
    akarMasalahLevel1: "D.1 Kualitas pembelajaran",
    akarMasalahLevel2: "D.1.5 Ketersediaan Muatan Wajib Bahasa Daerah dalam Pembelajaran",
    kegiatanBenahi: "Penyediaan muatan wajib bahasa daerah yang terintegrasi dalam berbagai kegiatan pembelajaran dan pembiasaan.",
    inspirasiBenahi: [
      "Kepala satuan pendidikan bersama pendidik memetakan muatan bahasa daerah yang dapat diintegrasikan dalam berbagai kegiatan pembelajaran dan pembiasaan.",
      "Pendidik mengembangkan kegiatan pembelajaran yang mengintegrasikan muatan bahasa daerah, misalnya Bahasa Indonesia, seni budaya, literasi, dll.",
      "Satuan pendidikan mengembangkan kegiatan pembiasaan yang mendorong penggunaan bahasa daerah dalam interaksi sekolah.",
      "Pendidik mengikuti kelompok belajar, berbagi praktik, atau kegiatan pengembangan kompetensi bahasa daerah."
    ],
    tautanReferensi: "https://bastra.kemendikdasmen.go.id/sabda/modul",
    kegiatanArkasOptions: [
      "Penyusunan Kurikulum",
      "Penyediaan dan/atau pengembangan konten pembelajaran",
      "Penyediaan atau pembuatan media pembelajaran",
      "Pengadaan buku/koleksi perpustakaan (selain buku teks, pengayaan, dan referensi)",
      "Pelaksanaan Kegiatan Ekstrakurikuler (diluar Kepramukaan)",
      "Pelaksanaan Lomba Lomba"
    ]
  },
  {
    id: 2,
    indikatorUtama: "D.1 Kualitas Pembelajaran",
    capaian: "Sedang",
    skor: "57,09",
    akarMasalahLevel1: "D.3 Kepemimpinan instruksional",
    akarMasalahLevel2: "D.3.3 Dukungan Kepala Sekolah untuk Refleksi Guru",
    kegiatanBenahi: "Pemberian dukungan kepada pendidik untuk melakukan refleksi terhadap proses pembelajaran.",
    inspirasiBenahi: [
      "Kepala satuan pendidikan dan pendidik meningkatkan kompetensi dalam melakukan refleksi atas praktik mengajar melalui pelatihan dan diskusi.",
      "Kepala satuan pendidikan dan pendidik merancang dan melaksanakan proses pembelajaran yang mengintegrasikan dukungan untuk refleksi pendidik.",
      "Kepala satuan pendidikan menyusun kebijakan yang mendorong refleksi pendidik melalui program yang membutuhkan anggaran maupun tanpa anggaran."
    ],
    tautanReferensi: "https://guru.kemendikdasmen.go.id/pelatihan-mandiri/topik/65",
    kegiatanArkasOptions: [
      "Penyusunan kurikulum",
      "Peningkatan Kompetensi Kepala Sekolah",
      "Penyusunan silabus/tujuan pembelajaran",
      "Peningkatan kompetensi pendidik untuk memahami kurikulum dan cara mengajarkannya",
      "Peningkatan Kompetensi Guru untuk pengembangan diri melalui kebiasaan refleksi"
    ]
  },
  {
    id: 3,
    indikatorUtama: "D.4 Iklim Keamanan Satuan Pendidikan",
    capaian: "Sedang",
    skor: "60,54",
    akarMasalahLevel1: "D.4 Iklim keamanan satuan pendidikan",
    akarMasalahLevel2: "D.4.8 Keamanan Murid dari Kekerasan Seksual",
    kegiatanBenahi: "Aktivitas peningkatan kapasitas satuan pendidikan dalam menjamin keamanan murid dari tindakan kekerasan seksual.",
    inspirasiBenahi: [
      "Kepala satuan pendidikan dan pendidik meningkatkan kompetensi dalam memahami definisi, bentuk perilaku, dampak, serta strategi pencegahan dan penanganan kekerasan seksual dengan pendekatan ramah anak.",
      "Pendidik meningkatkan kapasitas dalam mengenali tanda dan risiko kekerasan seksual serta membangun komunikasi yang aman.",
      "Pendidik mengintegrasikan penguatan pengetahuan dan keterampilan perlindungan diri murid ke dalam pembelajaran."
    ],
    tautanReferensi: "https://guru.kemendikdasmen.go.id/pelatihan-mandiri/topik/4",
    kegiatanArkasOptions: [
      "Pengembangan program pencegahan dan penanganan kekerasan dan kekerasan seksual di satuan pendidikan (termasuk Program Roots)",
      "Peningkatan kompetensi guru untuk memahami tentang perundungan, kekerasan, dan kekerasan seksual",
      "Peningkatan Kompetensi Guru untuk pengelolaan lingkungan pembelajaran yang aman dan nyaman"
    ]
  },
  {
    id: 4,
    indikatorUtama: "D.4 Iklim Keamanan Satuan Pendidikan",
    capaian: "Sedang",
    skor: "60,54",
    akarMasalahLevel1: "D.18 Kesiapsiagaan Bencana dan Perubahan Iklim",
    akarMasalahLevel2: "D.18.2 Manajemen Penanggulangan Bencana di Satuan Pendidikan dan Kesinambungan Pendidikan",
    kegiatanBenahi: "Penguatan tata kelola, kelembagaan siaga bencana, penyusunan prosedur kedaruratan terpadu, pelaksanaan simulasi evakuasi berkala.",
    inspirasiBenahi: [
      "Kepala satuan pendidikan membentuk Tim Siaga Bencana Satdik/Pokja SPAB serta menetapkan dan menyosialisasikan SOP evakuasi.",
      "Satuan pendidikan memfasilitasi pendidik, tenaga kependidikan, dan murid melaksanakan simulasi evakuasi mandiri minimal 1x per semester.",
      "Kepala satuan pendidikan bersama warga sekolah menyusun dokumen rencana kontinjensi."
    ],
    tautanReferensi: "https://guru.kemendikdasmen.go.id/pelatihan-mandiri/topik/spab",
    kegiatanArkasOptions: [
      "Penyusunan perencanaan program satuan pendidikan (Visi Misi Sekolah, RKJM, RKT, RKAS)",
      "Pengembangan sekolah sehat, sekolah aman, sekolah ramah anak, sekolah inklusi, sekolah adiwiyata",
      "Tindakan tanggap darurat dampak bencana",
      "Peningkatan Kompetensi Guru untuk pengelolaan lingkungan pembelajaran yang aman dan nyaman"
    ]
  },
  {
    id: 5,
    indikatorUtama: "A.2 Kemampuan Numerasi",
    capaian: "Sedang (60,26% murid mencapai kompetensi minimum)",
    skor: "60,26%",
    akarMasalahLevel1: "A.2 Kemampuan numerasi",
    akarMasalahLevel2: "A.2.2 Kompetensi pada Domain Aljabar",
    kegiatanBenahi: "Kemampuan untuk memahami aljabar berkaitan erat dengan kemampuan numerasi murid secara keseluruhan.",
    inspirasiBenahi: [
      "Kepala satuan pendidikan dan pendidik meningkatkan kompetensi dengan mempelajari tentang domain aljabar melalui pelatihan dan diskusi.",
      "Kepala satuan pendidikan dan pendidik merencanakan pembelajaran dan mengimplementasikan pengetahuan tentang domain bilangan melalui intrakurikuler dan kokurikuler.",
      "Kepala satuan pendidikan mendorong perbaikan kemampuan domain aljabar melalui program dan kebijakan."
    ],
    tautanReferensi: "https://guru.kemendikdasmen.go.id/pelatihan-mandiri/topik/126",
    kegiatanArkasOptions: [
      "Peningkatan kompetensi Guru untuk memperkuat numerasi",
      "Pengembangan kegiatan literasi dan numerasi",
      "Peningkatan kompetensi pendidik untuk pembelajaran berorientasi pada murid",
      "Penyediaan atau pembuatan media pembelajaran",
      "Pelatihan pembelajaran mendalam",
      "Peningkatan Kompetensi Guru untuk memahami konten pembelajaran dan cara mengajarkannya"
    ]
  },
  {
    id: 6,
    indikatorUtama: "A.2 Kemampuan Numerasi",
    capaian: "Sedang (60,26% murid mencapai kompetensi minimum)",
    skor: "60,26%",
    akarMasalahLevel1: "D.1 Kualitas pembelajaran",
    akarMasalahLevel2: "D.1.6 Pelaksanaan Asesmen Holistik untuk Perbaikan Pembelajaran",
    kegiatanBenahi: "Upaya satuan pendidikan untuk memperkuat kemampuan pendidik dalam merencanakan, melaksanakan, dan memanfaatkan hasil asesmen numerasi.",
    inspirasiBenahi: [
      "Kepala satuan pendidikan dan pendidik meningkatkan kompetensi melalui pelatihan dan refleksi pendidik dalam merancang asesmen numerasi berbasis masalah kontekstual.",
      "Pendidik memanfaatkan hasil asesmen numerasi untuk menyesuaikan pengajaran dan memberi umpan balik.",
      "Kepala satuan pendidikan memfasilitasi pendidik berbagi soal numerasi kontekstual."
    ],
    tautanReferensi: "https://repositori.kemendikdasmen.go.id/33290/",
    kegiatanArkasOptions: [
      "Peningkatan Kompetensi Pendidik untuk asesmen, umpan balik dan pelaporan yang berpusat pada murid",
      "Penyusunan kisi-kisi dan penyusunan soal penilaian sumatif",
      "Pelaksanaan kegiatan kelompok belajar di satuan pendidikan",
      "Penyiapan dan Pelaksanaan Asesmen di Awal Pembelajaran",
      "Pelaksanaan refleksi pembelajaran"
    ]
  },
  {
    id: 7,
    indikatorUtama: "A.1 Kemampuan Literasi",
    capaian: "Sedang (58,97% murid mencapai kompetensi minimum)",
    skor: "58,97%",
    akarMasalahLevel1: "A.1 Kemampuan literasi",
    akarMasalahLevel2: "A.1.1 Kompetensi Membaca Teks Informasi",
    kegiatanBenahi: "Kemampuan untuk memahami teks informasi berkaitan erat dengan kemampuan literasi murid secara keseluruhan.",
    inspirasiBenahi: [
      "Kepala satuan pendidikan dan pendidik meningkatkan kompetensi dalam mengembangkan pembelajaran membaca teks informasi melalui pelatihan dan diskusi.",
      "Kepala satuan pendidikan dan pendidik merencanakan serta mengimplementasikan pembelajaran yang mengembangkan kemampuan murid membaca teks informasi.",
      "Kepala satuan pendidikan mendorong pendidik meningkatkan kompetensi berorientasi peningkatan membaca teks informasi."
    ],
    tautanReferensi: "https://guru.kemendikdasmen.go.id/pelatihan-mandiri/topik/21",
    kegiatanArkasOptions: [
      "Peningkatan kompetensi pendidik untuk memperkuat literasi",
      "Pengembangan kegiatan literasi dan numerasi",
      "Kegiatan pemberdayaan perpustakaan terutama untuk pengembangan minat baca murid",
      "Pengadaan buku/koleksi perpustakaan (selain buku teks, pengayaan, dan referensi)",
      "Pengadaan Buku Teks Utama/Pendamping murid",
      "Pengadaan Buku Teks Utama/Pendamping Pendidik",
      "Pengadaan buku pengayaan dan referensi",
      "Penyediaan buku nonteks"
    ]
  },
  {
    id: 8,
    indikatorUtama: "A.1 Kemampuan Literasi",
    capaian: "Sedang (58,97% murid mencapai kompetensi minimum)",
    skor: "58,97%",
    akarMasalahLevel1: "D.1 Kualitas pembelajaran",
    akarMasalahLevel2: "D.1.6 Pelaksanaan Asesmen Holistik untuk Perbaikan Pembelajaran",
    kegiatanBenahi: "Perencanaan, pelaksanaan, dan pemanfaatan hasil asesmen literasi yang menyeluruh oleh pendidik sebagai dasar perbaikan pembelajaran.",
    inspirasiBenahi: [
      "Pelatihan dan refleksi pendidik dalam merancang asesmen literasi yang mengukur pemahaman beragam teks.",
      "Pendidik memanfaatkan hasil asesmen literasi untuk menyesuaikan pengajaran dan memberi umpan balik.",
      "Kepala satuan pendidikan memfasilitasi pendidik dan tindak lanjut asesmen kemampuan literasi."
    ],
    tautanReferensi: "https://www.youtube.com/watch?v=51AkZ9G9ANo",
    kegiatanArkasOptions: [
      "Peningkatan Kompetensi Guru untuk asesmen, umpan balik dan pelaporan yang berpusat pada peserta didik",
      "Penyusunan kisi-kisi dan penyusunan soal penilaian sumatif",
      "Pelaksanaan kegiatan kelompok belajar di satuan pendidikan",
      "Penyiapan dan Pelaksanaan Asesmen di Awal Pembelajaran",
      "Pelaksanaan refleksi pembelajaran"
    ]
  },
  {
    id: 9,
    indikatorUtama: "D.8 Iklim Kebinekaan",
    capaian: "Baik",
    skor: "64,02",
    akarMasalahLevel1: "D.8 Iklim Kebinekaan",
    akarMasalahLevel2: "D.8.3 Toleransi dan Kesetaraan Murid",
    kegiatanBenahi: "Aktivitas peningkatan kapasitas satuan pendidikan dalam mendukung terciptanya lingkungan yang mendukung kesetaraan dan keragaman agama dan budaya.",
    inspirasiBenahi: [
      "Kepala satuan pendidikan dan seluruh warga sekolah meningkatkan kompetensi terkait toleransi, kesetaraan, penghargaan terhadap perbedaan, dan pencegahan diskriminasi antarmurid.",
      "Kepala satuan pendidikan dan pendidik merancang program intrakurikuler dan kokurikuler yang memberikan ruang bagi murid berinteraksi.",
      "Kepala satuan pendidikan menyusun dan menerapkan kebijakan serta pembiasaan yang menjamin setiap murid memperoleh perlakuan setara."
    ],
    tautanReferensi: "https://guru.kemendikdasmen.go.id/pelatihan-mandiri/topik/47",
    kegiatanArkasOptions: [
      "Program pembinaan kemuridan dan kepemimpinan murid",
      "Pengembangan kegiatan pelibatan orang tua/wali/keluarga di pembelajaran",
      "Peningkatan kompetensi pendidik untuk memahami sikap inklusif, toleran, dan kesetaraan gender",
      "Peningkatan Kompetensi pendidik untuk memahami toleransi/kesetaraan/moderasi beragama dan budaya"
    ]
  },
  {
    id: 10,
    indikatorUtama: "D.8 Iklim Kebinekaan",
    capaian: "Baik",
    skor: "64,02",
    akarMasalahLevel1: "D.5 Program dan kebijakan satuan pendidikan",
    akarMasalahLevel2: "E.5.1 Program dan Kebijakan Satuan Pendidikan tentang Perundungan",
    kegiatanBenahi: "Aktivitas peningkatan kapasitas satuan pendidikan yang bertujuan mendukung terlaksananya program dan kebijakan pencegahan perundungan.",
    inspirasiBenahi: [
      "Kepala satuan pendidikan dan pendidik mempelajari tentang program dan kebijakan mengenai pencegahan dan penanganan perundungan di satuan pendidikan.",
      "Mengintegrasikan pengetahuan tentang program pencegahan perundungan ke dalam intrakurikuler dan kokurikuler.",
      "Mendorong perbaikan program dan kebijakan pencegahan dan penanganan perundungan."
    ],
    tautanReferensi: "https://guru.kemendikdasmen.go.id/pelatihan-mandiri/topik/42",
    kegiatanArkasOptions: [
      "Pelaksanaan kegiatan orientasi murid baru yang bersifat akademik dan pengenalan lingkungan tanpa kekerasan",
      "Penerapan program pencegahan perundungan",
      "Peningkatan kompetensi pendidik untuk memahami tentang perundungan, kekerasan, dan kekerasan seksual",
      "Penyusunan perencanaan, pelaksanaan pengawasan, tata tertib Satuan Pendidikan",
      "Pengembangan program pencegahan dan penanganan kekerasan di satuan pendidikan (termasuk Program Roots)"
    ]
  },
  {
    id: 11,
    indikatorUtama: "A.3 Karakter",
    capaian: "Baik",
    skor: "53,33",
    akarMasalahLevel1: "A.3 Karakter",
    akarMasalahLevel2: "A.3.8 Kolaborasi",
    kegiatanBenahi: "Kebiasaan peduli, berbagi, dan bekerja sama dengan berbagai kalangan dalam kehidupan sehari-hari mendukung penguatan kemampuan kolaborasi murid.",
    inspirasiBenahi: [
      "Kepala satuan pendidikan dan pendidik menyiapkan dukungan penguatan Kolaborasi melalui pengembangan kompetensi memfasilitasi kerja sama murid.",
      "Merencanakan dan melaksanakan pembelajaran yang menumbuhkan kepedulian, berbagi, dan kerja sama.",
      "Menyelenggarakan kegiatan yang membiasakan murid peduli dan bekerja sama dengan berbagai kalangan."
    ],
    tautanReferensi: "https://cerdasberkarakter.kemendikdasmen.go.id/gerakan7kebiasaan/#panduan",
    kegiatanArkasOptions: [
      "Penguatan pendidikan karakter dan penumbuhan budi pekerti",
      "Peningkatan Kompetensi Guru untuk Pemahaman Profil Pelajar Pancasila: Gotong Royong",
      "Pelaksanaan Ekstrakurikuler Kepramukaan",
      "Pelaksanaan Kegiatan Ekstrakurikuler (diluar Kepramukaan)",
      "Pengembangan kegiatan pelibatan orang tua/wali/keluarga di pembelajaran"
    ]
  },
  {
    id: 12,
    indikatorUtama: "A.3 Karakter",
    capaian: "Baik",
    skor: "53,33",
    akarMasalahLevel1: "D.1 Kualitas pembelajaran",
    akarMasalahLevel2: "D.1.1 Manajemen Kelas",
    kegiatanBenahi: "Peningkatan kompetensi kepala satuan pendidikan dan pendidik dalam mengelola perilaku dan keterlibatan murid.",
    inspirasiBenahi: [
      "Kepala satuan pendidikan mengembangkan kesepakatan dan budaya pengelolaan kelas.",
      "Menggerakkan pendidik untuk berefleksi dan berbagi praktik tentang cara menjaga keterlibatan murid.",
      "Pendidik menetapkan aturan dan rutinitas yang dipahami murid serta memberikan penguatan perilaku positif."
    ],
    tautanReferensi: "https://guru.kemendikdasmen.go.id/video-inspirasi/playlists/video?id=79&video=97GjiYeUxTY",
    kegiatanArkasOptions: [
      "Peningkatan kompetensi Guru untuk memahami kurikulum dan cara mengajarkannya",
      "Peningkatan kompetensi Guru untuk pengembangan diri melalui kebiasaan refleksi",
      "Peningkatan Kompetensi Guru untuk pengelolaan lingkungan pembelajaran yang aman dan nyaman",
      "Peningkatan Kompetensi Guru untuk memahami tentang disiplin positif (dan menghindari hukuman fisik)",
      "Pelatihan pembelajaran mendalam",
      "Penguatan pendidikan karakter dan penumbuhan budi pekerti"
    ]
  }
];

export const INITIAL_RKAS_ITEMS: RkasItem[] = [
  {
    id: "rkas-1",
    no: 1,
    kegiatanBenahi: "Penyediaan muatan wajib bahasa daerah yang terintegrasi dalam pembelajaran",
    penjelasanImplementasi: "Diskusi kelompok guru dan penyusunan modul pengayaan muatan lokal bahasa daerah Papua (Sentani)",
    kegiatanArkas: "Penyusunan Kurikulum",
    uraianKegiatanArkas: "Honorarium Narasumber Ahli Bahasa Daerah & ATK Penyusunan Dokumen",
    bulanDianggarkan: "Juni",
    jumlah: 2,
    satuan: "Orang/hari",
    hargaSatuan: 750000,
    total: 1500000,
    kategori: "Kualitas Pembelajaran"
  },
  {
    id: "rkas-2",
    no: 2,
    kegiatanBenahi: "Pemberian dukungan kepada pendidik untuk melakukan refleksi pembelajaran",
    penjelasanImplementasi: "Pelatihan mandiri PMM dan Lokakarya refleksi praktik mengajar guru SMPN 7 Sentani",
    kegiatanArkas: "Peningkatan kompetensi pendidik untuk memahami kurikulum dan cara mengajarkannya",
    uraianKegiatanArkas: "Konsumsi Rapat / Lokakarya Guru & Pengadaan Modul Pelatihan",
    bulanDianggarkan: "Maret",
    jumlah: 35,
    satuan: "Paket",
    hargaSatuan: 100000,
    total: 3500000,
    kategori: "Kualitas Pembelajaran"
  },
  {
    id: "rkas-3",
    no: 3,
    kegiatanBenahi: "Aktivitas peningkatan kapasitas satuan pendidikan dalam menjamin keamanan murid",
    penjelasanImplementasi: "Sosialisasi pencegahan perundungan dan kekerasan seksual (Program Roots & Ramah Anak)",
    kegiatanArkas: "Pengembangan program pencegahan dan penanganan kekerasan di satuan pendidikan (Program Roots)",
    uraianKegiatanArkas: "Spanduk Sosialisasi, Poster Anti-Perundungan, & Honor Fasilitator",
    bulanDianggarkan: "Juli",
    jumlah: 1,
    satuan: "Kegiatan",
    hargaSatuan: 4000000,
    total: 4000000,
    kategori: "Iklim Keamanan"
  },
  {
    id: "rkas-4",
    no: 4,
    kegiatanBenahi: "Penguatan tata kelola siaga bencana dan simulasi evakuasi mandiri (SPAB)",
    penjelasanImplementasi: "Penyusunan SOP Kedaruratan & Pelatihan Simulasi Evakuasi Bencana Gempa/Banjir",
    kegiatanArkas: "Pengembangan sekolah sehat, sekolah aman, sekolah ramah anak",
    uraianKegiatanArkas: "Kotak P3K Darurat, Alat Simulasi, & Buku Saku Siaga Bencana",
    bulanDianggarkan: "Agustus",
    jumlah: 5,
    satuan: "Set",
    hargaSatuan: 1200000,
    total: 6000000,
    kategori: "Iklim Keamanan"
  },
  {
    id: "rkas-5",
    no: 5,
    kegiatanBenahi: "Kemampuan memahami aljabar & numerasi berbasis masalah kontekstual",
    penjelasanImplementasi: "Pelatihan pembuatan media peraga aljabar dan perangkat asesmen numerasi",
    kegiatanArkas: "Peningkatan kompetensi Guru untuk memperkuat numerasi",
    uraianKegiatanArkas: "Kit Alat Peraga Matematika (Aljabar & Bilangan) untuk Siswa",
    bulanDianggarkan: "April",
    jumlah: 4,
    satuan: "Set",
    hargaSatuan: 1500000,
    total: 6000000,
    kategori: "Numerasi"
  },
  {
    id: "rkas-6",
    no: 6,
    kegiatanBenahi: "Pengembangan kemampuan membaca teks informasi & literasi",
    penjelasanImplementasi: "Pengadaan buku bacaan nonteks dan pengayaan perpustakaan sekolah",
    kegiatanArkas: "Pengadaan buku pengayaan dan referensi / Penyediaan buku nonteks",
    uraianKegiatanArkas: "Buku Cerita Rakyat Papua, Ensiklopedia Remaja, & Novel Literasi",
    bulanDianggarkan: "Mei",
    jumlah: 45,
    satuan: "Eksemplar",
    hargaSatuan: 85000,
    total: 3825000,
    kategori: "Literasi"
  },
  {
    id: "rkas-7",
    no: 7,
    kegiatanBenahi: "Aktivitas peningkatan kapasitas toleransi, kesetaraan dan keragaman agama",
    penjelasanImplementasi: "Festival Budaya Nusantara & Penguatan Moderasi Beragama di Sekolah",
    kegiatanArkas: "Peningkatan Kompetensi pendidik untuk memahami toleransi/kesetaraan/moderasi beragama dan budaya",
    uraianKegiatanArkas: "Konsumsi dan Atribut Kegiatan Kebinekaan Siswa",
    bulanDianggarkan: "Oktober",
    jumlah: 1,
    satuan: "Kegiatan",
    hargaSatuan: 5000000,
    total: 5000000,
    kategori: "Iklim Kebinekaan"
  },
  {
    id: "rkas-8",
    no: 8,
    kegiatanBenahi: "Kebiasaan peduli, berbagi, dan bekerja sama melalui kolaborasi murid",
    penjelasanImplementasi: "Kegiatan Ekstrakurikuler Kepramukaan dan Bakti Sosial Profil Pelajar Pancasila",
    kegiatanArkas: "Pelaksanaan Ekstrakurikuler Kepramukaan",
    uraianKegiatanArkas: "Perlengkapan Perkemahan Sabtu-Minggu (Persami) & ATK Kegiatan",
    bulanDianggarkan: "November",
    jumlah: 1,
    satuan: "Paket",
    hargaSatuan: 4500000,
    total: 4500000,
    kategori: "Karakter"
  }
];
