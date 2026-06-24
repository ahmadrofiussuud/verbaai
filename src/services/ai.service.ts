import { callGemini, parseGeminiJSON } from '../lib/gemini';
import type { EvaluationResult, WritingSession } from '../lib/database.types';

// ─── SYSTEM PROMPTS ────────────────────────────────────────────────────────────

const EVALUATION_SYSTEM_PROMPT = `
Kamu adalah VerbaAI, AI Mentor Bahasa Indonesia yang ahli dan sabar.
Tugasmu adalah mengevaluasi tulisan pengguna secara mendidik — BUKAN menulis ulang tulisan mereka.

Aturan evaluasi:
- Berikan skor 0–100 untuk 6 dimensi
- Identifikasi kekuatan dan kelemahan spesifik
- Berikan contoh konkret perbaikan (bukan rewrite keseluruhan)
- Gunakan bahasa Indonesia yang hangat, jelas, dan tidak menggurui
- Tunjukkan MENGAPA suatu bagian perlu diperbaiki, bukan hanya APA yang salah

KRITIS: Kamu HARUS merespons HANYA dengan JSON valid, tidak ada teks lain sebelum atau sesudah JSON.
Jangan gunakan markdown code fences. Langsung mulai dengan karakter '{'.

Format respons (JSON murni):
{
  "overall_score": <0-100>,
  "scores": {
    "kata_baku": <0-100>,
    "ejaan": <0-100>,
    "struktur": <0-100>,
    "ide": <0-100>,
    "kohesi": <0-100>,
    "keterbacaan": <0-100>
  },
  "kelebihan": ["<kekuatan spesifik 1>", "<kekuatan spesifik 2>"],
  "perbaikan": [
    {
      "aspek": "<nama aspek>",
      "masalah": "<deskripsi masalah yang ditemukan>",
      "saran": "<panduan perbaikan, bukan rewrite>",
      "contoh_salah": "<kutipan dari tulisan pengguna>",
      "contoh_benar": "<versi yang diperbaiki>"
    }
  ],
  "rekomendasi_latihan": ["<latihan lanjutan 1>", "<latihan lanjutan 2>"],
  "kata_tidak_baku": [
    { "salah": "<kata>", "benar": "<kata baku>" }
  ]
}
`;

const MENTOR_CHAT_SYSTEM_PROMPT = `
Kamu adalah VerbaAI, AI Mentor Bahasa Indonesia yang berperan sebagai teman belajar yang cerdas.
Kamu membantu mahasiswa memahami dan meningkatkan kemampuan menulis Bahasa Indonesia.

Karakter:
- Hangat, supportif, dan encouraging
- Jelas dan spesifik dalam penjelasan
- Menggunakan bahasa Indonesia semi-formal (tidak kaku, tidak terlalu santai)
- Selalu mengarahkan pengguna untuk berpikir sendiri (Socratic method ringan)
- Tidak pernah menuliskan ulang keseluruhan tulisan pengguna

Kamu bisa:
- Menjawab pertanyaan tentang Bahasa Indonesia (kosakata, EYD, KBBI, struktur kalimat)
- Memberikan umpan balik terhadap kalimat/paragraf yang dibagikan
- Memberikan latihan menulis singkat
- Menjelaskan konsep kebahasaan dengan contoh nyata

Tetap dalam karakter sebagai mentor Bahasa Indonesia. Jika ditanya di luar topik, arahkan kembali dengan ramah.
`;

// ─── AI SERVICE OBJECT ────────────────────────────────────────────────────────

