module.exports = function handler(req, res) {
  const data = req.method === 'GET' ? req.query : req.body;
  const { nama, tugas, uts, uas } = data || {};

  if (tugas === undefined || uts === undefined || uas === undefined) {
    return res.status(400).json({ message: 'Data nilai (tugas, uts, uas) harus diisi lengkap' });
  }

  const nilaiAkhir = (Number(tugas) * 0.3) + (Number(uts) * 0.3) + (Number(uas) * 0.4);

  let predikat = '';
  if (nilaiAkhir >= 85) predikat = 'A';
  else if (nilaiAkhir >= 75) predikat = 'B';
  else if (nilaiAkhir >= 60) predikat = 'C';
  else if (nilaiAkhir >= 50) predikat = 'D';
  else predikat = 'E';

  return res.status(200).json({
    nama: nama || 'Mahasiswa',
    tugas: Number(tugas),
    uts: Number(uts),
    uas: Number(uas),
    nilaiAkhir: nilaiAkhir.toFixed(2),
    predikat: predikat
  });
};
