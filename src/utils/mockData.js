// Common non-standard Indonesian words and their corrections
const DICTIONARY_REPLACEMENTS = [
    {
        salah: 'praktek',
        benar: 'praktik',
        aspek: 'Kata Baku & Diksi',
        masalah: 'Penggunaan kata tidak baku "praktek".',
        saran: 'Menurut KBBI, bentuk yang baku adalah "praktik". Hindari penulisan tidak baku dalam karya ilmiah.',
    },
    {
        salah: 'analisa',
        benar: 'analisis',
        aspek: 'Kata Baku & Diksi',
        masalah: 'Penggunaan kata tidak baku "analisa".',
        saran: 'Kata serapan yang tepat menurut pedoman bahasa adalah "analisis", diserap dari bahasa Inggris "analysis".',
    },
    {
        salah: 'karna',
        benar: 'karena',
        aspek: 'Ejaan & Tanda Baca',
        masalah: 'Penyingkatan kata informal "karna".',
        saran: 'Gunakan bentuk lengkap "karena" untuk menjaga kerangkaan kalimat formal yang santun.',
    },
    {
        salah: 'ijin',
        benar: 'izin',
        aspek: 'Kata Baku & Diksi',
        masalah: 'Penggunaan kata tidak baku "ijin".',
        saran: 'Gunakan bentuk baku "izin" dengan huruf "z" sesuai standarisasi KBBI.',
    },
    {
        salah: 'nomer',
        benar: 'nomor',
        aspek: 'Kata Baku & Diksi',
        masalah: 'Penggunaan kata tidak baku "nomer".',
        saran: 'Kata baku yang tepat adalah "nomor".',
    },
    {
        salah: 'di ke sampingkan',
        benar: 'dikesampingkan',
        aspek: 'Ejaan & Tanda Baca',
        masalah: 'Kesalahan pemisahan awalan "di-".',
        saran: 'Kata kerja pasif "dikesampingkan" harus digabung penulisannya.',
    },
    {
        salah: 'di-tulis',
        benar: 'ditulis',
        aspek: 'Ejaan & Tanda Baca',
        masalah: 'Kesalahan penulisan tanda hubung awalan.',
        saran: 'Awalan pasif "di" langsung digabung dengan kata dasar tanpa tanda hubung.',
    },
];
export function evaluateText(text, mode) {
    const cleanText = text.toLowerCase();
    const words = text.trim() ? text.trim().split(/\s+/) : [];
    const wordCount = words.length;
    // 1. Scan for errors in text
    const foundCorrections = [];
    const foundNonStandard = [];
    DICTIONARY_REPLACEMENTS.forEach((item) => {
        if (cleanText.includes(item.salah)) {
            foundCorrections.push({
                aspek: item.aspek,
                masalah: item.masalah,
                saran: item.saran,
                contoh_salah: item.salah,
                contoh_benar: item.benar,
            });
            foundNonStandard.push({ salah: item.salah, benar: item.benar });
        }
    });
    // If no specific errors found, inject 1-2 generic recommendations if word count is low
    if (foundCorrections.length === 0 && wordCount < 100) {
        foundCorrections.push({
            aspek: 'Struktur Kalimat',
            masalah: 'Paragraf terlalu pendek dan kurang deskriptif.',
            saran: 'Cobalah untuk memperpanjang pembahasan dengan menambahkan bukti pendukung atau data statistik sederhana.',
            contoh_salah: text.substring(0, 30) + '...',
            contoh_benar: 'Tambahkan kalimat penguat di akhir paragraf Anda.',
        });
    }
    // 2. Score calculations based on word count & spelling errors
    // Max score decreases if there are spelling/grammatical errors found
    const errorPenalty = foundCorrections.length * 8;
    const lengthScore = Math.min(45, Math.round((wordCount / 300) * 45)); // Max 45 points from length
    const grammarScore = Math.max(20, 50 - errorPenalty); // Max 50 points from grammar accuracy
    const overall_score = Math.min(100, Math.max(30, lengthScore + grammarScore + 5));
    // Breakdown scores
    const kata_baku = Math.max(40, 100 - foundNonStandard.length * 15);
    const ejaan = Math.max(40, 95 - foundCorrections.filter(c => c.aspek === 'Ejaan & Tanda Baca').length * 12);
    const struktur = Math.max(50, Math.round(overall_score * 0.95));
    const ide = Math.min(100, Math.max(45, Math.round((wordCount / 350) * 100)));
    const kohesi = Math.max(55, Math.round(overall_score * 0.9));
    const keterbacaan = Math.max(60, 95 - (wordCount > 400 ? 10 : 0));
    // Strengths list
    const kelebihan = [];
    if (overall_score >= 80) {
        kelebihan.push('Pilihan kata (diksi) yang digunakan sangat akademis dan formal.');
        kelebihan.push('Alur pemikiran antarparagraf terjalin sangat runtut (kohesif).');
    }
    else if (overall_score >= 60) {
        kelebihan.push('Tanda baca dasar seperti titik dan koma digunakan secara tepat.');
        kelebihan.push('Penggunaan kalimat aktif membuat tulisan terasa dinamis.');
    }
    else {
        kelebihan.push('Topik tulisan sudah sesuai dengan tema latihan.');
        kelebihan.push('Struktur kalimat pembuka sudah cukup menarik minat baca.');
    }
    // Recommended exercises
    const rekomendasi_latihan = [];
    if (foundNonStandard.length > 0) {
        rekomendasi_latihan.push('Latihan Diksi: Membedakan Kata Baku & Serapan');
    }
    if (ejaan < 80) {
        rekomendasi_latihan.push('Latihan Ejaan: Penggunaan Huruf Kapital & Tanda Hubung');
    }
    rekomendasi_latihan.push(`Penulisan Efektif dalam Mode ${mode.replace('_', ' ')}`);
    return {
        overall_score,
        scores: {
            kata_baku,
            ejaan,
            struktur,
            ide,
            kohesi,
            keterbacaan,
        },
        kelebihan,
        perbaikan: foundCorrections,
        rekomendasi_latihan,
        kata_tidak_baku: foundNonStandard,
    };
}
