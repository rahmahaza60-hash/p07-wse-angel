const pengaduan = require('../data/pengaduan.data');

const KATEGORI = ['akademik', 'fasilitas', 'administrasi', 'lainnya'];
const STATUS = ['diterima', 'diproses', 'selesai'];

const httpError = (status, message, details) => {
  const err = new Error(message);
  err.status = status;
  if (details) err.details = details;
  return err;
};

// Validasi input wajib untuk POST dan PUT
const validateBody = (body = {}) => {
  const errors = [];
  ['nama_pelapor', 'judul', 'deskripsi'].forEach((field) => {
    if (typeof body[field] !== 'string' || body[field].trim() === '') {
      errors.push(`${field} wajib diisi (string tidak kosong)`);
    }
  });
  if (!KATEGORI.includes(body.kategori)) {
    errors.push(`kategori wajib diisi, salah satu dari: ${KATEGORI.join(', ')}`);
  }
  if (body.status !== undefined && !STATUS.includes(body.status)) {
    errors.push(`status harus salah satu dari: ${STATUS.join(', ')}`);
  }
  return errors;
};

const parseId = (raw) => {
  const id = Number(raw);
  if (!Number.isInteger(id) || id < 1) throw httpError(400, 'ID harus berupa bilangan bulat positif');
  return id;
};

const getAll = (req, res) => {
  res.status(200).json({ status: 'success', total: pengaduan.length, data: pengaduan });
};

const getById = (req, res) => {
  const id = parseId(req.params.id);
  const item = pengaduan.find((p) => p.id === id);
  if (!item) throw httpError(404, `Pengaduan dengan ID ${id} tidak ditemukan`);
  res.status(200).json({ status: 'success', data: item });
};

const create = (req, res) => {
  const errors = validateBody(req.body);
  if (errors.length) throw httpError(400, 'Validasi gagal', errors);
  const { nama_pelapor, judul, deskripsi, kategori, status } = req.body;
  const nextId = pengaduan.length ? Math.max(...pengaduan.map((p) => p.id)) + 1 : 1;
  const item = {
    id: nextId,
    nama_pelapor: nama_pelapor.trim(),
    judul: judul.trim(),
    deskripsi: deskripsi.trim(),
    kategori,
    status: status || 'diterima',
  };
  pengaduan.push(item);
  res.status(201).json({ status: 'success', data: item });
};

const update = (req, res) => {
  const id = parseId(req.params.id);
  const index = pengaduan.findIndex((p) => p.id === id);
  if (index === -1) throw httpError(404, `Pengaduan dengan ID ${id} tidak ditemukan`);
  const errors = validateBody(req.body);
  if (errors.length) throw httpError(400, 'Validasi gagal', errors);
  const { nama_pelapor, judul, deskripsi, kategori, status } = req.body;
  pengaduan[index] = {
    id,
    nama_pelapor: nama_pelapor.trim(),
    judul: judul.trim(),
    deskripsi: deskripsi.trim(),
    kategori,
    status: status || pengaduan[index].status,
  };
  res.status(200).json({ status: 'success', data: pengaduan[index] });
};

const remove = (req, res) => {
  const id = parseId(req.params.id);
  const index = pengaduan.findIndex((p) => p.id === id);
  if (index === -1) throw httpError(404, `Pengaduan dengan ID ${id} tidak ditemukan`);
  pengaduan.splice(index, 1);
  res.status(204).send();
};

module.exports = { getAll, getById, create, update, remove };
