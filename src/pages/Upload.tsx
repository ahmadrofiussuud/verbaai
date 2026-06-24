import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '../store/useAppStore';
import { uploadDocument, evaluateWriting } from '../services/ai.service';
import { Button, Card, Badge, Toast, Skeleton } from '../components/atoms';
import { Upload as UploadIcon, FileText, X, Sparkles, Info } from 'lucide-react';

export const Upload: React.FC = () => {
  const navigate = useNavigate();
  const startSession = useAppStore((state) => state.startSession);
  const completeSession = useAppStore((state) => state.completeSession);

  const [activeTab, setActiveTab] = useState<'paste' | 'upload'>('upload');
  const [pastedText, setPastedText] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const [loading, setLoading] = useState(false);

  const [toastMessage, setToastMessage] = useState('');
  const [toastType, setToastType] = useState<'info' | 'success' | 'error'>('info');
  const [toastOpen, setToastOpen] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const triggerToast = (msg: string, type: 'info' | 'success' | 'error') => {
    setToastMessage(msg);
    setToastType(type);
    setToastOpen(true);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => setIsDragOver(false);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      validateAndSetFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      validateAndSetFile(e.target.files[0]);
    }
  };

  const validateAndSetFile = (file: File) => {
    const validExtensions = ['pdf', 'docx', 'txt'];
    const fileExtension = file.name.split('.').pop()?.toLowerCase() || '';
    if (!validExtensions.includes(fileExtension)) {
      triggerToast('Format file tidak didukung! Hanya file .pdf, .docx, dan .txt.', 'error');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      triggerToast('Ukuran file terlalu besar! Maksimal 5MB.', 'error');
      return;
    }
    setSelectedFile(file);
    triggerToast(`File ${file.name} berhasil dipilih!`, 'success');
  };

  const handleRemoveFile = () => {
    setSelectedFile(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleProcessCheck = async () => {
    setLoading(true);
    startSession('ESAI');
    try {
      let evaluation;
      if (activeTab === 'paste') {
        if (pastedText.trim().split(/\s+/).length < 30) {
          triggerToast('Teks terlalu pendek! Silakan tulis minimal 30 kata.', 'error');
          setLoading(false);
          return;
        }
        evaluation = await evaluateWriting(pastedText, 'ESAI');
      } else {
        if (!selectedFile) {
          triggerToast('Silakan pilih atau unggah file dokumen terlebih dahulu.', 'error');
          setLoading(false);
          return;
        }
        evaluation = await uploadDocument(selectedFile);
      }
      let xpEarned = 40;
      if (evaluation.overall_score >= 80) xpEarned += 15;
      completeSession(evaluation, xpEarned);
      navigate('/results');
    } catch (error: any) {
      triggerToast(error.message || 'Gagal memproses dokumen dengan server.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* ── Main Content ── */}
      <div className="flex-1 px-6 md:px-10 py-10">
        <div className="max-w-screen-xl mx-auto w-full">
          {/* Page title */}
          <div className="mb-8">
            <h1 className="font-display font-extrabold text-2xl text-gray-900">Koreksi Tulisan</h1>
            <p className="font-body text-sm text-gray-500 mt-1">Unggah dokumen atau tempel teks untuk dianalisis AI Mentor</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">

            {/* ── LEFT: Upload/Paste Form ── */}
            <div className="lg:col-span-2 flex flex-col gap-5">
              {/* Tab Switcher */}
              <div className="bg-gray-100 p-1 rounded-lg flex w-full max-w-xs">
                <button
                  onClick={() => setActiveTab('upload')}
                  className={`flex-1 py-2 text-sm font-display font-bold rounded-md transition-all focus:outline-none ${
                    activeTab === 'upload' ? 'bg-white text-brand-primary shadow-sm' : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Upload File
                </button>
                <button
                  onClick={() => setActiveTab('paste')}
                  className={`flex-1 py-2 text-sm font-display font-bold rounded-md transition-all focus:outline-none ${
                    activeTab === 'paste' ? 'bg-white text-brand-primary shadow-sm' : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Tempel Teks
                </button>
              </div>

              {/* Loading State */}
              {loading ? (
                <Card variant="flat" className="p-8 bg-white flex flex-col gap-5">
                  <h3 className="font-display font-bold text-sm text-gray-900 flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-brand-primary animate-spin" />
                    Menganalisis Dokumen Anda...
                  </h3>
                  <Skeleton variant="rect" height={120} />
                  <Skeleton variant="text" width="75%" />
                  <Skeleton variant="text" width="55%" />
                </Card>
              ) : activeTab === 'upload' ? (
                <div className="flex flex-col gap-4">
                  {/* Drop Zone */}
                  <div
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    onClick={() => fileInputRef.current?.click()}
                    className={`border-2 border-dashed rounded-xl p-14 flex flex-col items-center justify-center text-center cursor-pointer transition-all duration-200 ${
                      isDragOver
                        ? 'border-brand-primary bg-brand-xlight/40 scale-[1.01] shadow-lg'
                        : 'border-gray-200 bg-white hover:border-brand-primary/50 hover:bg-brand-xlight/10 hover:shadow-md'
                    }`}
                  >
                    <input
                      type="file"
                      ref={fileInputRef}
                      onChange={handleFileSelect}
                      accept=".pdf,.docx,.txt"
                      className="hidden"
                    />
                    <div className={`p-5 rounded-full mb-4 transition-colors ${isDragOver ? 'bg-brand-primary/10' : 'bg-gray-100'}`}>
                      <UploadIcon className={`w-10 h-10 transition-colors ${isDragOver ? 'text-brand-primary' : 'text-gray-400'}`} />
                    </div>
                    <h3 className="font-display font-bold text-base text-gray-900">
                      Unggah dokumen kamu di sini
                    </h3>
                    <p className="font-body text-sm text-gray-600 mt-2 max-w-xs leading-relaxed">
                      Tarik & lepas file atau{' '}
                      <span className="text-brand-primary font-semibold underline">pilih file</span>{' '}
                      dari komputer Anda.
                    </p>
                    <div className="flex gap-2 mt-5">
                      {['.PDF', '.DOCX', '.TXT'].map((ext) => (
                        <Badge key={ext} variant="neutral" className="!text-[10px] !px-2.5 font-mono">
                          {ext}
                        </Badge>
                      ))}
                    </div>
                    <p className="text-[11px] text-gray-400 mt-3 font-body">Maksimum 5 MB</p>
                  </div>

                  {/* Selected File Card */}
                  {selectedFile && (
                    <Card variant="flat" className="p-4 bg-white border-gray-200 flex items-center justify-between gap-3 shadow-sm">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="p-2.5 bg-brand-xlight rounded-md">
                          <FileText className="w-5 h-5 text-brand-primary" />
                        </div>
                        <div className="min-w-0">
                          <h4 className="font-display font-semibold text-sm text-gray-900 truncate">
                            {selectedFile.name}
                          </h4>
                          <p className="font-body text-xs text-gray-500">
                            {(selectedFile.size / 1024).toFixed(1)} KB
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={(e) => { e.stopPropagation(); handleRemoveFile(); }}
                        className="p-1.5 rounded-full hover:bg-gray-200 text-gray-500 focus:outline-none flex-shrink-0"
                        aria-label="Hapus file"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </Card>
                  )}
                </div>
              ) : (
                /* PASTE TEXT VIEW */
                <div className="flex flex-col gap-3">
                  <label className="font-display text-sm font-bold text-gray-900">
                    Tempel Tulisan Anda:
                  </label>
                  <textarea
                    value={pastedText}
                    onChange={(e) => setPastedText(e.target.value)}
                    placeholder="Tempel esai, artikel, atau tulisan Anda di sini untuk diperiksa..."
                    className="w-full min-h-[320px] p-4 border border-gray-200 rounded-xl outline-none font-body text-sm text-gray-900 placeholder-gray-400 leading-relaxed resize-none focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary bg-white shadow-sm"
                  />
                  <div className="flex justify-between items-center text-xs text-gray-500 font-semibold font-body px-1">
                    <span>Minimal 30 kata</span>
                    <span className={pastedText.trim().split(/\s+/).length >= 30 ? 'text-success font-bold' : ''}>
                      {pastedText.trim() ? pastedText.trim().split(/\s+/).length : 0} kata
                    </span>
                  </div>
                </div>
              )}

              {/* CTA Button */}
              {!loading && (
                <Button
                  variant="primary"
                  onClick={handleProcessCheck}
                  disabled={activeTab === 'upload' ? !selectedFile : !pastedText.trim()}
                  className="w-full py-3.5 text-sm"
                >
                  <Sparkles className="w-4 h-4 mr-2 text-white animate-pulse" />
                  <span>Periksa dengan AI →</span>
                </Button>
              )}
            </div>

            {/* ── RIGHT: Info Panel ── */}
            <div className="flex flex-col gap-4">
              <Card variant="flat" className="p-5 bg-brand-xlight/40 border-brand-light/20 flex flex-col gap-3">
                <div className="flex items-center gap-2">
                  <Info className="w-4 h-4 text-brand-primary" />
                  <h3 className="font-display font-bold text-sm text-gray-900">Cara Penggunaan</h3>
                </div>
                <div className="flex flex-col gap-2.5">
                  {[
                    { n: '1', text: 'Pilih metode unggah file atau tempel teks langsung.' },
                    { n: '2', text: 'Pilih file .PDF, .DOCX, atau .TXT (maks. 5 MB).' },
                    { n: '3', text: 'Klik "Periksa dengan AI" untuk memulai analisis.' },
                    { n: '4', text: 'Hasil evaluasi akan ditampilkan dalam hitungan detik.' },
                  ].map((step) => (
                    <div key={step.n} className="flex gap-2.5 items-start">
                      <span className="font-display font-bold text-xs text-brand-primary w-4 flex-shrink-0">{step.n}.</span>
                      <p className="font-body text-xs text-gray-700 leading-relaxed">{step.text}</p>
                    </div>
                  ))}
                </div>
              </Card>

              <Card variant="flat" className="p-4 bg-white border-gray-200 flex flex-col gap-2.5">
                <h3 className="font-display font-bold text-xs text-gray-900">Format yang Didukung</h3>
                <div className="flex flex-col gap-2">
                  {[
                    { ext: '.PDF', desc: 'Dokumen PDF hasil scan atau digital' },
                    { ext: '.DOCX', desc: 'Dokumen Microsoft Word' },
                    { ext: '.TXT', desc: 'File teks biasa (plain text)' },
                  ].map((f) => (
                    <div key={f.ext} className="flex items-center gap-2.5">
                      <Badge variant="neutral" className="font-mono !text-[9px] !px-2 flex-shrink-0">{f.ext}</Badge>
                      <span className="text-xs text-gray-600 font-body">{f.desc}</span>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Disclaimer */}
              <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg">
                <p className="text-xs text-amber-800 font-body leading-relaxed">
                  ⚠️ <strong>Disclaimer:</strong> AI Mentor VerbaAI menganalisis tata bahasa, ejaan baku, dan efektivitas tulisan secara edukatif tanpa menulis ulang karya Anda.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Toast message={toastMessage} type={toastType} isOpen={toastOpen} onClose={() => setToastOpen(false)} />
    </div>
  );
};
