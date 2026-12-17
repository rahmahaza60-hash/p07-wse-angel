// Data in-memory (resource dari project UTS: pengaduan mahasiswa / SIMADU)
const pengaduan = [
  { id: 1, nama_pelapor: 'Rina Safitri', judul: 'AC ruang kuliah rusak', deskripsi: 'AC di ruang B.2.1 tidak dingin sejak dua minggu lalu.', kategori: 'fasilitas', status: 'diterima' },
  { id: 2, nama_pelapor: 'Budi Hartono', judul: 'Jadwal kuliah bentrok', deskripsi: 'Dua mata kuliah wajib terjadwal di jam yang sama pada hari Selasa.', kategori: 'akademik', status: 'diproses' },
  { id: 3, nama_pelapor: 'Salsabila Nur', judul: 'Wi-Fi kampus lambat', deskripsi: 'Koneksi Wi-Fi di perpustakaan sering terputus.', kategori: 'fasilitas', status: 'selesai' },
  { id: 4, nama_pelapor: 'Dimas Pratama', judul: 'Pembayaran UKT belum terverifikasi', deskripsi: 'Bukti bayar sudah diunggah tetapi status masih belum lunas.', kategori: 'administrasi', status: 'diproses' },
  { id: 5, nama_pelapor: 'Aulia Rahman', judul: 'Nilai belum muncul di portal', deskripsi: 'Nilai mata kuliah semester lalu belum tampil di portal akademik.', kategori: 'akademik', status: 'diterima' },
];

module.exports = pengaduan;
