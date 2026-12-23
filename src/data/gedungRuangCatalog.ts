import { Jenjang } from '../types/portal';

export interface GedungCatalogGroup {
  id: string;
  namaGedung: string;
  catatan?: string;
  ruang: string[];
}

const SMA_GEDUNG_CATALOG: GedungCatalogGroup[] = [
  {
    id: 'sma-kantor',
    namaGedung: '1. Gedung Kantor / Administrasi',
    ruang: [
      'Ruang Kepala Sekolah',
      'Ruang Wakil Kepala Sekolah',
      'Ruang Tata Usaha (TU)',
      'Ruang Guru',
      'Ruang Rapat / Tamu',
    ],
  },
  {
    id: 'sma-rkb',
    namaGedung: '2. Gedung Ruang Kelas (RKB - Ruang Kelas Baru / Reguler)',
    ruang: ['Ruang Kelas X', 'Ruang Kelas XI', 'Ruang Kelas XII'],
  },
  {
    id: 'sma-perpus',
    namaGedung: '3. Gedung Perpustakaan',
    ruang: ['Ruang Baca & Koleksi Buku', 'Ruang Pengolahan / Pustakawan'],
  },
  {
    id: 'sma-lab-ipa',
    namaGedung: '4. Gedung Laboratorium IPA',
    ruang: [
      'Laboratorium Fisika',
      'Laboratorium Kimia',
      'Laboratorium Biologi',
      'Ruang Persiapan & Penyimpanan Alat/Bahan',
    ],
  },
  {
    id: 'sma-lab-non-ipa',
    namaGedung: '5. Gedung Laboratorium Non-IPA',
    ruang: ['Laboratorium Komputer / TIK', 'Laboratorium Bahasa', 'Laboratorium IPS'],
  },
  {
    id: 'sma-layanan',
    namaGedung: '6. Gedung Layanan & Penunjang Siswa',
    ruang: [
      'Ruang Bimbingan dan Konseling (BK)',
      'Ruang Usaha Kesehatan Sekolah (UKS)',
      'Ruang OSIS & Ekstrakurikuler',
      'Ruang Koperasi / Kantin Sekolah',
    ],
  },
  {
    id: 'sma-ibadah',
    namaGedung: '7. Gedung Ibadah',
    ruang: ['Masjid / Musala / Ruang Ibadah Lainnya'],
  },
  {
    id: 'sma-serbaguna',
    namaGedung: '8. Gedung Serbaguna / Kesenian',
    ruang: ['Aula Pertemuan', 'Ruang Praktik Seni Budaya / Musik / Tari'],
  },
  {
    id: 'sma-sanitasi',
    namaGedung: '9. Bangunan Sanitasi & Penunjang Umum',
    ruang: [
      'Toilet / Kamar Mandi Guru',
      'Toilet / Kamar Mandi Siswa Laki-laki',
      'Toilet / Kamar Mandi Siswa Perempuan',
      'Gudang Umum',
      'Rumah Dinas Penjaga Sekolah',
      'Pos Keamanan / Satpam',
    ],
  },
];

