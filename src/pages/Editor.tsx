import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '../store/useAppStore';
import { evaluateWriting } from '../services/ai.service';
import { Button, Card, Toast } from '../components/atoms';
import { Save, Sparkles, AlertCircle, ChevronDown, ChevronUp, CheckSquare, BookOpen } from 'lucide-react';

export const Editor: React.FC = () => {
  const navigate = useNavigate();
  const { session, updateSessionText, completeSession } = useAppStore();
  
  const [editorText, setEditorText] = useState('');
  const [guidelinesOpen, setGuidelinesOpen] = useState(true);
  const [loading, setLoading] = useState(false);
  
  const [toastMessage, setToastMessage] = useState('');
  const [toastType, setToastType] = useState<'info' | 'success' | 'error'>('info');
  const [toastOpen, setToastOpen] = useState(false);

  const getTopic = (mode: string) => {
    switch (mode) {
      case 'ARTIKEL_OPINI':
        return 'Urgensi Penataan Transportasi Publik di Kota-Kota Besar Indonesia';
      case 'TEKS_ARGUMENTASI':
        return 'Transisi Energi Fosil ke Energi Terbarukan: Kesiapan Ekonomi Kita';
      case 'LAPORAN':
        return 'Laporan Pengamatan Polusi Udara di Jabodetabek Selama Kemarau';
      case 'CERITA_PENDEK':
        return 'Sebuah Pertemuan di Bawah Rinai Hujan Yogyakarta';
      case 'ESAI':
      default:
        return 'Dampak Integrasi Kecerdasan Buatan (AI) terhadap Integritas Akademik Mahasiswa';
    }
  };

  const getGuidelines = (mode: string) => {
    return [
      'Gunakan kata baku sesuai KBBI (contoh: gunakan "praktik", bukan "praktek").',
      'Pastikan tulisan memiliki paragraf pembuka, analisis isi, dan simpulan penutup.',
      `Tulis minimal 300 kata untuk mendapatkan analisis komprehensif mode ${mode.replace('_', ' ')}.`,
      'Jaga kohesi antarkalimat dengan penanda transisi seperti "namun" atau "oleh karena itu".',
    ];
  };

  const activeMode = session?.mode || 'ESAI';
  const topic = getTopic(activeMode);
  const guidelines = getGuidelines(activeMode);

  const cleanText = editorText.trim();
  const wordCount = cleanText ? cleanText.split(/\s+/).length : 0;
  const charCount = editorText.length;
  const isWordCountLow = wordCount < 300;

  useEffect(() => {
    if (!session) {
      navigate('/mode-select');
      return;
    }
    const savedDraft = localStorage.getItem(`verbaai_draft_${activeMode}`);
    if (savedDraft) {
      setEditorText(savedDraft);
      updateSessionText(savedDraft);
      setToastMessage('Draft tulisan sebelumnya dipulihkan!');
      setToastType('success');
      setToastOpen(true);
    }
  }, [activeMode, session, navigate, updateSessionText]);

  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setEditorText(e.target.value);
    updateSessionText(e.target.value);
  };

  useEffect(() => {
    if (!editorText) return;
    
    const interval = setInterval(() => {
      localStorage.setItem(`verbaai_draft_${activeMode}`, editorText);
      setToastMessage('Tersimpan otomatis');
      setToastType('info');
      setToastOpen(true);
    }, 30000);

    return () => clearInterval(interval);
  }, [editorText, activeMode]);

  const handleManualSave = () => {
    localStorage.setItem(`verbaai_draft_${activeMode}`, editorText);
    setToastMessage('Tulisan berhasil disimpan!');
    setToastType('success');
    setToastOpen(true);
  };

  const handleCheckAI = async () => {
    if (wordCount < 30) {
      setToastMessage('Tulisan Anda terlalu pendek! Tulis minimal 30 kata untuk memulai analisis.');
      setToastType('error');
      setToastOpen(true);
      return;
    }

    setLoading(true);
    try {
      const evaluation = await evaluateWriting(editorText, activeMode);
      let xpEarned = 35;
      if (wordCount >= 300) xpEarned += 15;
      if (evaluation.overall_score >= 80) xpEarned += 15;

      completeSession(evaluation, xpEarned);
      localStorage.removeItem(`verbaai_draft_${activeMode}`);
      navigate('/results');
    } catch (error: any) {
      setToastMessage(error.message || 'Evaluasi gagal terhubung ke server.');
      setToastType('error');
      setToastOpen(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-start max-w-screen-xl mx-auto w-full px-6 md:px-10 py-10">
      {/* Top Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display font-extrabold text-2xl text-gray-900">Lembar Kerja</h1>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-[10px] font-display font-bold uppercase tracking-wider text-brand-primary bg-brand-xlight px-2.5 py-0.5 rounded-full">
              {activeMode.replace('_', ' ')}
            </span>
          </div>
        </div>
        <Button variant="secondary" size="sm" onClick={handleManualSave} className="!px-4 bg-white shadow-sm border border-gray-200 text-gray-700">
          <Save className="w-4 h-4 mr-1.5 text-gray-600" />
          <span className="text-xs font-semibold">Simpan Draf</span>
        </Button>
      </div>

      {/* Editor Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* Left Column: Editor Paper */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          <Card variant="flat" className="bg-white border border-gray-200 p-6 md:p-8 flex flex-col gap-6 shadow-sm min-h-[500px]">
            {/* Editor Canvas */}
            <textarea
              value={editorText}
              onChange={handleTextChange}
              placeholder="Mulai menulis tulisan Bahasa Indonesia Anda di sini..."
              className="w-full flex-1 min-h-[400px] border-none outline-none font-body text-sm text-gray-900 placeholder-gray-400 leading-[1.8] resize-none focus:ring-0 focus:border-transparent"
            />
            
            {/* Inline Footer Controls inside card */}
            <div className="border-t border-gray-100 pt-4 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex flex-col">
                <div className="flex items-center gap-2 text-xs font-medium">
                  <span className={isWordCountLow ? 'text-warning font-bold' : 'text-success font-bold'}>
                    {wordCount} kata
                  </span>
                  <span className="text-gray-300">|</span>
                  <span className="text-gray-600 font-mono">{charCount} karakter</span>
                </div>
                {isWordCountLow && (
                  <span className="text-[10px] text-warning font-semibold flex items-center gap-1 mt-1 animate-pulse">
                    <AlertCircle className="w-3.5 h-3.5" /> Kurang {300 - wordCount} kata untuk analisis ejaan & diksi baku maksimal.
                  </span>
                )}
              </div>

              <Button
                variant="primary"
                size="md"
                onClick={handleCheckAI}
                loading={loading}
                className="!rounded-full shadow-md bg-brand-primary hover:bg-brand-dark px-6"
              >
                <Sparkles className="w-4 h-4 mr-2 text-white animate-pulse" />
                <span>Periksa dengan AI</span>
              </Button>
            </div>
          </Card>
        </div>

        {/* Right Column: Information & Guidelines Panels */}
        <div className="flex flex-col gap-6">
          {/* Topic Card */}
          <Card variant="flat" className="p-5 bg-brand-xlight/30 border border-brand-light/20 flex flex-col gap-2 shadow-sm">
            <span className="text-[10px] font-display font-bold uppercase tracking-wider text-brand-primary flex items-center gap-1">
              <BookOpen className="w-3.5 h-3.5" /> Tema / Topik Menulis
            </span>
            <h2 className="font-display font-extrabold text-sm text-gray-900 leading-relaxed mt-1">
              "{topic}"
            </h2>
          </Card>

          {/* Guidelines Accordion Card */}
          <Card variant="flat" className="p-5 bg-white border border-gray-200 shadow-sm">
            <button
              onClick={() => setGuidelinesOpen(!guidelinesOpen)}
              className="w-full flex justify-between items-center text-left focus:outline-none"
            >
              <span className="text-xs font-display font-extrabold text-gray-900 flex items-center gap-2">
                <CheckSquare className="w-4 h-4 text-brand-primary" /> Panduan & Kriteria
              </span>
              {guidelinesOpen ? <ChevronUp className="w-4 h-4 text-gray-600" /> : <ChevronDown className="w-4 h-4 text-gray-600" />}
            </button>

            {guidelinesOpen && (
              <div className="mt-4 flex flex-col gap-3.5 border-t border-gray-100 pt-4">
                {guidelines.map((guide, idx) => (
                  <div key={idx} className="flex gap-2.5 items-start">
                    <span className="text-brand-primary text-xs font-bold font-mono mt-0.5">{idx + 1}.</span>
                    <p className="text-[11px] text-gray-600 font-body leading-relaxed">{guide}</p>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>
      </div>

      {/* Alert toast */}
      <Toast
        message={toastMessage}
        type={toastType}
        isOpen={toastOpen}
        onClose={() => setToastOpen(false)}
      />
    </div>
  );
};