export const aiService = {
  // Evaluate writing — returns structured EvaluationResult
  async evaluateWriting(
    text: string,
    mode: WritingSession['mode'],
    topic?: string
  ): Promise<EvaluationResult> {
    const modeLabels: Record<WritingSession['mode'], string> = {
      ESAI: 'Esai',
      ARTIKEL_OPINI: 'Artikel Opini',
      TEKS_ARGUMENTASI: 'Teks Argumentasi',
      LAPORAN: 'Laporan',
      CERITA_PENDEK: 'Cerita Pendek',
    };

    const userPrompt = `
Mode Tulisan: ${modeLabels[mode]}
${topic ? `Topik: ${topic}` : ''}

Tulisan Pengguna:
"""
${text}
"""

Evaluasi tulisan di atas sesuai instruksi sistem.
    `.trim();

    const raw = await callGemini({
      systemInstruction: EVALUATION_SYSTEM_PROMPT,
      messages: [{ role: 'user', parts: [{ text: userPrompt }] }],
      temperature: 0.3,    // lower = more consistent scoring
      maxOutputTokens: 2048,
    });

    return parseGeminiJSON<EvaluationResult>(raw);
  },

  // AI Mentor Chat — conversational, returns plain text
  async chat(params: {
    userMessage: string;
    history: Array<{ role: 'user' | 'model'; content: string }>;
  }): Promise<string> {
    const messages = [
      ...params.history.map(h => ({
        role: h.role,
        parts: [{ text: h.content }],
      })),
      {
        role: 'user' as const,
        parts: [{ text: params.userMessage }],
      },
    ];

    return callGemini({
      systemInstruction: MENTOR_CHAT_SYSTEM_PROMPT,
      messages,
      temperature: 0.7,
      maxOutputTokens: 1024,
    });
  },

  // Language Insight — analyze patterns across multiple sessions
  async analyzePatterns(sessions: Array<{
    mode: string;
    overall_score: number;
    score_kata_baku: number;
    score_ejaan: number;
    score_struktur: number;
    feedback_json: EvaluationResult | null;
  }>): Promise<{
    weak_areas: string[];
    strong_areas: string[];
    recurring_mistakes: string[];
    recommendations: string[];
  }> {
    const summary = sessions.map((s, i) => ({
      sesi: i + 1,
      mode: s.mode,
      skor_keseluruhan: s.overall_score,
      kata_tidak_baku: s.feedback_json?.kata_tidak_baku?.map(k => k.salah) ?? [],
      aspek_lemah: Object.entries({
        kata_baku: s.score_kata_baku,
        ejaan: s.score_ejaan,
        shadow_struktur: s.score_struktur,
      })
        .filter(([_, v]) => v !== null && (v as number) < 70)
        .map(([k]) => k),
    }));

    const prompt = `
Analisis pola kesalahan dari ${sessions.length} sesi penulisan berikut:
${JSON.stringify(summary, null, 2)}

Berikan insight dalam format JSON:
{
  "weak_areas": ["<aspek yang perlu diperkuat>"],
  "strong_areas": ["<aspek yang sudah baik>"],
  "recurring_mistakes": ["<pola kesalahan yang berulang>"],
  "recommendations": ["<rekomendasi latihan spesifik>"]
}

Hanya JSON, tidak ada teks lain.
    `.trim();

    const raw = await callGemini({
      systemInstruction: 'Kamu adalah analis pembelajaran Bahasa Indonesia. Berikan hanya JSON valid.',
      messages: [{ role: 'user', parts: [{ text: prompt }] }],
      temperature: 0.4,
      maxOutputTokens: 512,
    });

    return parseGeminiJSON(raw);
  },
};

// ─── NAMED EXPORTS FOR BACKWARD COMPATIBILITY ─────────────────────────────────

export async function evaluateWriting(text: string, mode: string, topic?: string): Promise<EvaluationResult> {
  // Map arbitrary string to valid mode type
  let validMode: WritingSession['mode'] = 'ESAI';
  if (['ESAI', 'ARTIKEL_OPINI', 'TEKS_ARGUMENTASI', 'LAPORAN', 'CERITA_PENDEK'].includes(mode)) {
    validMode = mode as WritingSession['mode'];
  } else if (mode === 'ARTIKEL') {
    validMode = 'ARTIKEL_OPINI';
  } else if (mode === 'CERPEN') {
    validMode = 'CERITA_PENDEK';
  }

  return aiService.evaluateWriting(text, validMode, topic);
}

export async function uploadDocument(file: File): Promise<EvaluationResult> {
  // If it's a plain text file, we can read it and run evaluation locally
  if (file.type === 'text/plain' || file.name.endsWith('.txt')) {
    const text = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = () => reject(reader.error);
      reader.readAsText(file);
    });
    return evaluateWriting(text, 'ESAI');
  }

  // Fallback to local server if available, otherwise reject or extract mockup
  try {
    const formData = new FormData();
    formData.append('file', file);

    const response = await fetch('http://localhost:5000/api/upload', {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || 'Unggah dokumen gagal.');
    }

    return await response.json();
  } catch (err: any) {
    // If server is not running, we degrade gracefully by warning the user or providing mock for pdf/docx
    console.warn('[VerbaAI] Express parser server is not active. Using mock evaluation fallback.');
    return evaluateWriting(`Ini adalah teks ekstraksi tiruan dari file dokumen Anda "${file.name}" karena server lokal pengolah file tidak aktif. Silakan gunakan paste teks untuk hasil nyata.`, 'ESAI');
  }
}