const SMK_GEDUNG_CATALOG: GedungCatalogGroup[] = [
  {
    id: 'smk-kantor',
    namaGedung: '1. Gedung Kantor / Administrasi',
    ruang: [
      'Ruang Kepala Sekolah',
      'Ruang Wakil Kepala Sekolah',
      'Ruang Tata Usaha (TU)',
      'Ruang Guru',
      'Ruang Rapat / Tamu',
    ],
  },
  {
    id: 'smk-kelas',
    namaGedung: '2. Gedung Ruang Kelas Teori',
    ruang: ['Ruang Kelas X', 'Ruang Kelas XI', 'Ruang Kelas XII / XIII (Program 4 Tahun)'],
  },
  {
    id: 'smk-perpus',
    namaGedung: '3. Gedung Perpustakaan',
    ruang: ['Ruang Baca & Koleksi Buku', 'Ruang Pengolahan / Pustakawan'],
  },
  {
    id: 'smk-lab',
    namaGedung: '4. Gedung Laboratorium Umum / Dasar',
    ruang: [
      'Laboratorium IPA / Sains Terapan',
      'Laboratorium Bahasa',
      'Laboratorium Komputer (Dasar / Umum)',
    ],
  },
  {
    id: 'smk-rps',
    namaGedung: '5. Gedung RPS (Ruang Praktik Siswa) — Sesuai Konsentrasi Keahlian',
    catatan:
      'Termasuk sub-ruang di dalam setiap RPS: Area Kerja Praktik Utama, Ruang Instruktur/Guru, Ruang Penyimpanan Alat/Bahan (Toolman), dan Ruang Ganti/Toilet Praktik.',
    ruang: [
      'RPS Teknologi Manufaktur & Rekayasa (Otomotif, Pemesinan, Pengelasan, Elektronika, Ketenagalistrikan)',
      'RPS Energi & Pertambangan (Energi Terbarukan, Geologi Pertambangan)',
      'RPS Teknologi Konstruksi & Properti (DPIB, Konstruksi & Perumahan)',
      'RPS Teknologi Informasi (TKJ, RPL, DKV)',
      'RPS Kesehatan & Pekerjaan Sosial (Keperawatan, Farmasi, Teknologi Lab Medik)',
      'RPS Agribisnis & Agriteknologi (Tanaman, Ternak, Perikanan, Pengolahan Hasil Pertanian)',
      'RPS Kemaritiman (Nautika Kapal, Teknika Kapal)',
      'RPS Bisnis & Manajemen (Akuntansi, Manajemen Perkantoran, Pemasaran / Bisnis Digital)',
      'RPS Pariwisata (Perhotelan / Edotel, Kuliner, Usaha Layanan Pariwisata, Tata Kecantikan)',
      'RPS Seni & Ekonomi Kreatif (Busana, Seni Rupa / Kriya, Broadcasting & Perfilman)',
      'Sub-Ruang RPS: Area Kerja Praktik Utama',
      'Sub-Ruang RPS: Ruang Instruktur / Guru',
      'Sub-Ruang RPS: Ruang Penyimpanan Alat/Bahan (Toolman)',
      'Sub-Ruang RPS: Ruang Ganti / Toilet Praktik',
    ],
  },
  {
    id: 'smk-layanan',
    namaGedung: '6. Gedung Layanan & Penunjang Siswa',
    ruang: [
      'Ruang Bursa Kerja Khusus (BKK) / Hubungan Industri',
      'Ruang Bimbingan dan Konseling (BK)',
      'Ruang Usaha Kesehatan Sekolah (UKS)',
      'Ruang OSIS & Ekstrakurikuler',
      'Ruang Koperasi / Kantin Sekolah',
    ],
  },
  {
    id: 'smk-ibadah',
    namaGedung: '7. Gedung Ibadah',
    ruang: ['Masjid / Musala / Ruang Ibadah Lainnya'],
  },
  {
    id: 'smk-serbaguna',
    namaGedung: '8. Gedung Serbaguna',
    ruang: ['Aula / Gedung Pertemuan'],
  },
  {
    id: 'smk-sanitasi',
    namaGedung: '9. Bangunan Sanitasi & Penunjang Umum',
    ruang: [
      'Toilet / Kamar Mandi Guru',
      'Toilet / Kamar Mandi Siswa Laki-laki',
      'Toilet / Kamar Mandi Siswa Perempuan',
      'Gudang Umum',
      'Rumah Dinas Penjaga Sekolah',
      'Pos Keamanan / Satpam',
    ],
  },
];

