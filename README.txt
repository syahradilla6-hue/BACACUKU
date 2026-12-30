DIGIEVAL — REVISI 10 PILIHAN GANDA + 5 ESAI
Mata pelajaran: Informatika | Kelas VII SMP
Materi: Keamanan dan Etika Digital
Platform: Google Apps Script + Google Sheets

ISI PAKET
- Code.gs     : backend, bank soal, penyimpanan respons, penilaian esai guru
- Index.html  : tampilan halaman siswa dan guru
- Styles.html : desain responsif biru-putih
- Client.html : interaksi kuis dan dashboard

FITUR
1. Form identitas: nama, NIS, dan kelas.
2. 10 soal pilihan ganda; skor otomatis 0–50.
3. 5 soal esai; masing-masing dinilai guru 0–10 (total 0–50).
4. Nilai akhir = nilai PG + total nilai esai (maksimal 100).
5. Jawaban esai tersimpan dan menunggu pemeriksaan guru.
6. Dashboard guru: statistik, distribusi nilai, daftar peserta, dan panel penilaian esai.

CARA MEMPERBARUI PROJECT YANG SUDAH ADA
PENTING: Jangan jalankan setupProject pada kode lama jika tidak ingin kehilangan data lama. Kode revisi ini menyimpan respons baru di sheet terpisah bernama "Hasil Evaluasi V2" dan tidak menghapus sheet respons lama. PIN guru yang ada di sheet Pengaturan dipertahankan.

1. Buka project Apps Script yang sudah digunakan.
2. Ganti seluruh isi Code.gs dengan Code.gs dari paket ini.
3. Buka Index.html, Styles.html, dan Client.html. Ganti seluruh isi masing-masing dengan file baru yang namanya sama.
4. Simpan semua file (Ctrl+S).
5. Pilih fungsi setupProject pada dropdown fungsi lalu klik Run satu kali. Beri izin Google bila diminta.
6. Periksa spreadsheet. Akan dibuat sheet "Hasil Evaluasi V2" dan "Bank Esai". Sheet lama tidak dihapus. Sheet "Bank Soal" diperbarui dengan 10 soal PG.
7. Pastikan PIN guru tetap tersimpan di Pengaturan!B6. Jangan membagikan PIN.
8. Klik Deploy > Manage deployments > ikon pensil > Version: New version > Deploy.
9. Buka URL Web App yang sama dan lakukan hard refresh (Ctrl+Shift+R).

RUBRIK PENILAIAN ESAI (SARAN)
Setiap soal esai bernilai 0–10:
- 9–10: jawaban tepat, lengkap, alasan/contoh relevan.
- 7–8: jawaban benar dan cukup jelas, ada bagian kecil yang belum lengkap.
- 5–6: memahami sebagian konsep, penjelasan masih terbatas.
- 3–4: jawaban kurang tepat dan banyak unsur penting belum dijelaskan.
- 1–2: jawaban sangat terbatas/tidak menunjukkan pemahaman yang memadai.
- 0: kosong atau tidak relevan.
Guru dapat menyesuaikan rubrik dengan indikator pembelajaran dan kebijakan dosen/guru.

CATATAN PENTING
- Skor PG maksimum 50 (setiap jawaban benar bernilai 5).
- Skor esai maksimum 50 (masing-masing maksimum 10).
- Nilai akhir belum final sampai guru menilai kelima esai.
- Lakukan uji coba dengan data contoh terlebih dahulu. Gunakan NIS/kode yang diperlukan sesuai kebijakan sekolah dan batasi akses spreadsheet hanya kepada pengelola.
- Ini adalah perangkat proyek akademik yang perlu ditinjau dan diuji sebelum digunakan secara resmi.
