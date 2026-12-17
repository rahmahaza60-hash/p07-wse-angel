# P7-Hardening-240104040054

Praktikum 7 Web Service Engineering: **Meningkatkan Keamanan, Logging, dan Monitoring pada RESTful API Express.js**

| | |
|---|---|
| Nama | Angelia Rahmah |
| NIM | 240104040054 |
| Kelas | TI 24 B |
| Program Studi | Teknologi Informasi, FDIK, UIN Antasari Banjarmasin |
| Dosen Pengampu | Muhayat, M.IT |

## Fitur

- **Helmet**: security header HTTP
- **CORS**: hanya origin pada whitelist `.env` (`CORS_ORIGIN`) yang diizinkan
- **Rate Limiter**: default 100 request / 15 menit per IP (`RATE_LIMIT`, `RATE_WINDOW_MINUTES`)
- **Logging**: morgan format `combined`, disimpan ke `logs/access.log` dan console
- **Global Error Handler** + handler 404, semua response error berbentuk JSON konsisten
- **Monitoring**: `/api/health` dan `/api/metrics`
- **Konfigurasi** lewat `.env` (contoh di `.env.example`)

## Struktur Folder

```
src/
├── app.js
├── routes/pengaduan.routes.js
├── controllers/pengaduan.controller.js
├── middlewares/
│   ├── errorHandler.js
│   ├── logger.js
│   ├── limiter.js
│   └── metrics.js
├── utils/env.js
└── data/pengaduan.data.js
logs/access.log
scripts/smoke-test.js
.env / .env.example
```

## Cara Menjalankan

```bash
npm install
cp .env.example .env     # Windows: copy .env.example .env
npm start                # atau: npm run dev
```

Server berjalan di `http://localhost:3000`. Uji cepat semua endpoint (server harus sedang berjalan):

```bash
npm run smoke
```

## Environment Variable

| Variabel | Default | Fungsi |
|---|---|---|
| PORT | 3000 | Port server |
| NODE_ENV | development | Mode aplikasi (`production` menyembunyikan detail error) |
| RATE_LIMIT | 100 | Maks. request per window |
| RATE_WINDOW_MINUTES | 15 | Lebar window rate limit (menit) |
| CORS_ORIGIN | http://localhost:5173,http://localhost:3000 | Daftar origin yang diizinkan (pisahkan dengan koma) |
| LOG_DIR | logs | Folder file log |

## Daftar Endpoint

| Method | Endpoint | Deskripsi | Status |
|---|---|---|---|
| GET | /api/pengaduan | Semua data pengaduan | 200 |
| GET | /api/pengaduan/:id | Data berdasarkan ID | 200 / 404 |
| POST | /api/pengaduan | Tambah data baru | 201 / 400 |
| PUT | /api/pengaduan/:id | Ubah data | 200 / 400 / 404 |
| DELETE | /api/pengaduan/:id | Hapus data | 204 / 404 |
| GET | /api/info | Informasi service | 200 |
| GET | /api/health | Status API | 200 |
| GET | /api/metrics | Metrik sederhana (uptime, jumlah request, memori) | 200 |
| ANY | endpoint tidak dikenal | Handler 404 global | 404 |
| GET | /api/debug/error | Simulasi error (hanya non-production) | 500 |

Body POST/PUT:

```json
{
  "nama_pelapor": "Angelia Rahmah",
  "judul": "Uji praktikum 7",
  "deskripsi": "Contoh pengaduan.",
  "kategori": "akademik",
  "status": "diterima"
}
```

`kategori`: akademik | fasilitas | administrasi | lainnya. `status` (opsional): diterima | diproses | selesai.

## Format Response

```json
{ "status": "success", "data": {} }
{ "status": "fail",  "message": "Validasi gagal", "errors": ["..."] }   // 4xx
{ "status": "error", "message": "Internal Server Error" }                // 5xx
```

## Cara Menguji Keamanan

- **CORS**: kirim request dengan header `Origin: http://evil.example.com` -> 403 `Origin ... tidak diizinkan oleh CORS`.
- **Rate limit**: ubah `RATE_LIMIT=3` di `.env`, restart, kirim 4 request -> request ke-4 mendapat 429.
- **Helmet**: lihat tab Headers response di Postman (mis. `X-Content-Type-Options`, `Content-Security-Policy`).
- **Log**: buka `logs/access.log` setelah mengirim beberapa request.

## Bukti Pengujian

Screenshot Postman disimpan di `docs/screenshots/` (lihat laporan PDF).

## Catatan

Data disimpan in-memory sehingga kembali ke data awal setiap server restart. File `.env` tidak ikut di-commit (lihat `.gitignore`); gunakan `.env.example` sebagai acuan.
