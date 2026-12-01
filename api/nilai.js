module.exports = function handler(req, res) {
  // Mengizinkan metode POST
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Gunakan metode POST' });
  }

  // Mengambil data nilai dari body request (sesuaikan nama variabel dengan frontend Anda)
  const { tugas, uts, uas } = req.body;

  // Validasi input pastikan berupa angka
  if (tugas === undefined || uts === undefined || uas === undefined) {
    return res.status(400).json({ message: 'Data nilai (tugas, uts, uas) harus diisi lengkap' });
  }

  // Menghitung Nilai Akhir (Contoh bobot: Tugas 30%, UTS 30%, UAS 40%)
  const nilaiAkhir = (Number(tugas) * 0.3) + (Number(uts) * 0.3) + (Number(uas) * 0.4);

  // Menentukan Predikat Huruf
  let predikat = '';
  if (nilaiAkhir >= 85) {
    predikat = 'A';
  } else if (nilaiAkhir >= 75) {
    predikat = 'B';
  } else if (nilaiAkhir >= 60) {
    predikat = 'C';
  } else if (nilaiAkhir >= 50) {
    predikat = 'D';
  } else {
    predikat = 'E';
  }

 // Mengembalikan hasil dalam format JSON
  return res.status(200).json({
    nilaiAkhir: nilaiAkhir.toFixed(2),
    predikat: predikat
  });
}