const SLB_GEDUNG_CATALOG: GedungCatalogGroup[] = [
  {
    id: 'slb-kantor',
    namaGedung: '1. Gedung Kantor / Administrasi',
    ruang: [
      'Ruang Kepala Sekolah',
      'Ruang Tata Usaha (TU)',
      'Ruang Guru',
      'Ruang Rapat / Konsultasi Orang Tua',
    ],
  },
  {
    id: 'slb-kelas',
    namaGedung: '2. Gedung Ruang Kelas (Per Jenjang & Kekhususan)',
    catatan:
      'Nama ruang dapat dirinci kembali setelah ditambahkan berdasarkan ketunaan (A/Tunanetra, B/Tunarungu, C/Tunagrahita, D/Tunadaksa, Autis).',
    ruang: ['Ruang Kelas TKLB', 'Ruang Kelas SDLB', 'Ruang Kelas SMPLB', 'Ruang Kelas SMALB'],
  },
  {
    id: 'slb-terapi',
    namaGedung: '3. Gedung Program Kebutuhan Khusus (Terapi & Bina Diri)',
    ruang: [
      'Ruang Orientasi dan Mobilitas (Khusus Tunanetra)',
      'Ruang Bina Bicara & Persepsi Bunyi dan Irama (Khusus Tunarungu)',
      'Ruang Bina Diri (Khusus Tunagrahita)',
      'Ruang Bina Gerak / Fisioterapi (Khusus Tunadaksa)',
      'Ruang Bina Pribadi dan Sosial / Terapi Perilaku (Khusus Autis)',
    ],
  },
  {
    id: 'slb-vokasional',
    namaGedung: '4. Gedung Keterampilan / Vokasional SLB',
    ruang: [
      'Ruang Keterampilan Tata Boga',
      'Ruang Keterampilan Tata Busana / Menjahit',
      'Ruang Keterampilan Kriya (Kayu, Keramik, Anyaman, Batik)',
      'Ruang Keterampilan Komputer / Desain Grafis',
      'Ruang Keterampilan Tata Graha / Perhotelan / Kecantikan',
    ],
  },
  {
    id: 'slb-perpus',
    namaGedung: '5. Gedung Perpustakaan',
    ruang: ['Ruang Baca (Dilengkapi Buku Braille & Audio Book)', 'Ruang Pustakawan'],
  },
  {
    id: 'slb-layanan',
    namaGedung: '6. Gedung Layanan & Penunjang Siswa',
    ruang: [
      'Ruang UKS / Pemeriksaan Kesehatan',
      'Ruang Bimbingan dan Konseling (BK)',
      'Ruang OSIS',
      'Ruang Koperasi / Kantin Siswa',
    ],
  },
  {
    id: 'slb-asrama',
    namaGedung: '7. Gedung Asrama Siswa (Jika Ada)',
    ruang: [
      'Kamar Tidur Asrama Putra',
      'Kamar Tidur Asrama Putri',
      'Ruang Makan & Dapur Asrama',
      'Ruang Pengasuh / Pembina Asrama',
    ],
  },
  {
    id: 'slb-ibadah',
    namaGedung: '8. Gedung Ibadah',
    ruang: ['Masjid / Musala / Ruang Ibadah Lainnya'],
  },
  {
    id: 'slb-serbaguna',
    namaGedung: '9. Gedung Serbaguna',
    ruang: ['Aula Pertemuan / Ruang Olahraga Tertutup'],
  },
  {
    id: 'slb-sanitasi',
    namaGedung: '10. Bangunan Sanitasi & Penunjang Umum (Aksesibel Disabilitas)',
    ruang: [
      'Toilet / Kamar Mandi Guru',
      'Toilet / Kamar Mandi Siswa Laki-laki (Ramah Kursi Roda)',
      'Toilet / Kamar Mandi Siswa Perempuan (Ramah Kursi Roda)',
      'Gudang Peralatan Terapi & Keterampilan',
      'Rumah Dinas Penjaga Sekolah',
      'Pos Keamanan / Satpam',
    ],
  },
];

export function getGedungCatalogByJenjang(jenjang: Jenjang): GedungCatalogGroup[] {
  if (jenjang === 'SMK') return SMK_GEDUNG_CATALOG;
  if (jenjang === 'SLB') return SLB_GEDUNG_CATALOG;
  return SMA_GEDUNG_CATALOG;
}

export function getAllGedungRuangNamesByJenjang(jenjang: Jenjang): string[] {
  return getGedungCatalogByJenjang(jenjang).flatMap((g) => g.ruang);
}
