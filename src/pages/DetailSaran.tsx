import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '../store/useAppStore';
import { Button, Card, Badge } from '../components/atoms';
import { motion } from 'framer-motion';
import { CheckCircle2, AlertCircle, ChevronDown, ChevronUp, RefreshCw } from 'lucide-react';

export const DetailSaran: React.FC = () => {
  const navigate = useNavigate();
  const { session, resetSession } = useAppStore();
  const [subTab, setSubTab] = useState<'analisis' | 'koreksi'>('analisis');
  const [expandedAspek, setExpandedAspek] = useState<string | null>(null);

  if (!session || !session.evaluation) {
    return (
      <div className="min-h-full bg-gray-50 flex items-center justify-center p-10 text-center">
        <div className="flex flex-col gap-4 max-w-sm">
          <AlertCircle className="w-14 h-14 text-gray-300 mx-auto" />
          <h2 className="font-display font-extrabold text-base text-gray-900">Tidak Ada Data Sesi</h2>
          <p className="font-body text-sm text-gray-600">Silakan lakukan evaluasi tulisan terlebih dahulu.</p>
          <Button onClick={() => navigate('/dashboard')}>Kembali ke Beranda</Button>
        </div>
      </div>
    );
  }

  const evalData = session.evaluation;

  const aspekDetails = [
    {
      id: 'kata_baku',
      name: 'Kata Baku & Diksi',
      score: evalData.scores.kata_baku,
      masalah: evalData.scores.kata_baku < 80 ? 'Terdapat penggunaan kata non-formal atau serapan daerah.' : 'Sangat baik. Kosakata baku dan formal.',
      saran: 'Dalam menulis karya ilmiah atau esai resmi, pilihlah kosakata baku sesuai KBBI. Hindari istilah percakapan sehari-hari.',
    },
    {
      id: 'ejaan',
      name: 'Ejaan & Tanda Baca',
      score: evalData.scores.ejaan,
      masalah: evalData.scores.ejaan < 80 ? 'Ada kesalahan penggunaan tanda koma atau penulisan imbuhan.' : 'Sangat baik. Tanda baca tepat.',
      saran: 'Koreksi penulisan awalan "di-" sebagai penunjuk tempat (dipisah) dan awalan kerja pasif "di-" (digabung). Gunakan koma sebelum kata hubung pertentangan seperti "tetapi".',
    },
    {
      id: 'struktur',
      name: 'Struktur Kalimat',
      score: evalData.scores.struktur,
      masalah: 'Periksa keefektifan pola kalimat Subjek-Predikat-Objek-Keterangan.',
      saran: 'Pastikan kalimat Anda tidak terlalu panjang (idealnya di bawah 25 kata per kalimat) agar subjek kalimat tetap jelas dan mudah dipahami.',
    },
    {
      id: 'ide',
      name: 'Pengembangan Ide',
      score: evalData.scores.ide,
      masalah: 'Kelengkapan gagasan pendukung topik bahasan.',
      saran: 'Setiap paragraf sebaiknya hanya memiliki satu ide pokok utama yang diikuti dengan 2-3 kalimat penjelas yang relevan.',
    },
  ];

  const handleCobaLagi = () => {
    resetSession();
    navigate('/mode-select');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* ── Main Content Area ── */}
      <div className="flex-1 px-6 md:px-10 py-10">
        <div className="max-w-screen-xl mx-auto w-full flex flex-col gap-6">
          {/* Page title */}
          <div>
            <h1 className="font-display font-extrabold text-2xl text-gray-900">Detail Saran AI</h1>
            <p className="font-body text-sm text-gray-500 mt-1">Analisis mendalam per aspek dan koreksi kalimat</p>
          </div>

          {/* Sub-tab pills */}
          <div className="flex gap-2">
            <button
              onClick={() => setSubTab('analisis')}
              className={`px-5 py-2 rounded-full text-sm font-display font-bold transition-all ${
                subTab === 'analisis'
                  ? 'bg-brand-primary text-white shadow-md'
                  : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
              }`}
            >
              Analisis Aspek
            </button>
            <button
              onClick={() => setSubTab('koreksi')}
              className={`px-5 py-2 rounded-full text-sm font-display font-bold transition-all ${
                subTab === 'koreksi'
                  ? 'bg-brand-primary text-white shadow-md'
                  : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
              }`}
            >
              Koreksi Kalimat
            </button>
          </div>

          {/* ── ANALISIS TAB ── */}
          {subTab === 'analisis' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {aspekDetails.map((aspek) => {
                const isExpanded = expandedAspek === aspek.id;
                const scoreColor =
                  aspek.score >= 80 ? 'text-success' : aspek.score >= 60 ? 'text-warning' : 'text-danger';

                return (
                  <Card
                    key={aspek.id}
                    variant="flat"
                    className="p-5 bg-white border-gray-200 flex flex-col gap-3 shadow-sm"
                  >
                    {/* Header row */}
                    <div
                      onClick={() => setExpandedAspek(isExpanded ? null : aspek.id)}
                      className="flex justify-between items-start cursor-pointer"
                    >
                      <div>
                        <h3 className="font-display font-bold text-sm text-gray-900">{aspek.name}</h3>
                        <div className="flex items-center gap-2 mt-1">
                          <span className={`font-display font-extrabold text-2xl ${scoreColor}`}>
                            {aspek.score}
                          </span>
                          <span className="text-xs text-gray-400 font-body">/100</span>
                        </div>
                      </div>
                      <button className="p-1 text-gray-400 hover:text-gray-600 mt-1">
                        {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                      </button>
                    </div>

                    {/* Score bar */}
                    <div className="w-full bg-gray-100 rounded-full h-1.5">
                      <div
                        className={`h-1.5 rounded-full transition-all duration-500 ${
                          aspek.score >= 80 ? 'bg-success' : aspek.score >= 60 ? 'bg-warning' : 'bg-danger'
                        }`}
                        style={{ width: `${aspek.score}%` }}
                      />
                    </div>

                    {/* Expanded content */}
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="border-t border-gray-100 pt-3 mt-1 flex flex-col gap-3"
                      >
                        <div className="bg-gray-50 rounded-md p-3">
                          <span className="text-[9px] font-display font-bold uppercase tracking-wider text-gray-400 block mb-1">
                            Catatan AI
                          </span>
                          <p className="text-xs text-gray-700 font-body leading-relaxed">{aspek.masalah}</p>
                        </div>
                        <div className="bg-brand-xlight/40 border border-brand-light/20 rounded-md p-3">
                          <span className="text-[9px] font-display font-bold uppercase tracking-wider text-brand-primary block mb-1">
                            Saran Pembelajaran
                          </span>
                          <p className="text-xs text-gray-700 font-body leading-relaxed">{aspek.saran}</p>
                        </div>
                      </motion.div>
                    )}
                  </Card>
                );
              })}
            </div>
          )}

          {/* ── KOREKSI TAB ── */}
          {subTab === 'koreksi' && (
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-2">
                <h3 className="font-display font-bold text-sm text-gray-900">
                  Analisis Konteks Kalimat
                </h3>
                <Badge variant="neutral" className="font-mono">
                  {evalData.perbaikan.length} kesalahan
                </Badge>
              </div>

              {evalData.perbaikan.length > 0 ? (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  {evalData.perbaikan.map((item, idx) => (
                    <Card key={idx} variant="flat" className="p-5 bg-white border-gray-200 flex flex-col gap-4 shadow-sm">
                      <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                        <Badge variant="danger" className="!text-[9px] !px-2 font-bold uppercase">
                          {item.aspek}
                        </Badge>
                        <span className="text-[10px] text-gray-500 font-display font-semibold">Saran #{idx + 1}</span>
                      </div>

                      {/* Side-by-side comparison on wide cards */}
                      <div className="grid grid-cols-1 gap-2.5">
                        <div className="bg-danger-light/30 border border-danger/10 p-3 rounded-md">
                          <span className="text-[9px] font-display font-bold uppercase tracking-wider text-danger block mb-1.5">
                            ✗ Kalimat Asli Anda:
                          </span>
                          <p className="font-body text-xs text-gray-900 leading-relaxed">
                            "... salah satu contoh{' '}
                            <span className="text-danger font-bold underline decoration-danger bg-danger-light/60 px-1 rounded-sm">
                              {item.contoh_salah}
                            </span>{' '}
                            yang nyata ..."
                          </p>
                        </div>
                        <div className="bg-success-light/30 border border-success/10 p-3 rounded-md">
                          <span className="text-[9px] font-display font-bold uppercase tracking-wider text-success block mb-1.5">
                            ✓ Koreksi AI Mentor:
                          </span>
                          <p className="font-body text-xs text-gray-900 leading-relaxed">
                            "... salah satu contoh{' '}
                            <span className="text-success font-bold bg-success-light px-1 rounded-sm">
                              {item.contoh_benar}
                            </span>{' '}
                            yang nyata ..."
                          </p>
                        </div>
                      </div>

                      <div className="bg-gray-50 rounded-md p-3 text-[11px] text-gray-600 leading-relaxed font-body">
                        <strong className="text-gray-900 font-display">Penjelasan AI:</strong> {item.saran}
                      </div>
                    </Card>
                  ))}
                </div>
              ) : (
                <Card variant="flat" className="p-12 text-center bg-white flex flex-col items-center gap-3">
                  <CheckCircle2 className="w-14 h-14 text-success" />
                  <h4 className="font-display font-bold text-base text-gray-900">Luar Biasa!</h4>
                  <p className="font-body text-sm text-gray-600 max-w-md">
                    Semua kalimat ditulis secara efektif dan memenuhi standar akademik formal.
                  </p>
                </Card>
              )}
            </div>
          )}

          {/* ── Inline Footer Controls ── */}
          <div className="bg-white border border-gray-200 rounded-lg px-6 py-4 flex items-center gap-3 mt-2">
            <Button
              variant="ghost"
              onClick={handleCobaLagi}
              className="flex-1 text-center border border-gray-200 text-gray-600"
            >
              <RefreshCw className="w-4 h-4 mr-1.5" />
              <span>Coba Tulis Lagi</span>
            </Button>
            <Button
              variant="primary"
              onClick={() => navigate('/mode-select')}
              className="flex-1 text-center"
            >
              Latihan Selanjutnya →
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
