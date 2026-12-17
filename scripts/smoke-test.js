// Uji cepat 9 endpoint sesuai tabel modul. Jalankan server dulu (npm start), lalu: npm run smoke
const BASE = process.env.BASE_URL || `http://localhost:${process.env.PORT || 3000}`;
const headers = { 'Content-Type': 'application/json' };

const call = async (no, method, path, expected, body) => {
  const res = await fetch(BASE + path, { method, headers, body: body ? JSON.stringify(body) : undefined });
  const text = await res.text();
  const ok = expected.includes(res.status) ? 'OK  ' : 'FAIL';
  console.log(`${ok} #${no} ${method.padEnd(6)} ${path.padEnd(22)} -> ${res.status} (diharapkan ${expected.join('/')})`);
  return text ? JSON.parse(text) : null;
};

(async () => {
  const baru = { nama_pelapor: 'Angelia Rahmah', judul: 'Uji praktikum 7', deskripsi: 'Data uji dari smoke test.', kategori: 'akademik' };
  await call(1, 'GET', '/api/pengaduan', [200]);
  await call(2, 'GET', '/api/pengaduan/1', [200]);
  const created = await call(3, 'POST', '/api/pengaduan', [201], baru);
  const id = created.data.id;
  await call(4, 'PUT', `/api/pengaduan/${id}`, [200], { ...baru, status: 'diproses' });
  await call(5, 'DELETE', `/api/pengaduan/${id}`, [204]);
  await call(6, 'GET', '/api/info', [200]);
  await call(7, 'GET', '/api/health', [200]);
  await call(8, 'GET', '/api/endpoint-tidak-ada', [404]);
  await call(9, 'GET', '/api/debug/error', [500]);
  await call(10, 'GET', '/api/metrics', [200]);
  await call(11, 'POST', '/api/pengaduan', [400], { judul: '' });
})().catch((e) => {
  console.error('Smoke test gagal. Pastikan server sudah berjalan:', e.message);
  process.exit(1);
});
