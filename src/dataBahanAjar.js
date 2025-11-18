export const dataBahanAjar = {
  upbjjList: ["Jakarta", "Surabaya", "Makassar", "Padang", "Denpasar"],
  kategoriList: ["MK Wajib", "MK Pilihan", "Praktikum", "Problem-Based"],
  pengirimanList: [
    { kode: "REG", nama: "Reguler (3-5 hari)" },
    { kode: "EXP", nama: "Ekspres (1-2 hari)" }
  ],
  paket: [
    { kode: "PAKET-UT-001", nama: "PAKET IPS Dasar", isi: ["EKMA4116","EKMA4115"], harga: 120000 },
    { kode: "PAKET-UT-002", nama: "PAKET IPA Dasar", isi: ["BIOL4201","FISIP4001"], harga: 140000 },
    { kode: "PAKET-UT-003", nama: "PAKET Ekonomi Lanjutan", isi: ["EKMA4210","EKMA4211"], harga: 150000 },
    { kode: "PAKET-UT-005", nama: "PAKET Sains Dasar", isi: ["BIOL4202","FISIP4002"], harga: 95000 },
    { kode: "PAKET-UT-006", nama: "PAKET Manajemen", isi: ["EKMA4212","EKMA4213"], harga: 115000 }
  ],
  stok: [
    {
      kode: "EKMA4116",
      judul: "Pengantar Manajemen",
      kategori: "MK Wajib",
      upbjj: "Jakarta",
      lokasiRak: "R1-A3",
      harga: 65000,
      qty: 28,
      safety: 20,
      catatanHTML: "<em>Edisi 2024, cetak ulang</em>"
    },
    {
      kode: "EKMA4115",
      judul: "Pengantar Akuntansi",
      kategori: "MK Wajib",
      upbjj: "Jakarta",
      lokasiRak: "R1-A4",
      harga: 60000,
      qty: 7,
      safety: 15,
      catatanHTML: "<strong>Cover baru</strong>"
    },
    {
      kode: "BIOL4201",
      judul: "Biologi Umum (Praktikum)",
      kategori: "Praktikum",
      upbjj: "Surabaya",
      lokasiRak: "R3-B2",
      harga: 80000,
      qty: 12,
      safety: 10,
      catatanHTML: "Butuh <u>pendingin</u> untuk kit basah"
    },
    {
      kode: "FISIP4001",
      judul: "Dasar-Dasar Sosiologi",
      kategori: "MK Pilihan",
      upbjj: "Makassar",
      lokasiRak: "R2-C1",
      harga: 55000,
      qty: 2,
      safety: 8,
      catatanHTML: "Stok <i>menipis</i>, prioritaskan reorder"
    },
    {
      kode: "EKMA4210",
      judul: "Manajemen Keuangan",
      kategori: "MK Wajib",
      upbjj: "Jakarta",
      lokasiRak: "R1-B1",
      harga: 75000,
      qty: 15,
      safety: 10,
      catatanHTML: "Edisi terbaru 2025"
    },
    {
      kode: "EKMA4211",
      judul: "Pemasaran Strategik",
      kategori: "MK Wajib",
      upbjj: "Jakarta",
      lokasiRak: "R1-B2",
      harga: 75000,
      qty: 18,
      safety: 12,
      catatanHTML: "Studi kasus updated"
    },
    {
      kode: "BIOL4202",
      judul: "Kimia Dasar",
      kategori: "Praktikum",
      upbjj: "Surabaya",
      lokasiRak: "R3-B3",
      harga: 85000,
      qty: 9,
      safety: 8,
      catatanHTML: "Perlengkapan praktikum lengkap"
    },
    {
      kode: "FISIP4002",
      judul: "Antropologi Budaya",
      kategori: "MK Pilihan",
      upbjj: "Makassar",
      lokasiRak: "R2-C2",
      harga: 50000,
      qty: 6,
      safety: 5,
      catatanHTML: "Bahan ajar lokal"
    },
    {
      kode: "EKMA4212",
      judul: "Manajemen Sumber Daya Manusia",
      kategori: "MK Wajib",
      upbjj: "Jakarta",
      lokasiRak: "R1-B3",
      harga: 70000,
      qty: 22,
      safety: 15,
      catatanHTML: "Contoh kasus industri"
    },
    {
      kode: "EKMA4213",
      judul: "Perilaku Organisasi",
      kategori: "MK Wajib",
      upbjj: "Jakarta",
      lokasiRak: "R1-B4",
      harga: 65000,
      qty: 14,
      safety: 10,
      catatanHTML: "Teori terkini"
    }
  ],
  tracking: {
    "DO2025-0001": {
      "nim": "123456789",
      "nama": "Rina Wulandari",
      "status": "Dalam Perjalanan",
      "ekspedisi": "JNE Regular",
      "tanggalKirim": "2025-08-25",
      "paket": "PAKET-UT-001",
      "total": 120000,
      "perjalanan": [
        { "waktu": "2025-08-25 10:12:20", "keterangan": "Penerimaan di Loket: TANGSEL" },
        { "waktu": "2025-08-25 14:07:56", "keterangan": "Tiba di Hub: JAKSEL" },
        { "waktu": "2025-08-26 08:44:01", "keterangan": "Diteruskan ke Kantor Tujuan" }
      ]
    },
    "DO2025-0002": {
      "nim": "234567890",
      "nama": "Budi Santoso",
      "status": "Terkirim",
      "ekspedisi": "JNE Express",
      "tanggalKirim": "2025-08-20",
      "paket": "PAKET-UT-005",
      "total": 95000,
      "perjalanan": [
        { "waktu": "2025-08-20 09:30:00", "keterangan": "Penerimaan di Loket: BANDUNG" },
        { "waktu": "2025-08-21 11:15:22", "keterangan": "Tiba di Hub: JAKBAR" },
        { "waktu": "2025-08-22 13:45:18", "keterangan": "Proses Antarkan ke Alamat" },
        { "waktu": "2025-08-22 15:20:31", "keterangan": "Paket Telah Diterima oleh Penerima" }
      ]
    },
    "DO2025-0003": {
      "nim": "345678901",
      "nama": "Sari Dewi",
      "status": "Gagal Kirim",
      "ekspedisi": "JNE Regular",
      "tanggalKirim": "2025-08-22",
      "paket": "PAKET-UT-002",
      "total": 140000,
      "perjalanan": [
        { "waktu": "2025-08-22 08:45:10", "keterangan": "Penerimaan di Loket: SURABAYA" },
        { "waktu": "2025-08-23 10:20:33", "keterangan": "Tiba di Hub: JAKTIM" },
        { "waktu": "2025-08-24 09:15:47", "keterangan": "Gagal Kirim - Penerima Tidak Ditemukan" }
      ]
    },
    "DO2025-0004": {
      "nim": "456789012",
      "nama": "Ahmad Fauzi",
      "status": "Diproses",
      "ekspedisi": "JNE Express",
      "tanggalKirim": "2025-08-27",
      "paket": "PAKET-UT-003",
      "total": 150000,
      "perjalanan": [
        { "waktu": "2025-08-27 07:55:14", "keterangan": "Penerimaan di Loket: BEKASI" },
        { "waktu": "2025-08-27 12:30:09", "keterangan": "Paket dalam Proses Sorting" }
      ]
    },
    "DO2025-0005": {
      "nim": "567890123",
      "nama": "Maya Sari",
      "status": "Terkirim",
      "ekspedisi": "JNE Regular",
      "tanggalKirim": "2025-08-18",
      "paket": "PAKET-UT-006",
      "total": 115000,
      "perjalanan": [
        { "waktu": "2025-08-18 11:20:45", "keterangan": "Penerimaan di Loket: BOGOR" },
        { "waktu": "2025-08-19 09:15:22", "keterangan": "Tiba di Hub: JAKPUS" },
        { "waktu": "2025-08-19 14:30:18", "keterangan": "Proses Antarkan ke Alamat" },
        { "waktu": "2025-08-19 16:45:33", "keterangan": "Paket Telah Diterima oleh Penerima" }
      ]
    }
  }
};