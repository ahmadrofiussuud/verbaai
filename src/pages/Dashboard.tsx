import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '../store/useAppStore';
import { XPBar, Card, Badge, ScoreRing } from '../components/atoms';
import {
  Pencil,
  CheckSquare,
  Book,
  Flame,
  ChevronRight,
  TrendingUp,
  Calendar,
  Sparkles,
  Trophy,
  Target,
  ArrowUpRight,
  BookOpen,
  History,
  User,
  Settings,
  Award,
  GraduationCap,
  FileText,
  Clock,
  ArrowRight
} from 'lucide-react';
import { BarChart, Bar, Cell, ResponsiveContainer, XAxis, YAxis, Tooltip, AreaChart, Area } from 'recharts';
import { motion, AnimatePresence } from 'framer-motion';

// ─── Types ─────────────────────────────────────────────────────────────────────
type DashboardTab = 'home' | 'materi' | 'riwayat' | 'profil';

export const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAppStore();
  const [activeTab, setActiveTab] = useState<DashboardTab>('home');

  const weeklyData = [
    { name: 'Sen', xp: 40 },
    { name: 'Sel', xp: 65 },
    { name: 'Rab', xp: 20 },
    { name: 'Kam', xp: 90 },
    { name: 'Jum', xp: 55 },
    { name: 'Sab', xp: 10 },
    { name: 'Min', xp: 75 },
  ];

  const profileHistoryData = [
    { day: 'Sen', skor: 65 }, { day: 'Sel', skor: 72 }, { day: 'Rab', skor: 70 },
    { day: 'Kam', skor: 82 }, { day: 'Jum', skor: 78 }, { day: 'Sab', skor: 85 }, { day: 'Min', skor: 90 },
  ];

  const SUB_TABS: { id: DashboardTab; label: string; icon: React.ReactNode }[] = [
    { id: 'home', label: 'Beranda', icon: <Sparkles className="w-4 h-4" /> },
    { id: 'materi', label: 'Materi & Modul', icon: <BookOpen className="w-4 h-4" /> },
    { id: 'riwayat', label: 'Riwayat Tulisan', icon: <History className="w-4 h-4" /> },
    { id: 'profil', label: 'Profil Belajar', icon: <User className="w-4 h-4" /> },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* ── Sub-Tab Bar (under the main top nav) ── */}
      <div className="bg-white border-b border-gray-200/80 sticky top-16 z-30">
        <div className="max-w-screen-xl mx-auto px-6">
          <div className="flex gap-2">
            {SUB_TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-5 py-4 text-sm font-display font-bold border-b-2 transition-all relative focus:outline-none ${
                    isActive
                      ? 'border-brand-primary text-brand-primary'
                      : 'border-transparent text-gray-500 hover:text-gray-900 hover:border-gray-200'
                  }`}
                >
                  {tab.icon}
                  <span>{tab.label}</span>
                  {isActive && (
                    <motion.div
                      layoutId="dashboardTabUnderline"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-primary"
                      transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* ── Tab Content ── */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {activeTab === 'home' && <HomeView user={user} weeklyData={weeklyData} navigate={navigate} />}
            {activeTab === 'materi' && <MateriView />}
            {activeTab === 'riwayat' && <RiwayatView />}
            {activeTab === 'profil' && <ProfilView user={user} data={profileHistoryData} />}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// HOME VIEW
// ─────────────────────────────────────────────────────────────────────────────
const HomeView: React.FC<{ user: any; weeklyData: any[]; navigate: (p: string) => void }> = ({
  user, weeklyData, navigate,
}) => {
  const motivationPhrases = [
    'Siap menulis lebih baik hari ini? ✍️',
    'Ingat: Menulis adalah proses, bukan tujuan akhir! 💡',
    'Satu paragraf sehari dapat mengasah kemampuan diksimu! 🚀',
    'Kemampuan komunikasi tertulis membuka pintu masa depanmu! 🎓',
  ];
  const todayPhrase = motivationPhrases[new Date().getDate() % motivationPhrases.length];

  const staggerItem = {
    hidden: { opacity: 0, y: 16 },
    show: { opacity: 1, y: 0 },
  };
  const staggerContainer = {
    hidden: {},
    show: { transition: { staggerChildren: 0.07 } },
  };

  return (
    <div className="max-w-screen-xl mx-auto px-6 py-10 flex flex-col gap-8">

      {/* ── Welcome + XP Hero ── */}
      <motion.div
        variants={staggerContainer} initial="hidden" animate="show"
        className="grid grid-cols-1 lg:grid-cols-3 gap-6"
      >
        {/* Welcome Card (large) */}
        <motion.div variants={staggerItem} className="lg:col-span-2">
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-brand-primary via-[#5a4fcf] to-brand-dark p-8 text-white shadow-lg min-h-[220px] flex flex-col justify-between group">
            {/* Decorative orbs */}
            <div className="absolute -top-16 -right-16 w-56 h-56 bg-white/5 rounded-full" />
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-white/5 rounded-full" />
            <div className="absolute top-1/2 right-24 w-2 h-2 bg-white/30 rounded-full" />
            <div className="absolute top-12 right-48 w-1.5 h-1.5 bg-white/20 rounded-full" />

            <div className="relative z-10">
              <span className="inline-block px-3 py-1 bg-white/15 backdrop-blur-md rounded-full text-[10px] font-display font-extrabold uppercase tracking-wider text-white/90">
                {todayPhrase}
              </span>
              <h1 className="font-display font-extrabold text-3xl mt-4 leading-tight">
                Halo, {user.name || 'Mahasiswa'}! 👋
              </h1>
              <p className="text-white/80 text-sm mt-2 font-body max-w-lg leading-relaxed">
                Mari tingkatkan kemampuan menulis Bahasa Indonesia dengan panduan AI Mentor hari ini.
              </p>
            </div>

            {/* XP Progress & Button placement inline */}
            <div className="relative z-10 mt-6 flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="flex-grow max-w-md">
                <XPBar currentXp={user.xp} nextLevelXp={user.nextLevelXp} level={user.level} className="text-white" />
              </div>
              <button
                onClick={() => navigate('/mode-select')}
                className="flex items-center justify-center gap-2 bg-white text-brand-primary font-display font-bold text-sm px-6 py-3 rounded-full shadow-md hover:shadow-lg hover:scale-105 active:scale-95 transition-all duration-200 self-start md:self-auto"
              >
                <Pencil className="w-4 h-4" />
                Mulai Menulis
              </button>
            </div>
          </div>
        </motion.div>

        {/* Stats Cards column */}
        <motion.div variants={staggerItem} className="grid grid-cols-1 sm:grid-cols-3 lg:flex lg:flex-col gap-4">
          {/* Streak */}
          <div className="bg-gradient-to-br from-orange-400 to-amber-400 rounded-2xl p-5 text-white shadow-sm flex items-center gap-4 relative overflow-hidden group">
            <div className="absolute -right-8 -bottom-8 w-24 h-24 bg-white/10 rounded-full" />
            <div className="bg-white/20 p-3 rounded-xl backdrop-blur-sm z-10">
              <Flame className="w-6 h-6 text-white animate-bounce" />
            </div>
            <div className="z-10">
              <p className="text-white/80 text-xs font-semibold uppercase tracking-wider">Streak Belajar</p>
              <p className="font-display font-extrabold text-2xl leading-none mt-1">4 Hari 🔥</p>
            </div>
          </div>

          {/* Tulisan minggu ini */}
          <Card variant="flat" className="p-5 bg-white border border-gray-200/80 rounded-2xl flex items-center gap-4 relative overflow-hidden group hover:border-brand-primary/20 transition-all">
            <div className="bg-brand-xlight p-3 rounded-xl">
              <Trophy className="w-5 h-5 text-brand-primary" />
            </div>
            <div>
              <p className="text-gray-500 text-xs font-semibold uppercase tracking-wider">Tulisan Diperiksa</p>
              <p className="font-display font-extrabold text-xl text-gray-900 leading-none mt-1">3 Draf</p>
            </div>
          </Card>

          {/* Avg score */}
          <Card variant="flat" className="p-5 bg-white border border-gray-200/80 rounded-2xl flex items-center gap-4 relative overflow-hidden group hover:border-green-200 transition-all">
            <div className="bg-green-50 p-3 rounded-xl">
              <Target className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <p className="text-gray-500 text-xs font-semibold uppercase tracking-wider">Rata-rata Skor</p>
              <p className="font-display font-extrabold text-xl text-gray-900 leading-none mt-1">71 / 100</p>
            </div>
          </Card>
        </motion.div>
      </motion.div>

      {/* ── Quick Action Menu ── */}
      <motion.div variants={staggerContainer} initial="hidden" animate="show">
        <h2 className="font-display font-extrabold text-lg text-gray-900 mb-5">Aktivitas Utama</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            {
              title: 'Tulis Baru',
              desc: 'Asah draf tulisan akademik maupun opini kreatif dengan bimbingan AI Mentor.',
              icon: <Pencil className="w-5 h-5 text-white" />,
              gradient: 'from-brand-primary to-brand-dark',
              path: '/mode-select',
              badge: null,
            },
            {
              title: 'Koreksi Tulisan',
              desc: 'Unggah file PDF, Word, atau teks untuk dianalisis tatabahasa baku secara instan.',
              icon: <CheckSquare className="w-5 h-5 text-white" />,
              gradient: 'from-emerald-500 to-teal-600',
              path: '/upload',
              badge: null,
            },
            {
              title: 'Materi & Panduan',
              desc: 'Kuasai panduan ejaan baku (PUEBI), diksi akademik formal, dan kata efektif.',
              icon: <Book className="w-5 h-5 text-white" />,
              gradient: 'from-blue-500 to-indigo-600',
              path: 'materi', // handled locally via active tab state change if needed, but here simple click behavior
              badge: null,
            },
            {
              title: 'Tantangan Harian',
              desc: 'Selesaikan misi harian ejaan baku dan raih bonus XP untuk level up lebih cepat.',
              icon: <Flame className="w-5 h-5 text-white" />,
              gradient: 'from-orange-500 to-red-500',
              path: '/challenge',
              badge: 'Aktif',
            },
          ].map((item, idx) => (
            <motion.div key={idx} variants={staggerItem}>
              <Card
                variant="interactive"
                onClick={() => item.path && navigate(item.path)}
                className="p-6 bg-white border border-gray-200 flex flex-col justify-between min-h-[200px] group hover:shadow-md transition-all duration-200 rounded-2xl hover:-translate-y-1"
              >
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <div className={`p-3 rounded-xl bg-gradient-to-br ${item.gradient} shadow-sm`}>
                      {item.icon}
                    </div>
                    {item.badge && (
                      <Badge variant="warning" className="!text-[9px] !px-2.5 py-0.5 font-bold uppercase">
                        {item.badge}
                      </Badge>
                    )}
                  </div>
                  <h3 className="font-display font-extrabold text-sm text-gray-900 group-hover:text-brand-primary transition-colors">{item.title}</h3>
                  <p className="font-body text-xs text-gray-500 mt-2 leading-relaxed">{item.desc}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-gray-50 flex justify-end">
                  <span className="text-xs text-brand-primary font-display font-bold flex items-center gap-1 group-hover:gap-2 transition-all duration-200">
                    Mulai <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* ── Charts Row ── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weekly XP Chart */}
        <Card className="p-6 bg-white border border-gray-200 rounded-2xl shadow-sm">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h3 className="font-display font-extrabold text-base text-gray-900">Perolehan XP Mingguan</h3>
              <p className="font-body text-xs text-gray-500 mt-1">Konsistensi belajar 7 hari terakhir</p>
            </div>
            <span className="text-xs font-display font-bold text-brand-primary bg-brand-xlight px-3 py-1.5 rounded-full">
              80% Target
            </span>
          </div>
          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyData} margin={{ top: 5, right: 5, left: -25, bottom: 0 }}>
                <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ fontSize: 12, borderRadius: 10, border: '1px solid #E5E7EB', boxShadow: '0 4px 16px rgba(0,0,0,0.04)' }} cursor={{ fill: 'rgba(108,92,231,0.03)' }} />
                <Bar dataKey="xp" radius={[6, 6, 0, 0]} barSize={28}>
                  {weeklyData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.xp === Math.max(...weeklyData.map(d => d.xp)) ? '#6C5CE7' : '#C7C3F7'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Recent writing list */}
        <Card className="p-6 bg-white border border-gray-200 rounded-2xl shadow-sm flex flex-col">
          <div className="flex justify-between items-center mb-5">
            <div>
              <h3 className="font-display font-extrabold text-base text-gray-900">Tulisan Terbaru</h3>
              <p className="font-body text-xs text-gray-500 mt-1">Riwayat evaluasi AI terakhir</p>
            </div>
            <button className="text-xs text-brand-primary font-display font-bold hover:underline flex items-center gap-1">
              Lihat Semua <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="flex flex-col gap-3 flex-grow">
            {[
              { mode: 'ESAI', title: 'Dampak Perubahan Iklim di Indonesia', date: '23 Jun', score: 84 },
              { mode: 'ARTIKEL', title: 'Pentingnya Literasi Digital bagi Pemuda', date: '19 Jun', score: 72 },
              { mode: 'CERPEN', title: 'Senja di Stasiun Tugu', date: '15 Jun', score: 58 },
            ].map((item, idx) => (
              <div key={idx} className="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-50 border border-transparent hover:border-gray-100 transition-all group cursor-pointer">
                <div className="flex-shrink-0">
                  <ScoreRing score={item.score} size={48} strokeWidth={4} animate={false} />
                </div>
                <div className="flex-grow min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <Badge
                      variant={item.mode === 'ESAI' ? 'info' : item.mode === 'ARTIKEL' ? 'success' : 'neutral'}
                      className="!text-[9px] !px-2 font-bold uppercase"
                    >
                      {item.mode}
                    </Badge>
                    <span className="text-[10px] text-gray-400 flex items-center gap-1">
                      <Calendar className="w-3 h-3" /> {item.date}
                    </span>
                  </div>
                  <p className="text-sm font-display font-semibold text-gray-900 truncate group-hover:text-brand-primary transition-colors">{item.title}</p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-gray-300 group-hover:text-brand-primary transition-colors flex-shrink-0" />
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// MATERI VIEW
// ─────────────────────────────────────────────────────────────────────────────
const MateriView: React.FC = () => {
  const materiList = [
    { title: 'Penggunaan Kata Baku', desc: 'Pelajari perbedaan diksi formal dan non-formal menurut KBBI.', readTime: '5 mnt', category: 'Tata Bahasa', progress: '100% Selesai', progressColor: 'bg-green-500', color: 'bg-blue-50 text-blue-600', icon: <GraduationCap className="w-5 h-5" /> },
    { title: 'Aturan Tanda Baca & Kapital', desc: 'Aturan pemakaian koma, tanda hubung, dan huruf kapital.', readTime: '7 mnt', category: 'PUEBI', progress: '40% Selesai', progressColor: 'bg-amber-500', color: 'bg-purple-50 text-purple-600', icon: <FileText className="w-5 h-5" /> },
    { title: 'Struktur Kalimat Efektif', desc: 'Cara menulis kalimat subjek-predikat yang tidak bertele-tele.', readTime: '6 mnt', category: 'Sintaksis', progress: 'Belum Mulai', progressColor: 'bg-gray-300', color: 'bg-green-50 text-green-600', icon: <CheckSquare className="w-5 h-5" /> },
    { title: 'Kohesi dan Koherensi Paragraf', desc: 'Menggunakan konjungsi untuk alur paragraf yang logis.', readTime: '8 mnt', category: 'Paragraf', progress: 'Belum Mulai', progressColor: 'bg-gray-300', color: 'bg-orange-50 text-orange-600', icon: <TrendingUp className="w-5 h-5" /> },
  ];

  return (
    <div className="max-w-screen-xl mx-auto px-6 py-10">
      <div className="mb-8">
        <h1 className="font-display font-extrabold text-2xl text-gray-900">Materi & Panduan</h1>
        <p className="font-body text-sm text-gray-500 mt-1">Kuasai teori penulisan Bahasa Indonesia baku secara interaktif dengan modul ringkas.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-6">
        {materiList.map((materi, idx) => (
          <Card key={idx} variant="interactive" className="p-6 bg-white border border-gray-200 flex flex-col justify-between hover:shadow-md hover:-translate-y-1 transition-all duration-200 rounded-2xl min-h-[260px] group">
            <div>
              <div className="flex justify-between items-center mb-4">
                <div className={`w-10 h-10 ${materi.color} rounded-xl flex items-center justify-center`}>
                  {materi.icon}
                </div>
                <Badge variant="neutral" className="!text-[9px] !px-2 py-0.5 font-bold uppercase tracking-wider">{materi.category}</Badge>
              </div>

              <h3 className="font-display font-extrabold text-sm text-gray-900 group-hover:text-brand-primary transition-colors leading-snug">{materi.title}</h3>
              <p className="font-body text-xs text-gray-500 mt-2.5 leading-relaxed">{materi.desc}</p>
            </div>

            <div className="mt-6">
              {/* Progress mini indicator */}
              <div className="flex items-center justify-between text-[10px] font-semibold text-gray-400 mb-1.5">
                <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {materi.readTime}</span>
                <span>{materi.progress}</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-1 mb-4 overflow-hidden">
                <div className={`h-full ${materi.progressColor} rounded-full`} style={{ width: materi.progress === '100% Selesai' ? '100%' : materi.progress === '40% Selesai' ? '40%' : '0%' }} />
              </div>

              <div className="border-t border-gray-50 pt-3 flex justify-end">
                <span className="text-xs text-brand-primary font-display font-bold flex items-center gap-1 group-hover:gap-2 transition-all">
                  Mulai Belajar <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// RIWAYAT VIEW
// ─────────────────────────────────────────────────────────────────────────────
const RiwayatView: React.FC = () => {
  const historyList = [
    { id: '1', mode: 'ESAI', date: '23 Juni 2026', words: 342, score: 84, title: 'Dampak Perubahan Iklim di Indonesia', status: 'Sangat Baik' },
    { id: '2', mode: 'ARTIKEL_OPINI', date: '19 Juni 2026', words: 285, score: 72, title: 'Pentingnya Literasi Digital bagi Pemuda', status: 'Baik' },
    { id: '3', mode: 'CERITA_PENDEK', date: '15 Juni 2026', words: 410, score: 58, title: 'Senja di Stasiun Tugu', status: 'Butuh Koreksi' },
  ];

  return (
    <div className="max-w-screen-xl mx-auto px-6 py-10">
      <div className="mb-8">
        <h1 className="font-display font-extrabold text-2xl text-gray-900">Riwayat Menulis</h1>
        <p className="font-body text-sm text-gray-500 mt-1">Kelola dan tinjau kembali evaluasi tulisan yang telah Anda lakukan bersama AI Mentor.</p>
      </div>

      <div className="flex flex-col gap-4">
        {historyList.map((item) => (
          <Card key={item.id} variant="interactive" className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-5 bg-white border border-gray-200 hover:shadow-md transition-all duration-200 rounded-2xl group">
            <div className="flex items-center gap-5">
              <div className="flex-shrink-0">
                <ScoreRing score={item.score} size={64} strokeWidth={5} animate={false} />
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <Badge variant={item.mode === 'ESAI' ? 'info' : item.mode === 'ARTIKEL_OPINI' ? 'success' : 'neutral'} className="!text-[9px] !px-2 font-bold uppercase tracking-wider">
                    {item.mode.replace('_', ' ')}
                  </Badge>
                  <span className="text-[10px] text-gray-400 font-semibold flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" /> {item.date}
                  </span>
                  <span className="text-gray-300">•</span>
                  <span className="text-[10px] text-gray-500 font-semibold">{item.words} kata</span>
                </div>
                <h3 className="font-display font-extrabold text-base text-gray-900 truncate max-w-md group-hover:text-brand-primary transition-colors">{item.title}</h3>
              </div>
            </div>

            <div className="flex items-center justify-between sm:justify-end gap-4 border-t border-gray-50 sm:border-t-0 pt-3 sm:pt-0">
              <div className="text-right hidden md:block">
                <p className="text-[10px] text-gray-400 uppercase font-bold tracking-wider">Status Evaluasi</p>
                <p className={`text-xs font-semibold mt-0.5 ${item.score >= 80 ? 'text-green-600' : item.score >= 60 ? 'text-amber-600' : 'text-rose-500'}`}>{item.status}</p>
              </div>
              <button className="text-xs text-brand-primary font-display font-bold border border-brand-primary/30 px-5 py-2.5 rounded-full hover:bg-brand-xlight hover:border-brand-primary transition-all flex items-center gap-1 shadow-sm bg-white">
                Buka Evaluasi <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// PROFIL VIEW
// ─────────────────────────────────────────────────────────────────────────────
interface ProfilViewProps { user: any; data: any[] }

const ProfilView: React.FC<ProfilViewProps> = ({ user, data }) => {
  return (
    <div className="max-w-screen-xl mx-auto px-6 py-10">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="font-display font-extrabold text-2xl text-gray-900">Profil Belajar</h1>
          <p className="font-body text-sm text-gray-500 mt-1">Pantau grafik perkembangan nilai AI dan capaian target belajarmu.</p>
        </div>
        <button className="p-3 rounded-full hover:bg-gray-100 border border-gray-200 text-gray-600 transition-all shadow-sm bg-white hover:scale-105 active:scale-95">
          <Settings className="w-5 h-5" />
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile card */}
        <div className="lg:col-span-1 flex flex-col gap-6">
          <Card className="p-8 bg-white border border-gray-200 rounded-2xl shadow-sm flex flex-col items-center text-center gap-5 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-brand-primary to-brand-dark" />
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-brand-primary to-brand-dark flex items-center justify-center text-white font-display font-bold text-4xl shadow-md border-4 border-white">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <h2 className="font-display font-extrabold text-xl text-gray-900">{user.name}</h2>
              <p className="font-body text-xs text-gray-400 mt-1">Anggota aktif sejak Juni 2026</p>
              <div className="flex flex-wrap gap-1.5 mt-4 justify-center">
                {user.focusAreas.map((area: string) => (
                  <Badge key={area} variant="info" className="!text-[9px] !px-2.5 py-0.5 font-bold uppercase tracking-wider">{area}</Badge>
                ))}
              </div>
            </div>
            
            <div className="w-full border-t border-gray-100 pt-5 grid grid-cols-3 gap-2">
              {[
                { label: 'Tulisan', value: '3' },
                { label: 'Rata-rata', value: '71' },
                { label: 'Streak', value: '4 Hari' },
              ].map((stat, i) => (
                <div key={i} className="text-center border-r last:border-r-0 border-gray-100">
                  <p className="font-display font-extrabold text-lg text-gray-900 leading-none">{stat.value}</p>
                  <p className="text-[9px] text-gray-400 font-semibold uppercase tracking-wider mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </Card>

          {/* Achievement card */}
          <Card className="p-6 bg-white border border-gray-200 rounded-2xl shadow-sm">
            <h3 className="font-display font-extrabold text-sm text-gray-900 mb-4 flex items-center gap-2">
              <Award className="w-4 h-4 text-brand-primary" /> Pencapaian Lencana
            </h3>
            <div className="flex flex-col gap-3">
              {[
                { title: 'Penulis Pemula', desc: 'Selesaikan tulisan pertama Anda.', badge: '🏆' },
                { title: 'Master Ejaan', desc: 'Raih skor ejaan 100.', badge: '⚡' },
                { title: 'Konsistensi 4 Hari', desc: 'Belajar 4 hari berturut-turut.', badge: '🔥' },
              ].map((ach, idx) => (
                <div key={idx} className="flex items-center gap-3 p-2.5 rounded-xl bg-gray-50 border border-gray-100">
                  <span className="text-xl bg-white w-9 h-9 flex items-center justify-center rounded-lg shadow-sm border border-gray-200/50">{ach.badge}</span>
                  <div>
                    <h4 className="font-display font-extrabold text-xs text-gray-800">{ach.title}</h4>
                    <p className="text-[10px] text-gray-400 mt-0.5">{ach.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Score chart */}
        <div className="lg:col-span-2">
          <Card className="p-6 bg-white border border-gray-200 rounded-2xl shadow-sm h-full flex flex-col justify-between">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-brand-xlight rounded-xl">
                <TrendingUp className="w-5 h-5 text-brand-primary" />
              </div>
              <div>
                <h3 className="font-display font-extrabold text-sm text-gray-900">Perkembangan Nilai AI</h3>
                <p className="font-body text-xs text-gray-500 mt-0.5">Grafik skor evaluasi dari waktu ke waktu</p>
              </div>
            </div>
            <div className="h-64 w-full flex-grow">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="scoreGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6C5CE7" stopOpacity={0.15} />
                      <stop offset="95%" stopColor="#6C5CE7" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
                  <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ fontSize: 12, borderRadius: 10, border: '1px solid #E5E7EB', boxShadow: '0 4px 16px rgba(0,0,0,0.06)' }} />
                  <Area type="monotone" dataKey="skor" stroke="#6C5CE7" strokeWidth={3} fill="url(#scoreGradient)" dot={{ r: 5, fill: '#6C5CE7', strokeWidth: 2, stroke: 'white' }} activeDot={{ r: 7 }} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <div className="border-t border-gray-50 pt-4 mt-6 text-center">
              <p className="text-xs text-gray-400">Poin tertinggi Anda diraih pada hari Minggu dengan skor 90/100</p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
