# Sistem Pakar Diagnosis Gaya Belajar (Forward Chaining)

**Tugas Responsi Praktikum Kecerdasan Buatan**  
**Shift C**

---

### 👨‍💻 Identitas Pembuat
* **Nama**: Ahmad Fikri Zakaria
* **NIM**: H1D024062

---

### 🎯 Tujuan Program
Program aplikasi psikologi ini dirancang untuk membaca kebiasaan, preferensi, dan resonansi kognitif mahasiswa guna menyimpulkan **Gaya Belajar Dominan** mereka. Kesimpulan ini nantinya dapat difungsikan untuk merekomendasikan metode paling afektif menyerap informasi kuliah.

### 💡 Algoritma yang Digunakan
Sistem kecerdasan buatan diagnostik ini disusun murni menggunakan basis inferensi aturan logika **Sistem Pakar Forward Chaining** berjalan pada *Vanilla JavaScript*. 

Klasifikasi kognitif yang dikalkulasikan berpegang pada metode keilmuan **VARK**:
- **V**isual (*Pengamatan Gambar/Bagan*)
- **A**uditory (*Pendengaran/Diskusi*)
- **R**ead / Write (*Pembacaan Teks/Tulisan*)
- **K**inesthetic (*Aktivitas Fisik/Praktik Alam*)

### ⚙️ Alur Kerja Sistem (Flow)
1. **Pemunculan Fakta (Formulir Kuis):** 
   Mahasiswa dihadapkan dengan 5 pertanyaan yang memecah respon reaktif otak pada situasi tertentu.
2. **Evaluasi Gejala:** 
   Tiap pilihan jawaban A/B/C/D selaras merpresentasikan satu dimensi VARK. Skrip akan memberikan poin (+1) setiap gejala preferensi VARK terdeteksi dari pilihan *radio button*.
3. **Mesin Inferensi (Forward Chaining Run):**
   Sistem penelusuran berdasar pola deduktif mencari tumpukan data/fakta terbesar (dominan). Jika terdeteksi poin tinggi ganda (*Tabrakan Fakta/Sama Kuat*), sistem memotong langkah normal untuk langsung melempar keputusan khusus yaitu **Gaya Belajar Multimodal**.
4. **Hasil Temuan Pakar:**
   Berdasarkan fakta hasil klasifikasi terakhir, program menyerahkan kesimpulan mutlak gaya belajar secara spesifik yang disertai pesan sistem rekomendasi studi konkret apa saja yang boleh dan tidak boleh dilakukan.

### 💻 Penjelasan Kode Terlampir
* **`index.html`**: Antarmuka interaktif UI/UX pengguna *1-Page Layout* bertema perpaduan warna Hijau Emerald gelap yang eksklusif. Komponen Input Kuis otomatis terekam dan terganti sesuai skrol mulus.
* **`pakar.js`**: Core logika permesinan inferensi terletak pada blok fungsi `diagnosaPakar()`. File ini mengkalkulasi skoring array/object dari rekam masukan `document.forms`, mengkomparasikannya dalam percabangan, lalu menulis ulang hasilnya langsung ke DOM HTML.

### 🚀 Cara Menjalankan
Buka atau *Pilih Buka Dengan (Open With)* pada file `index.html` menggunakan web browser apa saja. Sistem akan langsung menayangkan tampilan utuh sepenuhnya tanpa perlu akses koneksi ke internet / setup NodeJS sekalipun.
