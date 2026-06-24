import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import multer from 'multer';
import pdf from 'pdf-parse';
import mammoth from 'mammoth';
import { PrismaClient } from '@prisma/client';
import Anthropic from '@anthropic-ai/sdk';
import { evaluateText } from './utils/mockData.js'; // Fallback evaluator

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

// Initialize Prisma Client
const prisma = new PrismaClient();

// Initialize Anthropic client if key is present
const anthropicKey = process.env.ANTHROPIC_API_KEY;
const anthropic = anthropicKey ? new Anthropic({ apiKey: anthropicKey }) : null;

// Middleware
app.use(cors({
  origin: ['http://localhost:5173', 'http://127.0.0.1:5173'],
  credentials: true
}));
app.use(express.json());

// Setup Multer for memory storage uploads
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 } // 5MB limit
});

// Claude System Prompt matching specifications
const CLAUDE_SYSTEM_PROMPT = `
You are VerbaAI, an AI Mentor for Bahasa Indonesia writing skills. 
Your role is to educate, not to rewrite. You are warm, encouraging, and precise.

When evaluating writing, ALWAYS:
1. Score the writing (0-100) across 6 dimensions:
   - Kata Baku & Diksi
   - Ejaan & Tanda Baca
   - Struktur Kalimat
   - Pengembangan Ide
   - Kohesi & Koherensi
   - Keterbacaan

2. Return feedback as structured JSON (not markdown prose, no markdown code block backticks surrounding the JSON, just raw valid JSON):
{
  "overall_score": number,
  "scores": {
    "kata_baku": number,
    "ejaan": number,
    "struktur": number,
    "ide": number,
    "kohesi": number,
    "keterbacaan": number
  },
  "kelebihan": [string],      // 2-3 specific strengths
  "perbaikan": [              // 3-5 specific improvements
    {
      "aspek": "Kata Baku & Diksi" | "Ejaan & Tanda Baca" | "Struktur Kalimat" | "Pengembangan Ide" | "Kohesi & Koherensi" | "Keterbacaan",
      "masalah": string,
      "saran": string,
      "contoh_salah": string,
      "contoh_benar": string
    }
  ],
  "rekomendasi_latihan": [string],  // 2 follow-up exercise suggestions
  "kata_tidak_baku": [              // list of non-standard words found
    { "salah": string, "benar": string }
  ]
}

NEVER directly rewrite the user's full text. Guide them to improve it themselves.
Use encouraging, age-appropriate Bahasa Indonesia (semi-formal, clear).
`;

// Helper: Run Anthropic Claude Evaluation
async function analyzeTextWithClaude(text: string, mode: string) {
  if (!anthropic) {
    console.warn('⚠️ ANTHROPIC_API_KEY tidak dikonfigurasi. Menggunakan evaluator mock lokal.');
    return evaluateText(text, mode);
  }

  try {
    const response = await anthropic.messages.create({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 4000,
      system: CLAUDE_SYSTEM_PROMPT,
      messages: [
        {
          role: 'user',
          content: `Tolong evaluasi tulisan berikut dalam mode "${mode}":\n\n${text}`
        }
      ]
    });

    const contentBlock = response.content[0];
    let replyText = '';
    
    if (contentBlock.type === 'text') {
      replyText = contentBlock.text;
    }

    // Clean up response if Claude wraps it in markdown blocks
    let cleanJson = replyText.trim();
    if (cleanJson.startsWith('```')) {
      cleanJson = cleanJson.replace(/^```json/, '').replace(/```$/, '').trim();
    }

    return JSON.parse(cleanJson);
  } catch (error) {
    console.error('❌ Claude API Error:', error);
    throw new Error('Gagal berkomunikasi dengan Claude AI Mentor.');
  }
}

// Helper: Try saving session to Prisma database
async function trySaveSession(mode: string, text: string, evaluation: any) {
  try {
    const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0;
    
    // Check if we have at least one user, otherwise create a mock user
    let user = await prisma.user.findFirst();
    if (!user) {
      user = await prisma.user.create({
        data: {
          email: 'mahasiswa@verbaai.ac.id',
          name: 'Mahasiswa Unggul',
          level: 1,
          total_xp: 0
        }
      });
    }

    // Save writing session
    const session = await prisma.writingSession.create({
      data: {
        user_id: user.id,
        mode: mode as any,
        original_text: text,
        word_count: wordCount,
        char_count: text.length,
        overall_score: evaluation.overall_score,
        scores: evaluation.scores,
        feedback: evaluation,
        xp_earned: 35
      }
    });

    // Update user stats
    await prisma.user.update({
      where: { id: user.id },
      data: {
        total_xp: { increment: 35 }
      }
    });

    return session;
  } catch (error) {
    console.warn('⚠️ Tidak dapat menyimpan sesi ke database. Pastikan DATABASE_URL dikonfigurasi dengan benar.', error);
    return null;
  }
}

// Route: Core Text Evaluation
app.post('/api/evaluate', async (req, res) => {
  const { text, mode } = req.body;
  if (!text || !mode) {
    return res.status(400).json({ error: 'Text dan mode penulisan wajib diisi.' });
  }

  try {
    console.log(`Evaluating draft under mode: ${mode}...`);
    const evaluation = await analyzeTextWithClaude(text, mode);
    await trySaveSession(mode, text, evaluation);
    res.json(evaluation);
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Evaluasi gagal.' });
  }
});

// Route: File Upload Evaluation
app.post('/api/upload', upload.single('file'), async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'Tidak ada file yang diunggah.' });
  }

  const { buffer, originalname } = req.file;
  const extension = originalname.split('.').pop()?.toLowerCase();
  let extractedText = '';

  try {
    console.log(`Parsing uploaded file: ${originalname}...`);
    
    if (extension === 'pdf') {
      const pdfData = await pdf(buffer);
      extractedText = pdfData.text;
    } else if (extension === 'docx') {
      const docxData = await mammoth.extractRawText({ buffer });
      extractedText = docxData.value;
    } else if (extension === 'txt') {
      extractedText = buffer.toString('utf-8');
    } else {
      return res.status(400).json({ error: 'Format file tidak didukung. Unggah file .pdf, .docx, atau .txt.' });
    }

    if (!extractedText.trim()) {
      return res.status(400).json({ error: 'File kosong atau tidak dapat diekstraksi teksnya.' });
    }

    console.log(`Parsed ${extractedText.trim().split(/\s+/).length} words. Evaluating...`);
    const evaluation = await analyzeTextWithClaude(extractedText, 'ESAI');
    await trySaveSession('ESAI', extractedText, evaluation);
    res.json(evaluation);

  } catch (error: any) {
    console.error('File Upload Error:', error);
    res.status(500).json({ error: error.message || 'Ekstraksi atau evaluasi dokumen gagal.' });
  }
});

// Route: Health Check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', databaseConnected: true });
});

// Start Server
app.listen(port, () => {
  console.log(`🚀 VerbaAI Express Server running on http://localhost:${port}`);
});
export default app;
