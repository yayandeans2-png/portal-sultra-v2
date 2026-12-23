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
      'Ruang Rapat',
      'Ruang Tamu',
    ],
  },
  {
    id: 'sma-rkb',
    namaGedung: '2. Gedung Ruang Teori / Kelas (RKB - Reguler)',
    ruang: ['Ruang Teori / Kelas'],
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
      'Toilet / Kamar Mandi Guru Laki-laki',
      'Toilet / Kamar Mandi Guru Perempuan',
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
      'Ruang Rapat',
      'Ruang Tamu',
    ],
  },
  {
    id: 'smk-kelas',
    namaGedung: '2. Gedung Ruang Teori / Kelas',
    ruang: ['Ruang Teori / Kelas'],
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
    id: 'smk-rps-manufaktur',
    namaGedung: '5A. RPS Teknologi Manufaktur & Rekayasa',
    ruang: [
      'RPS Otomotif',
      'RPS Pemesinan',
      'RPS Pengelasan',
      'RPS Elektronika',
      'RPS Ketenagalistrikan',
    ],
  },
  {
    id: 'smk-rps-energi',
    namaGedung: '5B. RPS Energi & Pertambangan',
    ruang: ['RPS Energi Terbarukan', 'RPS Geologi Pertambangan'],
  },
  {
    id: 'smk-rps-konstruksi',
    namaGedung: '5C. RPS Teknologi Konstruksi & Properti',
    ruang: ['RPS Desain Pemodelan & Informasi Bangunan (DPIB)', 'RPS Konstruksi & Perumahan'],
  },
  {
    id: 'smk-rps-ti',
    namaGedung: '5D. RPS Teknologi Informasi',
    ruang: [
      'RPS Teknik Komputer & Jaringan (TKJ)',
      'RPS Rekayasa Perangkat Lunak (RPL)',
      'RPS Desain Komunikasi Visual (DKV)',
    ],
  },
  {
    id: 'smk-rps-kesehatan',
    namaGedung: '5E. RPS Kesehatan & Pekerjaan Sosial',
    ruang: ['RPS Keperawatan', 'RPS Farmasi', 'RPS Teknologi Laboratorium Medik'],
  },
  {
    id: 'smk-rps-agribisnis',
    namaGedung: '5F. RPS Agribisnis & Agriteknologi',
    ruang: [
      'RPS Agribisnis Tanaman',
      'RPS Agribisnis Ternak',
      'RPS Agribisnis Perikanan',
      'RPS Pengolahan Hasil Pertanian',
    ],
  },
  {
    id: 'smk-rps-kemaritiman',
    namaGedung: '5G. RPS Kemaritiman',
    ruang: ['RPS Nautika Kapal', 'RPS Teknika Kapal'],
  },
  {
    id: 'smk-rps-bisnis',
    namaGedung: '5H. RPS Bisnis & Manajemen',
    ruang: ['RPS Akuntansi', 'RPS Manajemen Perkantoran', 'RPS Pemasaran / Bisnis Digital'],
  },
  {
    id: 'smk-rps-pariwisata',
    namaGedung: '5I. RPS Pariwisata',
    ruang: [
      'RPS Perhotelan / Edotel',
      'RPS Kuliner',
      'RPS Usaha Layanan Pariwisata',
      'RPS Tata Kecantikan',
    ],
  },
  {
    id: 'smk-rps-seni',
    namaGedung: '5J. RPS Seni & Ekonomi Kreatif',
    ruang: ['RPS Busana', 'RPS Seni Rupa / Kriya', 'RPS Broadcasting & Perfilman'],
  },
  {
    id: 'smk-rps-subruang',
    namaGedung: '5K. Sub-Ruang Penunjang RPS',
    catatan: 'Sub-ruang pendukung yang berada di dalam area Ruang Praktik Siswa (RPS).',
    ruang: [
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
      'Toilet / Kamar Mandi Guru Laki-laki',
      'Toilet / Kamar Mandi Guru Perempuan',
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
      'Bila perlu dirinci per ketunaan (A/Tunanetra, B/Tunarungu, C/Tunagrahita, D/Tunadaksa, Autis), tambahkan lewat kolom nama ruang lainnya di bawah.',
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
      'Toilet / Kamar Mandi Guru Laki-laki',
      'Toilet / Kamar Mandi Guru Perempuan',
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

export function getGedungGroupNameByRoom(jenjang: Jenjang, roomName: string): string | null {
  const key = (roomName || '').trim().toLowerCase();
  if (!key) return null;
  for (const group of getGedungCatalogByJenjang(jenjang)) {
    if (group.ruang.some((r) => r.trim().toLowerCase() === key)) {
      return group.namaGedung.replace(/^\d+[A-Z]?\.\s*/, '');
    }
  }
  return null;
}
