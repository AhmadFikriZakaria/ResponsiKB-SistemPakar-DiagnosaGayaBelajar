// Sistem Pakar Forward Chaining - Diagnosis Gaya Belajar VARK

function diagnosaPakar() {
    const form = document.forms["kuis-pakar"];
    const jawaban = ["q1", "q2", "q3", "q4", "q5"].map(q => form[q].value);

    // Validasi: semua pertanyaan harus dijawab
    if (jawaban.some(j => !j)) {
        alert("Harap jawab semua pertanyaan terlebih dahulu!");
        return;
    }

    // Hitung skor tiap dimensi VARK berdasarkan jawaban
    const scores = { Visual: 0, Auditory: 0, ReadWrite: 0, Kinesthetic: 0 };
    jawaban.forEach(j => scores[j]++);

    // Cari nilai tertinggi dan kumpulkan semua dimensi yang mencapainya
    const maxScore = Math.max(...Object.values(scores));
    const dominantStyles = Object.keys(scores).filter(s => scores[s] === maxScore);

    let tipeAkhir, saran;

    if (dominantStyles.length > 1) {
        // Hasil seri/tabrakan → Multimodal
        tipeAkhir = "GAYA BELAJAR MULTIMODAL (Campuran)";
        saran = `Preferensi belajar Anda tidak bertumpu pada satu cara saja. Anda adalah pembelajar Multimodal (kombinasi dari ${dominantStyles.join("/")}). ` +
                "Kondisi ini sangat menguntungkan karena Anda fleksibel. Jika merasa stuck, coba ubah format belajar: dari teks ke gambar, atau sebaliknya.";
    } else {
        // Hasil dominan tunggal → ambil sesuai tipe
        const tipeMap = {
            Visual: {
                label: "VISUAL",
                saran: "Anda memproses informasi lebih baik melalui gambar dan warna. Gunakan mind map, highlighter, dan ubah materi slide menjadi bagan/diagram."
            },
            Auditory: {
                label: "AUDITORY",
                saran: "Kekuatan Anda ada pada audio. Rekam kuliah, duduk di depan, dan aktif berdiskusi lisan bersama teman sebelum ujian."
            },
            ReadWrite: {
                label: "READ / WRITE",
                saran: "Anda lebih mudah menyerap informasi dari teks. Rajin tulis ulang materi kuliah dengan kalimat Anda sendiri untuk mempertajam ingatan."
            },
            Kinesthetic: {
                label: "KINESTETIK",
                saran: "Otak Anda butuh gerakan dan praktik langsung. Libatkan diri aktif saat praktikum dan coba berjalan atau meregangkan tubuh saat menghafal teori."
            }
        };

        const hasil = tipeMap[dominantStyles[0]];
        tipeAkhir = hasil.label;
        saran = hasil.saran;
    }

    // Tampilkan hasil ke DOM
    document.getElementById("pakar-tipe").innerText = tipeAkhir;
    document.getElementById("pakar-saran").innerText = saran;
    document.getElementById("pakar-result").style.display = "block";
}

function resetPakar() {
    document.forms["kuis-pakar"].reset();
    document.getElementById("pakar-result").style.display = "none";
    document.getElementById("kuis-pakar").scrollIntoView({ behavior: "smooth" });
}
