import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '../store/useAppStore';
import { Button, Card, Badge, ScoreRing, ProgressBar } from '../components/atoms';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, AlertCircle, CheckCircle } from 'lucide-react';

export const Results: React.FC = () => {
  const navigate = useNavigate();
  const { session } = useAppStore();
  const [activeTab, setActiveTab] = useState<'ringkasan' | 'saran' | 'perbaikan'>('ringkasan');
  const [showXpGain, setShowXpGain] = useState(false);
  const [expandedCorrectionIdx, setExpandedCorrectionIdx] = useState<number | null>(null);

  useEffect(() => {
    if (!session || !session.evaluation) {
      navigate('/dashboard');
      return;
    }
    setShowXpGain(true);
    const timer = setTimeout(() => setShowXpGain(false), 2500);
    return () => clearTimeout(timer);
  }, [session, navigate]);

  if (!session || !session.evaluation) return null;
  const evalData = session.evaluation;

  const getPraiseTagline = (score: number) => {
    if (score >= 80) return 'Luar biasa! Tulisan Anda terstruktur dengan sangat baik dan memiliki diksi yang matang. 🌟';
    if (score >= 60) return 'Bagus! Tulisan Anda mudah dipahami, namun masih perlu perbaikan kecil pada ejaan dan kata baku. 👍';
    return 'Tulisan Anda memiliki gagasan menarik, mari tingkatkan kualitas penggunaan ejaan dan tata bahasanya! 💪';
  };

  const aspects = [
    { label: 'Kata Baku & Diksi', value: evalData.scores.kata_baku },
    { label: 'Ejaan & Tanda Baca', value: evalData.scores.ejaan },
    { label: 'Struktur Kalimat', value: evalData.scores.struktur },
    { label: 'Pengembangan Ide', value: evalData.scores.ide },
    { label: 'Kohesi & Koherensi', value: evalData.scores.kohesi },
    { label: 'Keterbacaan', value: evalData.scores.keterbacaan },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Floating XP Gain Popup */}
      <AnimatePresence>
        {showXpGain && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -40, scale: 0.7 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="fixed top-24 left-1/2 -translate-x-1/2 z-50 bg-xp text-gray-900 font-display font-extrabold text-sm px-5 py-2.5 rounded-full shadow-xl border border-white/80 flex items-center gap-2"
          >
            <span>🔥</span>
            <span>+{session.xpEarned} XP Didapatkan!</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Page Title Bar ── */}
      <div className="max-w-screen-xl mx-auto px-6 pt-10 w-full">
        <div>
          <h1 className="font-display font-extrabold text-2xl text-gray-900">Hasil Koreksi AI</h1>
          <p className="font-body text-sm text-gray-500 mt-1">Mode: <span className="font-semibold text-brand-primary bg-brand-xlight px-2 py-0.5 rounded-full text-xs inline-block">{session.mode?.replace('_', ' ')}</span></p>
        </div>
      </div>

      {/* ── Desktop Split Layout ── */}
      <div className="flex-1 max-w-screen-xl mx-auto px-6 py-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">

          {/* ── LEFT COLUMN: Score + Aspects ── */}
          <div className="lg:col-span-1 flex flex-col gap-5">
            {/* Score ring card */}
            <Card variant="flat" className="p-8 flex flex-col items-center gap-5 bg-white text-center shadow-sm">
              <ScoreRing score={evalData.overall_score} size={130} />
              <div className="flex flex-col gap-1.5 px-2">
                <h3 className="font-display font-bold text-sm text-gray-900">
                  Evaluasi Keseluruhan
                </h3>
                <p className="font-body text-xs text-gray-600 leading-relaxed">
                  {getPraiseTagline(evalData.overall_score)}
                </p>
              </div>
              {/* XP Earned badge */}
              <div className="bg-xp/10 border border-xp/20 rounded-full px-4 py-1.5">
                <span className="font-display font-bold text-sm text-amber-600">
                  🔥 +{session.xpEarned} XP Didapatkan
                </span>
              </div>
            </Card>

            {/* Aspects progress bars */}
            <Card variant="flat" className="p-5 bg-white flex flex-col gap-4 shadow-sm">
              <h3 className="font-display font-bold text-sm text-gray-900 border-b border-gray-100 pb-2">
                Aspek Penilaian
              </h3>
              <div className="flex flex-col gap-4">
                {aspects.map((aspect, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.07, duration: 0.35 }}
                    className="flex flex-col gap-1.5"
                  >
                    <div className="flex justify-between items-center text-[10px] font-display font-bold text-gray-900">
                      <span>{aspect.label}</span>
                      <span className="font-mono">{aspect.value}/100</span>
                    </div>
                    <ProgressBar
                      value={aspect.value}
                      color={
                        aspect.value < 60
                          ? 'bg-danger'
                          : aspect.value < 80
                          ? 'bg-warning'
                          : 'bg-success'
                      }
                    />
                  </motion.div>
                ))}
              </div>
            </Card>
          </div>

          {/* ── RIGHT COLUMN: Tabs + Content ── */}
          <div className="lg:col-span-2 flex flex-col gap-0 bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
            {/* Tab bar */}
            <div className="border-b border-gray-100 flex relative bg-white">
              {(['ringkasan', 'saran', 'perbaikan'] as const).map((tab) => {
                const isActive = activeTab === tab;
                return (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`flex-1 py-3.5 text-xs font-display font-bold relative focus:outline-none uppercase tracking-wider transition-colors ${
                      isActive ? 'text-brand-primary' : 'text-gray-400 hover:text-gray-600'
                    }`}
                  >
                    {tab}
                    {isActive && (
                      <motion.div
                        layoutId="tabUnderlineResults"
                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-primary mx-6"
                        transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Tab content */}
            <div className="p-6 flex flex-col gap-5 overflow-y-auto" style={{ maxHeight: 'calc(100vh - 260px)' }}>
              {/* RINGKASAN */}
              {activeTab === 'ringkasan' && (
                <div className="flex flex-col gap-4">
                  <div className="bg-gray-50 rounded-lg p-5">
                    <h3 className="font-display font-extrabold text-sm text-gray-900 mb-3">
                      Ringkasan Evaluasi
                    </h3>
                    <p className="font-body text-sm text-gray-700 leading-relaxed">
                      {getPraiseTagline(evalData.overall_score)}
                    </p>
                  </div>

                  {/* Quick stats row */}
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { label: 'Skor Total', value: `${evalData.overall_score}/100`, color: 'text-brand-primary' },
                      { label: 'Aspek Terbaik', value: aspects.reduce((a, b) => (a.value > b.value ? a : b)).label.split(' ')[0], color: 'text-success' },
                      { label: 'Perlu Perbaikan', value: aspects.filter((a) => a.value < 70).length + ' aspek', color: 'text-warning' },
                    ].map((stat, i) => (
                      <div key={i} className="bg-gray-50 rounded-lg p-4 text-center border border-gray-100">
                        <p className={`font-display font-extrabold text-base ${stat.color}`}>{stat.value}</p>
                        <p className="text-[10px] text-gray-500 font-semibold mt-1 uppercase tracking-wider">{stat.label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* SARAN */}
              {activeTab === 'saran' && (
                <div className="flex flex-col gap-4">
                  <Card variant="flat" className="p-4 bg-success-light border-success/20">
                    <h3 className="font-display font-bold text-xs text-success flex items-center gap-1.5 mb-2.5">
                      <CheckCircle className="w-4 h-4" /> Kelebihan Tulisan
                    </h3>
                    <ul className="flex flex-col gap-2">
                      {evalData.kelebihan.map((kel, idx) => (
                        <li key={idx} className="font-body text-xs text-gray-700 leading-relaxed flex items-start gap-2">
                          <span className="text-success mt-0.5 font-bold">✓</span>
                          <span>{kel}</span>
                        </li>
                      ))}
                    </ul>
                  </Card>

                  <Card variant="flat" className="p-5 bg-white flex flex-col gap-3">
                    <h3 className="font-display font-bold text-xs text-gray-900 border-b border-gray-100 pb-2 flex items-center gap-1.5">
                      <AlertCircle className="w-4 h-4 text-warning" /> Saran Perbaikan AI
                    </h3>
                    {evalData.perbaikan.length > 0 ? (
                      <div className="flex flex-col gap-4 mt-1">
                        {evalData.perbaikan.map((item, idx) => (
                          <div key={idx} className="flex flex-col gap-1 border-l-2 border-brand-light/40 pl-3.5 py-0.5">
                            <div className="flex items-center gap-2">
                              <Badge variant="info" className="!text-[9px] !px-1.5 font-bold uppercase">
                                {item.aspek}
                              </Badge>
                            </div>
                            <h4 className="font-display font-semibold text-xs text-gray-900 mt-0.5">{item.masalah}</h4>
                            <p className="font-body text-[11px] text-gray-600 leading-relaxed">{item.saran}</p>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-xs text-gray-600 font-body py-2">Tidak ada saran khusus. Tulisan Anda sudah sangat baik!</p>
                    )}
                  </Card>

                  <Card variant="flat" className="p-4 bg-white flex flex-col gap-3">
                    <h4 className="font-display font-bold text-xs text-gray-900">Rekomendasi Latihan Selanjutnya</h4>
                    <div className="flex flex-col gap-2">
                      {evalData.rekomendasi_latihan.map((latihan, idx) => (
                        <Card
                          key={idx}
                          variant="interactive"
                          onClick={() => navigate('/mode-select')}
                          className="p-3.5 flex justify-between items-center bg-gray-50 border-gray-200"
                        >
                          <span className="font-display font-semibold text-xs text-gray-900">{latihan}</span>
                          <ArrowRight className="w-4 h-4 text-brand-primary" />
                        </Card>
                      ))}
                    </div>
                  </Card>
                </div>
              )}

              {/* PERBAIKAN */}
              {activeTab === 'perbaikan' && (
                <div className="flex flex-col gap-4">
                  <h3 className="font-display font-bold text-xs text-gray-900">
                    Koreksi Kata & Diksi ({evalData.perbaikan.length} aspek ditemukan)
                  </h3>
                  {evalData.perbaikan.length > 0 ? (
                    <div className="flex flex-col gap-3">
                      {evalData.perbaikan.map((item, idx) => {
                        const isExpanded = expandedCorrectionIdx === idx;
                        return (
                          <Card
                            key={idx}
                            variant="flat"
                            className="p-4 bg-white border-gray-200 flex flex-col gap-2.5"
                          >
                            <div
                              onClick={() => setExpandedCorrectionIdx(isExpanded ? null : idx)}
                              className="flex items-center justify-between cursor-pointer"
                            >
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="line-through text-danger font-body text-xs font-semibold bg-danger-light px-2 py-0.5 rounded-sm">
                                  {item.contoh_salah}
                                </span>
                                <ArrowRight className="w-4 h-4 text-gray-400" />
                                <span className="text-success font-body text-xs font-semibold bg-success-light px-2 py-0.5 rounded-sm">
                                  {item.contoh_benar}
                                </span>
                              </div>
                              <Badge variant="neutral" className="!text-[9px] flex-shrink-0 ml-2">Detail</Badge>
                            </div>
                            {isExpanded && (
                              <div className="mt-2 pt-3 border-t border-gray-100 flex flex-col gap-2">
                                <div>
                                  <span className="text-[9px] font-display font-semibold uppercase tracking-wider text-gray-400">Aspek</span>
                                  <p className="text-xs text-gray-900 font-semibold font-display mt-0.5">{item.aspek}</p>
                                </div>
                                <div>
                                  <span className="text-[9px] font-display font-semibold uppercase tracking-wider text-gray-400">Alasan & Saran</span>
                                  <p className="text-[11px] text-gray-600 font-body leading-relaxed mt-0.5">{item.saran}</p>
                                </div>
                              </div>
                            )}
                          </Card>
                        );
                      })}
                    </div>
                  ) : (
                    <Card variant="flat" className="p-10 text-center bg-white flex flex-col items-center gap-3">
                      <CheckCircle className="w-12 h-12 text-success" />
                      <h4 className="font-display font-bold text-sm text-gray-900">Hebat! Tidak ada kesalahan ejaan terdeteksi</h4>
                      <p className="font-body text-xs text-gray-600 max-w-sm">
                        Semua kata yang Anda ketik telah sesuai dengan pedoman ejaan baku Bahasa Indonesia.
                      </p>
                    </Card>
                  )}
                </div>
              )}
            </div>

            {/* ── Inline Footer Controls (not fixed) ── */}
            <div className="border-t border-gray-100 bg-white px-6 py-4 flex items-center gap-3">
              <Button variant="secondary" onClick={() => navigate('/editor')} className="flex-1 text-center">
                ← Coba Tulis Lagi
              </Button>
              <Button variant="primary" onClick={() => navigate('/detail-saran')} className="flex-1 text-center">
                Lihat Detail Perbaikan →
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
