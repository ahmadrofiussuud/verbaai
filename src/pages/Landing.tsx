import React, { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import {
  Sparkles, CheckCircle, ArrowRight, Star, Zap, BookOpen,
  PenTool, Target, TrendingUp, Users, Award,
  ChevronRight, Play, FileText, MessageSquare, BarChart3,
  CheckSquare, Flame
} from 'lucide-react';

// ─── Animation Helpers ─────────────────────────────────────────────────────────
const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' as const } },
};
const stagger = (delay = 0.1) => ({
  hidden: {},
  show: { transition: { staggerChildren: delay } },
});

const InViewSection: React.FC<{ children: React.ReactNode; className?: string; delay?: number }> = ({
  children, className = '', delay = 0,
}) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? 'show' : 'hidden'}
      variants={fadeUp}
      transition={{ delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

// ─── Landing Page ──────────────────────────────────────────────────────────────
export const Landing: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white overflow-x-hidden font-body">

      {/* ═══════════════════════════════════════════════════
          HERO SECTION
      ═══════════════════════════════════════════════════ */}
      <section className="relative bg-gradient-to-br from-slate-50 via-brand-xlight/40 to-white overflow-hidden">
        {/* Decorative blobs */}
        <div className="absolute -top-40 -right-40 w-[500px] h-[500px] bg-brand-primary/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 -left-20 w-[400px] h-[400px] bg-indigo-100/60 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-screen-xl mx-auto px-6 pt-20 pb-24 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Copy */}
          <motion.div
            variants={stagger(0.1)}
            initial="hidden"
            animate="show"
            className="flex flex-col gap-6"
          >
            {/* Badge */}
            <motion.div variants={fadeUp}>
              <span className="inline-flex items-center gap-2 bg-brand-primary/10 border border-brand-primary/20 text-brand-primary text-xs font-display font-bold px-4 py-2 rounded-full">
                <Sparkles className="w-3.5 h-3.5" />
                AI Mentor Penulisan #1 untuk Mahasiswa Indonesia
              </span>
            </motion.div>

            {/* Headline */}
            <motion.div variants={fadeUp}>
              <h1 className="font-display font-extrabold text-5xl md:text-6xl text-gray-900 leading-[1.1] tracking-tight">
                Tulis Lebih{' '}
                <span className="relative">
                  <span className="text-brand-primary">Percaya Diri</span>
                  <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 300 12" fill="none">
                    <path d="M2 9C60 3 180 3 298 9" stroke="#6C5CE7" strokeWidth="3" strokeLinecap="round" opacity="0.4" />
                  </svg>
                </span>
                {' '}dengan Bantuan AI
              </h1>
            </motion.div>

            {/* Subtext */}
            <motion.p variants={fadeUp} className="text-gray-600 text-lg leading-relaxed max-w-lg">
              VerbaAI membantu mahasiswa menulis esai, artikel, dan laporan Bahasa Indonesia yang baik dan benar — dengan evaluasi AI instan berdasarkan <strong className="text-gray-900">6 dimensi penilaian akademik</strong>.
            </motion.p>

            {/* CTAs */}
            <motion.div variants={fadeUp} className="flex flex-wrap gap-3 mt-2">
              <button
                onClick={() => navigate('/onboarding')}
                className="group flex items-center gap-2 bg-brand-primary hover:bg-brand-dark text-white font-display font-bold px-7 py-3.5 rounded-full shadow-lg hover:shadow-brand-primary/30 transition-all duration-200 hover:scale-[1.03]"
              >
                Mulai Gratis Sekarang
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={() => navigate('/dashboard')}
                className="flex items-center gap-2 bg-white border border-gray-200 text-gray-700 font-display font-bold px-7 py-3.5 rounded-full hover:border-brand-primary hover:text-brand-primary transition-all duration-200 shadow-sm"
              >
                <Play className="w-4 h-4" />
                Lihat Demo
              </button>
            </motion.div>

            {/* Social proof */}
            <motion.div variants={fadeUp} className="flex items-center gap-4 pt-2">
              <div className="flex -space-x-2">
                {['M', 'S', 'A', 'R'].map((initial, i) => (
                  <div
                    key={i}
                    className="w-8 h-8 rounded-full border-2 border-white flex items-center justify-center text-white font-bold text-xs shadow-sm"
                    style={{ background: ['#6C5CE7', '#00B894', '#0984E3', '#E17055'][i] }}
                  >
                    {initial}
                  </div>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  ))}
                  <span className="text-xs font-bold text-gray-900 ml-1">4.9</span>
                </div>
                <p className="text-xs text-gray-500 mt-0.5">Dipercaya <strong className="text-gray-800">+5.000</strong> mahasiswa aktif</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right: App UI Mockup */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.4, 0, 0.2, 1] }}
            className="relative flex justify-center lg:justify-end"
          >
            {/* Main app card mockup */}
            <div className="relative w-full max-w-[480px]">
              {/* App window shadow */}
              <div className="absolute inset-0 bg-brand-primary/10 rounded-3xl blur-2xl scale-95 translate-y-4" />

              {/* Main card */}
              <div className="relative bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden">
                {/* Window bar */}
                <div className="bg-gray-50 border-b border-gray-100 px-4 py-3 flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-400" />
                  <div className="w-3 h-3 rounded-full bg-amber-400" />
                  <div className="w-3 h-3 rounded-full bg-green-400" />
                  <div className="flex-1 mx-4 bg-white border border-gray-200 rounded-md px-3 py-1 text-[10px] text-gray-400 font-mono">
                    verbaai.app/editor
                  </div>
                </div>

                {/* Editor preview */}
                <div className="p-5">
                  {/* Top bar */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <div className="bg-brand-primary/10 px-2.5 py-1 rounded-full">
                        <span className="text-[10px] text-brand-primary font-bold">ESAI ILMIAH</span>
                      </div>
                      <span className="text-[10px] text-gray-400">• Lembar Kerja</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <div className="w-1.5 h-1.5 bg-green-400 rounded-full" />
                      <span className="text-[10px] text-gray-400">Tersimpan</span>
                    </div>
                  </div>

                  {/* Fake text area */}
                  <div className="bg-gray-50 rounded-lg p-4 text-xs text-gray-600 leading-[1.9] font-body min-h-[130px] border border-gray-100">
                    <span className="text-gray-900 font-medium">Dampak Integrasi Kecerdasan Buatan</span> terhadap integritas akademik mahasiswa telah menjadi isu yang
                    {' '}<span className="bg-yellow-100 text-yellow-800 px-0.5 rounded">semakin</span> krusial. Dalam era digital ini, penggunaan teknologi AI dalam proses pembelajaran...
                    <span className="inline-block w-0.5 h-3.5 bg-brand-primary ml-0.5 animate-pulse" />
                  </div>

                  {/* Stats row */}
                  <div className="flex items-center gap-3 mt-3">
                    <span className="text-[11px] font-bold text-success">342 kata</span>
                    <span className="text-gray-200">|</span>
                    <span className="text-[11px] text-gray-400">1.847 karakter</span>
                    <div className="flex-1" />
                    <button className="flex items-center gap-1.5 bg-brand-primary text-white text-[11px] font-bold px-3 py-1.5 rounded-full shadow-sm">
                      <Sparkles className="w-3 h-3" />
                      Periksa AI
                    </button>
                  </div>
                </div>

                {/* Score preview strip */}
                <div className="border-t border-gray-100 bg-gradient-to-r from-brand-xlight/50 to-white p-4">
                  <div className="flex items-center justify-between mb-2.5">
                    <span className="text-[10px] font-display font-bold text-gray-700 uppercase tracking-wider">Evaluasi AI</span>
                    <span className="text-brand-primary font-display font-extrabold text-base">84/100</span>
                  </div>
                  <div className="grid grid-cols-3 gap-1.5">
                    {[
                      { label: 'Kata Baku', score: 90 },
                      { label: 'Ejaan', score: 82 },
                      { label: 'Struktur', score: 79 },
                    ].map((s) => (
                      <div key={s.label}>
                        <div className="flex justify-between text-[9px] text-gray-500 mb-1">
                          <span>{s.label}</span>
                          <span className="font-bold">{s.score}</span>
                        </div>
                        <div className="h-1 bg-gray-100 rounded-full">
                          <div className="h-1 bg-brand-primary rounded-full" style={{ width: `${s.score}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Floating badges */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-5 -left-8 bg-white rounded-xl shadow-lg border border-gray-100 px-3.5 py-2.5 flex items-center gap-2.5"
              >
                <div className="w-7 h-7 bg-green-100 rounded-lg flex items-center justify-center">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                </div>
                <div>
                  <p className="text-[10px] font-display font-bold text-gray-900">Kata Baku Terkoreksi</p>
                  <p className="text-[9px] text-gray-500">12 perbaikan ditemukan</p>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                className="absolute -bottom-4 -right-6 bg-white rounded-xl shadow-lg border border-gray-100 px-3.5 py-2.5 flex items-center gap-2.5"
              >
                <div className="w-7 h-7 bg-amber-100 rounded-lg flex items-center justify-center">
                  <Zap className="w-4 h-4 text-amber-600" />
                </div>
                <div>
                  <p className="text-[10px] font-display font-bold text-gray-900">+35 XP Didapatkan!</p>
                  <p className="text-[9px] text-gray-500">Level 3 → Level 4</p>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                className="absolute top-1/3 -right-10 bg-white rounded-xl shadow-lg border border-gray-100 px-3.5 py-2.5 flex items-center gap-2"
              >
                <div className="w-7 h-7 bg-purple-100 rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-4 h-4 text-purple-600" />
                </div>
                <div>
                  <p className="text-[10px] font-display font-bold text-gray-900">Skor Meningkat</p>
                  <p className="text-[9px] text-gray-500">72 → 84 ↑</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          STATS BANNER
      ═══════════════════════════════════════════════════ */}
      <section className="bg-brand-primary">
        <div className="max-w-screen-xl mx-auto px-6 py-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
            {[
              { value: '5.000+', label: 'Mahasiswa Aktif' },
              { value: '98.000+', label: 'Tulisan Dianalisis' },
              { value: '6', label: 'Dimensi Penilaian' },
              { value: '4.9/5', label: 'Rating Pengguna' },
            ].map((stat, i) => (
              <InViewSection key={i} delay={i * 0.1}>
                <p className="font-display font-extrabold text-3xl md:text-4xl text-white">{stat.value}</p>
                <p className="text-white/70 text-sm mt-1 font-body">{stat.label}</p>
              </InViewSection>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          FEATURES: 6 DIMENSI
      ═══════════════════════════════════════════════════ */}
      <section className="py-24 bg-white">
        <div className="max-w-screen-xl mx-auto px-6">
          <InViewSection className="text-center mb-14">
            <span className="text-brand-primary text-sm font-display font-bold uppercase tracking-widest">Fitur Unggulan</span>
            <h2 className="font-display font-extrabold text-4xl text-gray-900 mt-3 leading-tight">
              Evaluasi AI Berdasarkan<br />
              <span className="text-brand-primary">6 Dimensi Akademik</span>
            </h2>
            <p className="text-gray-500 mt-4 max-w-lg mx-auto leading-relaxed">
              Sistem AI kami menilai tulisanmu secara komprehensif sesuai standar penulisan akademik Bahasa Indonesia yang berlaku.
            </p>
          </InViewSection>

          <motion.div
            variants={stagger(0.08)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-60px' }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {[
              {
                icon: <BookOpen className="w-6 h-6" />,
                color: 'bg-violet-100 text-violet-600',
                title: 'Kata Baku & Diksi',
                desc: 'Mendeteksi penggunaan kata non-baku, kosakata tidak formal, dan istilah yang tidak sesuai KBBI.',
              },
              {
                icon: <CheckSquare className="w-6 h-6" />,
                color: 'bg-blue-100 text-blue-600',
                title: 'Ejaan & Tanda Baca',
                desc: 'Memeriksa huruf kapital, koma, titik, tanda hubung, dan imbuhan sesuai pedoman PUEBI terbaru.',
              },
              {
                icon: <PenTool className="w-6 h-6" />,
                color: 'bg-emerald-100 text-emerald-600',
                title: 'Struktur Kalimat',
                desc: 'Menilai keefektifan pola S-P-O-K agar kalimat tidak bertele-tele, rancu, atau ambigu.',
              },
              {
                icon: <Target className="w-6 h-6" />,
                color: 'bg-orange-100 text-orange-600',
                title: 'Pengembangan Ide',
                desc: 'Menilai relevansi pendapat pendukung, kedalaman analisis, dan kelengkapan gagasan akademis.',
              },
              {
                icon: <TrendingUp className="w-6 h-6" />,
                color: 'bg-rose-100 text-rose-600',
                title: 'Kohesi & Koherensi',
                desc: 'Menganalisis kerapian transisi antarkalimat dan keterkaitan logis antar paragraf tulisanmu.',
              },
              {
                icon: <Users className="w-6 h-6" />,
                color: 'bg-cyan-100 text-cyan-600',
                title: 'Keterbacaan',
                desc: 'Mengukur seberapa mudah tulisanmu dipahami oleh pembaca umum secara objektif dan terukur.',
              },
            ].map((f, i) => (
              <motion.div key={i} variants={fadeUp}>
                <div className="p-6 rounded-2xl border border-gray-100 bg-gray-50/50 hover:bg-white hover:shadow-md hover:border-brand-primary/20 transition-all duration-200 group h-full flex flex-col gap-4">
                  <div className={`w-12 h-12 ${f.color} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-200`}>
                    {f.icon}
                  </div>
                  <div>
                    <h3 className="font-display font-extrabold text-base text-gray-900">{f.title}</h3>
                    <p className="text-sm text-gray-500 mt-2 leading-relaxed font-body">{f.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          HOW IT WORKS
      ═══════════════════════════════════════════════════ */}
      <section className="py-24 bg-gradient-to-br from-slate-50 to-brand-xlight/30">
        <div className="max-w-screen-xl mx-auto px-6">
          <InViewSection className="text-center mb-14">
            <span className="text-brand-primary text-sm font-display font-bold uppercase tracking-widest">Cara Kerja</span>
            <h2 className="font-display font-extrabold text-4xl text-gray-900 mt-3">
              Tiga Langkah Mudah
            </h2>
            <p className="text-gray-500 mt-4 max-w-md mx-auto leading-relaxed">
              Dari menulis hingga mendapatkan evaluasi AI lengkap, hanya dalam hitungan menit.
            </p>
          </InViewSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {/* Connector line */}
            <div className="hidden md:block absolute top-14 left-1/4 right-1/4 h-0.5 bg-gradient-to-r from-brand-primary/30 via-brand-primary/60 to-brand-primary/30" />

            {[
              {
                step: '01',
                icon: <FileText className="w-8 h-8 text-brand-primary" />,
                title: 'Pilih Mode & Topik',
                desc: 'Pilih jenis tulisan yang ingin kamu latih — esai, artikel, argumentasi, laporan, atau cerita pendek.',
                color: 'from-brand-primary/10 to-brand-primary/5',
              },
              {
                step: '02',
                icon: <PenTool className="w-8 h-8 text-indigo-600" />,
                title: 'Tulis atau Upload',
                desc: 'Ketik langsung di editor pintar kami, atau upload file PDF/DOCX yang sudah kamu buat sebelumnya.',
                color: 'from-indigo-100/50 to-indigo-50/30',
              },
              {
                step: '03',
                icon: <BarChart3 className="w-8 h-8 text-green-600" />,
                title: 'Terima Evaluasi Instan',
                desc: 'AI Mentor langsung memberikan skor, analisis per aspek, saran perbaikan, dan contoh koreksi nyata.',
                color: 'from-green-100/50 to-green-50/30',
              },
            ].map((step, i) => (
              <InViewSection key={i} delay={i * 0.15}>
                <div className={`relative p-7 rounded-2xl bg-gradient-to-br ${step.color} border border-white shadow-sm flex flex-col gap-5`}>
                  {/* Step number */}
                  <div className="absolute -top-4 left-7 bg-white border border-gray-100 rounded-full px-3 py-1 shadow-sm">
                    <span className="font-display font-extrabold text-xs text-gray-400 tracking-widest">{step.step}</span>
                  </div>

                  <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-sm border border-gray-100 mt-3">
                    {step.icon}
                  </div>

                  <div>
                    <h3 className="font-display font-extrabold text-lg text-gray-900">{step.title}</h3>
                    <p className="text-sm text-gray-500 mt-2 leading-relaxed font-body">{step.desc}</p>
                  </div>
                </div>
              </InViewSection>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          MODE LATIHAN
      ═══════════════════════════════════════════════════ */}
      <section className="py-24 bg-white">
        <div className="max-w-screen-xl mx-auto px-6">
          <InViewSection className="text-center mb-14">
            <span className="text-brand-primary text-sm font-display font-bold uppercase tracking-widest">Mode Latihan</span>
            <h2 className="font-display font-extrabold text-4xl text-gray-900 mt-3">
              Latihan Sesuai Kebutuhanmu
            </h2>
          </InViewSection>

          <motion.div
            variants={stagger(0.08)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-60px' }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4"
          >
            {[
              { icon: <FileText className="w-5 h-5" />, title: 'Esai Ilmiah', badge: 'Akademik', color: 'text-brand-primary bg-brand-xlight' },
              { icon: <MessageSquare className="w-5 h-5" />, title: 'Artikel Opini', badge: 'Jurnalistik', color: 'text-blue-600 bg-blue-50' },
              { icon: <BarChart3 className="w-5 h-5" />, title: 'Teks Argumentasi', badge: 'Kritis', color: 'text-green-600 bg-green-50' },
              { icon: <CheckSquare className="w-5 h-5" />, title: 'Laporan Hasil', badge: 'Metodologis', color: 'text-orange-600 bg-orange-50' },
              { icon: <BookOpen className="w-5 h-5" />, title: 'Cerita Pendek', badge: 'Kreatif', color: 'text-rose-600 bg-rose-50' },
            ].map((mode, i) => (
              <motion.div key={i} variants={fadeUp}>
                <div
                  onClick={() => navigate('/onboarding')}
                  className="group p-5 rounded-xl border border-gray-200 bg-white hover:shadow-lg hover:border-brand-primary/30 hover:-translate-y-1 transition-all duration-200 cursor-pointer flex flex-col items-start gap-4"
                >
                  <div className={`p-2.5 rounded-lg ${mode.color}`}>
                    {mode.icon}
                  </div>
                  <div>
                    <span className={`text-[9px] font-bold uppercase tracking-wider ${mode.color.split(' ')[0]} block mb-1.5`}>
                      {mode.badge}
                    </span>
                    <h3 className="font-display font-extrabold text-sm text-gray-900 leading-tight">{mode.title}</h3>
                  </div>
                  <div className="mt-auto">
                    <span className="text-xs text-brand-primary font-display font-bold flex items-center gap-1 group-hover:gap-2 transition-all">
                      Mulai <ChevronRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          GAMIFICATION
      ═══════════════════════════════════════════════════ */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-screen-xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Visual */}
          <InViewSection>
            <div className="relative">
              <div className="bg-gradient-to-br from-brand-primary to-brand-dark rounded-3xl p-8 text-white relative overflow-hidden">
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/5 rounded-full" />
                <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-white/5 rounded-full" />

                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="bg-white/15 p-2.5 rounded-xl">
                      <Award className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="text-white/70 text-xs">Progress Kamu</p>
                      <p className="font-display font-extrabold text-lg">Level 4 — Penulis Mahir</p>
                    </div>
                  </div>

                  {/* XP Bar */}
                  <div className="mb-6">
                    <div className="flex justify-between text-xs mb-2">
                      <span className="text-white/70">750 XP</span>
                      <span className="text-white/70">1000 XP</span>
                    </div>
                    <div className="h-3 bg-white/20 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: '75%' }}
                        transition={{ duration: 1.2, ease: 'easeOut', delay: 0.3 }}
                        viewport={{ once: true }}
                        className="h-full bg-gradient-to-r from-amber-400 to-yellow-300 rounded-full"
                      />
                    </div>
                    <p className="text-white/60 text-xs mt-1.5">250 XP lagi untuk Level 5</p>
                  </div>

                  {/* Achievement chips */}
                  <div className="flex flex-wrap gap-2">
                    {[
                      { icon: '🔥', label: '7 Hari Streak' },
                      { icon: '✍️', label: '10 Esai' },
                      { icon: '🎯', label: 'Skor 90+' },
                    ].map((badge) => (
                      <div key={badge.label} className="flex items-center gap-1.5 bg-white/15 rounded-full px-3 py-1.5">
                        <span className="text-sm">{badge.icon}</span>
                        <span className="text-xs font-bold text-white">{badge.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Challenge preview */}
              <div className="mt-4 bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
                <div className="flex items-center gap-2 mb-3">
                  <Flame className="w-4 h-4 text-orange-500" />
                  <p className="font-display font-bold text-sm text-gray-900">Tantangan Hari Ini</p>
                  <span className="ml-auto text-[9px] font-bold text-orange-500 bg-orange-50 border border-orange-100 px-2 py-0.5 rounded-full">2/3 Selesai</span>
                </div>
                {[
                  { text: 'Tulis esai minimal 300 kata', xp: 50, done: true },
                  { text: 'Perbaiki 3 kata tidak baku', xp: 30, done: true },
                  { text: 'Baca modul Kata Baku KBBI', xp: 20, done: false },
                ].map((c, i) => (
                  <div key={i} className={`flex items-center gap-3 py-2 ${i < 2 ? 'border-b border-gray-50' : ''}`}>
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${c.done ? 'bg-green-500' : 'border-2 border-gray-200'}`}>
                      {c.done && <CheckCircle className="w-3 h-3 text-white" />}
                    </div>
                    <p className={`text-xs flex-1 ${c.done ? 'line-through text-gray-400' : 'text-gray-700 font-medium'}`}>{c.text}</p>
                    <span className="text-[10px] font-bold text-amber-600 bg-amber-50 px-1.5 py-0.5 rounded-full">+{c.xp} XP</span>
                  </div>
                ))}
              </div>
            </div>
          </InViewSection>

          {/* Right: Copy */}
          <InViewSection className="flex flex-col gap-6">
            <span className="text-brand-primary text-sm font-display font-bold uppercase tracking-widest">Gamifikasi Belajar</span>
            <h2 className="font-display font-extrabold text-4xl text-gray-900 leading-tight">
              Belajar Lebih Menyenangkan dengan <span className="text-brand-primary">Sistem XP & Level</span>
            </h2>
            <p className="text-gray-500 leading-relaxed">
              VerbaAI menggunakan sistem gamifikasi untuk menjaga motivasimu tetap tinggi. Kumpulkan XP, naiki level, selesaikan tantangan harian, dan raih achievement langka!
            </p>
            <div className="flex flex-col gap-4 mt-2">
              {[
                { icon: <Zap className="w-5 h-5 text-amber-500" />, title: 'Sistem XP & Level', desc: 'Dapatkan poin pengalaman setiap kali menyelesaikan evaluasi tulisan.' },
                { icon: <Target className="w-5 h-5 text-brand-primary" />, title: 'Tantangan Harian', desc: 'Misi harian yang reset setiap tengah malam dengan hadiah XP bonus.' },
                { icon: <Award className="w-5 h-5 text-purple-500" />, title: 'Achievement & Badge', desc: 'Kumpulkan lencana prestasi spesial dari konsistensi dan kualitas tulisan.' },
              ].map((f, i) => (
                <div key={i} className="flex gap-4 items-start">
                  <div className="w-10 h-10 bg-gray-50 border border-gray-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    {f.icon}
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-sm text-gray-900">{f.title}</h4>
                    <p className="text-xs text-gray-500 mt-0.5 font-body leading-relaxed">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <button
              onClick={() => navigate('/onboarding')}
              className="group flex items-center gap-2 bg-brand-primary hover:bg-brand-dark text-white font-display font-bold px-7 py-3.5 rounded-full shadow-md w-fit mt-2 transition-all duration-200"
            >
              Mulai Kumpulkan XP
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </InViewSection>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          TESTIMONIALS
      ═══════════════════════════════════════════════════ */}
      <section className="py-24 bg-white">
        <div className="max-w-screen-xl mx-auto px-6">
          <InViewSection className="text-center mb-14">
            <span className="text-brand-primary text-sm font-display font-bold uppercase tracking-widest">Testimoni</span>
            <h2 className="font-display font-extrabold text-4xl text-gray-900 mt-3">
              Kata Mereka Tentang VerbaAI
            </h2>
          </InViewSection>

          <motion.div
            variants={stagger(0.1)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {[
              {
                name: 'Alya Ramadhani',
                role: 'Mahasiswi Hukum, Universitas Gadjah Mada',
                avatar: 'A',
                color: 'from-violet-400 to-purple-600',
                rating: 5,
                text: 'VerbaAI benar-benar membantu saya memperbaiki cara menulis esai hukum. Sebelumnya saya sering salah pakai kata baku, sekarang sudah jauh lebih percaya diri!',
              },
              {
                name: 'Bima Saputra',
                role: 'Mahasiswa Jurnalistik, Universitas Indonesia',
                avatar: 'B',
                color: 'from-blue-400 to-cyan-600',
                rating: 5,
                text: 'Fitur koreksi langsung sangat berguna. Saya bisa langsung lihat mana kalimat yang rancu dan bagaimana cara memperbaikinya. Nggak perlu nunggu dosen koreksi!',
              },
              {
                name: 'Citra Dewi',
                role: 'Mahasiswi Sastra Indonesia, UNY',
                avatar: 'C',
                color: 'from-rose-400 to-pink-600',
                rating: 5,
                text: 'Sistem XP dan tantangan hariannya bikin saya jadi rajin nulis setiap hari. Rasanya kayak main game, tapi sambil belajar bahasa Indonesia yang baik dan benar.',
              },
            ].map((t, i) => (
              <motion.div key={i} variants={fadeUp}>
                <div className="p-6 rounded-2xl border border-gray-100 bg-gray-50/50 hover:bg-white hover:shadow-md transition-all duration-200 h-full flex flex-col gap-4">
                  <div className="flex items-center gap-1">
                    {[...Array(t.rating)].map((_, s) => (
                      <Star key={s} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="text-gray-700 text-sm leading-relaxed font-body flex-1">"{t.text}"</p>
                  <div className="flex items-center gap-3 pt-3 border-t border-gray-100">
                    <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center text-white font-display font-bold text-base flex-shrink-0`}>
                      {t.avatar}
                    </div>
                    <div>
                      <p className="font-display font-bold text-sm text-gray-900">{t.name}</p>
                      <p className="text-[10px] text-gray-500 font-body">{t.role}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          CTA SECTION
      ═══════════════════════════════════════════════════ */}
      <section className="py-24 bg-gradient-to-br from-brand-primary via-[#5a4fcf] to-brand-dark relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(255,255,255,0.08),transparent_60%)]" />
        <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-white/5 rounded-full" />
        <div className="absolute -top-16 -right-16 w-64 h-64 bg-white/5 rounded-full" />

        <div className="max-w-screen-xl mx-auto px-6 text-center relative z-10">
          <InViewSection>
            <div className="max-w-2xl mx-auto flex flex-col items-center gap-6">
              <span className="inline-flex items-center gap-2 bg-white/15 text-white/90 text-xs font-display font-bold px-4 py-2 rounded-full border border-white/20">
                <Sparkles className="w-3.5 h-3.5" />
                Gratis Selamanya untuk Fitur Dasar
              </span>
              <h2 className="font-display font-extrabold text-4xl md:text-5xl text-white leading-tight">
                Siap Menulis Lebih Baik Mulai Hari Ini?
              </h2>
              <p className="text-white/75 text-lg leading-relaxed max-w-lg">
                Bergabunglah dengan ribuan mahasiswa yang sudah meningkatkan kualitas tulisan mereka bersama VerbaAI.
              </p>
              <div className="flex flex-wrap gap-3 justify-center mt-2">
                <button
                  onClick={() => navigate('/onboarding')}
                  className="group flex items-center gap-2 bg-white text-brand-primary font-display font-bold px-8 py-4 rounded-full shadow-xl hover:shadow-2xl hover:scale-[1.04] transition-all duration-200 text-base"
                >
                  Daftar Gratis Sekarang
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
                <button
                  onClick={() => navigate('/dashboard')}
                  className="flex items-center gap-2 bg-white/15 border border-white/30 text-white font-display font-bold px-8 py-4 rounded-full hover:bg-white/25 transition-all duration-200 text-base backdrop-blur-sm"
                >
                  Lihat Demo
                </button>
              </div>
              <p className="text-white/50 text-xs mt-2">Tidak perlu kartu kredit. Mulai dalam 30 detik.</p>
            </div>
          </InViewSection>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          FOOTER
      ═══════════════════════════════════════════════════ */}
      <footer className="bg-gray-900 text-gray-400">
        <div className="max-w-screen-xl mx-auto px-6 py-16">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
            {/* Brand */}
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-brand-primary rounded-lg flex items-center justify-center">
                  <svg viewBox="0 0 100 100" className="w-5 h-5" fill="none">
                    <rect x="25" y="30" width="50" height="50" rx="25" fill="white" />
                    <path d="M25 35L35 20L45 30H55L65 20L75 35" fill="white" />
                    <circle cx="38" cy="45" r="4" fill="#1A1733" />
                    <circle cx="62" cy="45" r="4" fill="#1A1733" />
                    <path d="M47 50L53 50L50 55Z" fill="#FDCB6E" />
                  </svg>
                </div>
                <span className="font-display font-extrabold text-xl text-white">
                  Verba<span className="text-brand-primary">AI</span>
                </span>
              </div>
              <p className="text-sm leading-relaxed max-w-xs text-gray-400 font-body">
                Platform AI Mentor untuk membantu mahasiswa Indonesia menulis lebih baik, lebih percaya diri, dan lebih akademis.
              </p>
              <div className="flex items-center gap-2 mt-5">
                {[
                  { label: 'Gratis', color: 'bg-green-900/50 text-green-400 border-green-800' },
                  { label: 'AI-Powered', color: 'bg-brand-primary/20 text-brand-primary border-brand-primary/30' },
                  { label: 'Bahasa Indonesia', color: 'bg-gray-800 text-gray-400 border-gray-700' },
                ].map((tag) => (
                  <span key={tag.label} className={`text-[10px] font-bold border px-2 py-0.5 rounded-full ${tag.color}`}>
                    {tag.label}
                  </span>
                ))}
              </div>
            </div>

            {/* Links */}
            <div>
              <h4 className="font-display font-bold text-sm text-white mb-4">Produk</h4>
              <ul className="flex flex-col gap-2.5 text-sm font-body">
                {['Fitur Evaluasi AI', 'Mode Latihan', 'Tantangan Harian', 'Sistem Level & XP'].map((l) => (
                  <li key={l}><a href="#" className="hover:text-white transition-colors">{l}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-display font-bold text-sm text-white mb-4">Perusahaan</h4>
              <ul className="flex flex-col gap-2.5 text-sm font-body">
                {['Tentang Kami', 'Blog & Panduan', 'Kebijakan Privasi', 'Syarat & Ketentuan'].map((l) => (
                  <li key={l}><a href="#" className="hover:text-white transition-colors">{l}</a></li>
                ))}
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-xs text-gray-600 font-body">© 2026 VerbaAI. Dibuat dengan ❤️ untuk mahasiswa Indonesia.</p>
            <p className="text-xs text-gray-600 font-body">Powered by Claude AI (Anthropic)</p>
          </div>
        </div>
      </footer>
    </div>
  );
};
