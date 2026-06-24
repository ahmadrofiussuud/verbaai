import React, { useState } from 'react';
import { useAppStore } from '../store/useAppStore';
import { Toast } from '../components/atoms';
import {
  Flame, Gift, Check, Clock, Trophy, Zap, Star,
  BookOpen, PenTool, Target, Lock
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface ChallengeItem {
  id: string;
  desc: string;
  xp: number;
  done: boolean;
  icon: React.ReactNode;
  category: string;
}

export const Challenge: React.FC = () => {
  const { addXp } = useAppStore();

  const [challenges, setChallenges] = useState<ChallengeItem[]>([
    { id: '1', desc: 'Tulis esai latihan minimal 300 kata', xp: 50, done: false, icon: <PenTool className="w-5 h-5" />, category: 'Menulis' },
    { id: '2', desc: 'Perbaiki 3 kesalahan kata tidak baku', xp: 30, done: false, icon: <BookOpen className="w-5 h-5" />, category: 'Ejaan' },
    { id: '3', desc: 'Baca modul "Penggunaan Kata Baku"', xp: 20, done: false, icon: <Target className="w-5 h-5" />, category: 'Materi' },
  ]);

  const [bonusClaimed, setBonusClaimed] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [toastType, setToastType] = useState<'info' | 'success' | 'error'>('success');
  const [toastOpen, setToastOpen] = useState(false);

  const triggerToast = (msg: string, type: 'info' | 'success' | 'error') => {
    setToastMessage(msg);
    setToastType(type);
    setToastOpen(true);
  };

  const handleToggleDone = (id: string) => {
    setChallenges(
      challenges.map((c) => {
        if (c.id === id) {
          const next = !c.done;
          if (next) {
            addXp(c.xp);
            triggerToast(`Misi selesai! +${c.xp} XP ditambahkan.`, 'success');
          } else {
            addXp(-c.xp);
          }
          return { ...c, done: next };
        }
        return c;
      })
    );
  };

  const claimBonus = () => {
    if (bonusClaimed) return;
    addXp(100);
    setBonusClaimed(true);
    triggerToast('Bonus Harian Diklaim! +100 XP didapatkan. 🎉', 'success');
  };

  const allCompleted = challenges.every((c) => c.done);
  const completedCount = challenges.filter((c) => c.done).length;
  const totalXp = challenges.reduce((sum, c) => (c.done ? sum + c.xp : sum), 0);
  const progressPct = Math.round((completedCount / challenges.length) * 100);

  // Locked future challenges (preview)
  const lockedChallenges = [
    { desc: 'Tulis artikel opini 400 kata', xp: 60 },
    { desc: 'Evaluasi tulisan orang lain', xp: 40 },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-screen-xl mx-auto px-6 py-10">

        {/* ── Hero Banner ── */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-orange-400 via-amber-400 to-yellow-300 p-8 mb-8 shadow-lg">
          {/* Decorative circles */}
          <div className="absolute -top-10 -right-10 w-44 h-44 bg-white/10 rounded-full" />
          <div className="absolute -bottom-8 right-32 w-32 h-32 bg-white/10 rounded-full" />
          <div className="absolute top-6 right-64 w-4 h-4 bg-white/20 rounded-full" />

          <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-center gap-5">
              <div className="bg-white/20 backdrop-blur-sm p-4 rounded-2xl border border-white/30 shadow-inner">
                <Flame className="w-10 h-10 text-white" />
              </div>
              <div>
                <p className="text-white/80 text-sm font-semibold mb-0.5">Streak Belajar Kamu</p>
                <h1 className="font-display font-extrabold text-4xl text-white leading-none">
                  4 Hari Berturut-turut 🔥
                </h1>
                <p className="text-white/70 text-sm mt-1.5">
                  Kamu hanya perlu <strong className="text-white">1 hari lagi</strong> untuk bonus streak 5 hari!
                </p>
              </div>
            </div>

            {/* Streak badge */}
            <div className="flex-shrink-0 bg-white/20 backdrop-blur-sm border border-white/30 rounded-2xl px-6 py-4 text-center">
              <p className="text-white/70 text-xs font-semibold uppercase tracking-wider mb-1">Bonus Besok</p>
              <p className="font-display font-extrabold text-2xl text-white">+50 XP</p>
              <p className="text-white/60 text-[10px] mt-0.5">jika streak berlanjut</p>
            </div>
          </div>
        </div>

        {/* ── Main Grid ── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* ── LEFT COLUMN ── */}
          <div className="flex flex-col gap-5">

            {/* Progress Card */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="p-5 border-b border-gray-100">
                <h3 className="font-display font-extrabold text-base text-gray-900">Progress Hari Ini</h3>
                <p className="text-xs text-gray-500 mt-0.5">Selesaikan misi untuk mendapat bonus XP</p>
              </div>

              {/* Circular progress + stats */}
              <div className="p-5 flex items-center gap-5">
                {/* Ring */}
                <div className="relative w-20 h-20 flex-shrink-0">
                  <svg className="w-20 h-20 -rotate-90" viewBox="0 0 80 80">
                    <circle cx="40" cy="40" r="32" fill="none" stroke="#F3F4F6" strokeWidth="8" />
                    <motion.circle
                      cx="40" cy="40" r="32" fill="none"
                      stroke="#F59E0B" strokeWidth="8" strokeLinecap="round"
                      strokeDasharray={`${2 * Math.PI * 32}`}
                      initial={{ strokeDashoffset: 2 * Math.PI * 32 }}
                      animate={{ strokeDashoffset: 2 * Math.PI * 32 * (1 - progressPct / 100) }}
                      transition={{ duration: 0.8, ease: 'easeOut' }}
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="font-display font-extrabold text-lg text-gray-900 leading-none">{completedCount}</span>
                    <span className="text-[9px] text-gray-400 font-semibold">/{challenges.length}</span>
                  </div>
                </div>

                {/* Stats */}
                <div className="flex flex-col gap-3 flex-1">
                  {[
                    { label: 'XP Didapat', value: `+${totalXp}`, icon: <Zap className="w-3.5 h-3.5 text-amber-500" />, color: 'text-amber-600' },
                    { label: 'Misi Selesai', value: `${completedCount}/${challenges.length}`, icon: <Trophy className="w-3.5 h-3.5 text-brand-primary" />, color: 'text-brand-primary' },
                  ].map((stat, i) => (
                    <div key={i} className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        {stat.icon}
                        <span className="text-xs text-gray-500">{stat.label}</span>
                      </div>
                      <span className={`font-display font-extrabold text-sm ${stat.color}`}>{stat.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Progress bar */}
              <div className="px-5 pb-5">
                <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
                  <motion.div
                    className="h-2 rounded-full bg-gradient-to-r from-amber-400 to-orange-400"
                    initial={{ width: 0 }}
                    animate={{ width: `${progressPct}%` }}
                    transition={{ duration: 0.7, ease: 'easeOut' }}
                  />
                </div>
                <p className="text-[10px] text-gray-400 mt-1.5 text-right">{progressPct}% selesai</p>
              </div>
            </div>

            {/* Streak Calendar mini */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
              <h3 className="font-display font-extrabold text-sm text-gray-900 mb-4">Streak Minggu Ini</h3>
              <div className="grid grid-cols-7 gap-1.5">
                {['S', 'M', 'S', 'R', 'K', 'J', 'S'].map((day, i) => (
                  <div key={i} className="flex flex-col items-center gap-1.5">
                    <span className="text-[9px] text-gray-400 font-semibold">{day}</span>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                      i < 4
                        ? 'bg-gradient-to-br from-orange-400 to-amber-400 text-white shadow-sm'
                        : i === 4
                        ? 'border-2 border-dashed border-amber-300 text-amber-500 bg-amber-50'
                        : 'bg-gray-100 text-gray-300'
                    }`}>
                      {i < 4 ? '🔥' : i === 4 ? '?' : '·'}
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-[10px] text-gray-400 mt-3 text-center">4 dari 7 hari aktif minggu ini</p>
            </div>

            {/* Reset Timer */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="p-2 bg-blue-50 rounded-lg">
                  <Clock className="w-4 h-4 text-blue-500" />
                </div>
                <div>
                  <p className="text-xs font-display font-bold text-gray-900">Reset Misi</p>
                  <p className="text-[10px] text-gray-400">Misi baru tersedia tiap hari</p>
                </div>
              </div>
              <div className="bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-center">
                <p className="font-mono font-bold text-sm text-gray-900 tabular-nums">14:25:08</p>
                <p className="text-[9px] text-gray-400 mt-0.5">jam : mnt : dtk</p>
              </div>
            </div>
          </div>

          {/* ── RIGHT COLUMN ── */}
          <div className="lg:col-span-2 flex flex-col gap-5">

            {/* Misi header */}
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-display font-extrabold text-xl text-gray-900">Misi Hari Ini</h2>
                <p className="text-sm text-gray-500 mt-0.5">Selesaikan semua misi untuk membuka hadiah bonus!</p>
              </div>
              <div className="bg-amber-50 border border-amber-200 rounded-full px-3 py-1.5 flex items-center gap-1.5">
                <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-400" />
                <span className="text-xs font-display font-bold text-amber-700">+100 XP bonus</span>
              </div>
            </div>

            {/* Mission Cards */}
            <div className="flex flex-col gap-3">
              {challenges.map((c, idx) => (
                <motion.div
                  key={c.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.07 }}
                >
                  <button
                    onClick={() => handleToggleDone(c.id)}
                    className={`w-full text-left rounded-2xl border-2 p-5 flex items-center gap-4 transition-all duration-200 group ${
                      c.done
                        ? 'border-green-200 bg-green-50/50'
                        : 'border-gray-200 bg-white hover:border-brand-primary/40 hover:shadow-md hover:bg-brand-xlight/10'
                    }`}
                  >
                    {/* Checkbox */}
                    <div className={`w-10 h-10 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
                      c.done
                        ? 'bg-green-500 border-green-500 shadow-md shadow-green-200'
                        : 'border-gray-300 bg-white group-hover:border-brand-primary'
                    }`}>
                      {c.done
                        ? <Check className="w-5 h-5 text-white stroke-[3]" />
                        : <span className="text-gray-400 text-sm font-bold">{idx + 1}</span>
                      }
                    </div>

                    {/* Icon badge */}
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-all ${
                      c.done ? 'bg-green-100 text-green-600' : 'bg-brand-xlight text-brand-primary'
                    }`}>
                      {c.icon}
                    </div>

                    {/* Text */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                          c.done ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-500'
                        }`}>
                          {c.category}
                        </span>
                      </div>
                      <p className={`font-display font-semibold text-sm leading-snug ${
                        c.done ? 'line-through text-gray-400' : 'text-gray-900'
                      }`}>
                        {c.desc}
                      </p>
                      {c.done && <p className="text-[11px] text-green-600 font-semibold mt-0.5">✓ Misi berhasil diselesaikan</p>}
                    </div>

                    {/* XP Badge */}
                    <div className={`flex-shrink-0 flex flex-col items-center justify-center w-16 h-14 rounded-xl transition-all ${
                      c.done
                        ? 'bg-green-100 border border-green-200'
                        : 'bg-amber-50 border border-amber-200'
                    }`}>
                      <Zap className={`w-4 h-4 mb-0.5 ${c.done ? 'text-green-500' : 'text-amber-500'}`} />
                      <span className={`font-display font-extrabold text-base leading-none ${c.done ? 'text-green-600' : 'text-amber-600'}`}>
                        +{c.xp}
                      </span>
                      <span className="text-[9px] text-gray-400 font-semibold">XP</span>
                    </div>
                  </button>
                </motion.div>
              ))}
            </div>

            {/* Locked missions preview */}
            <div className="mt-2">
              <p className="text-xs font-display font-bold text-gray-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                <Lock className="w-3.5 h-3.5" /> Misi Besok (Preview)
              </p>
              <div className="flex flex-col gap-2">
                {lockedChallenges.map((lc, i) => (
                  <div key={i} className="rounded-xl border border-dashed border-gray-200 bg-gray-50/50 p-4 flex items-center gap-3 opacity-60">
                    <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center">
                      <Lock className="w-3.5 h-3.5 text-gray-400" />
                    </div>
                    <span className="text-sm text-gray-500 flex-1">{lc.desc}</span>
                    <span className="text-xs font-bold text-gray-400 bg-gray-200 px-2 py-1 rounded-full">+{lc.xp} XP</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Bonus Reward Card */}
            <AnimatePresence>
              {allCompleted && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: 16 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ type: 'spring', stiffness: 220, damping: 20 }}
                >
                  <div
                    onClick={claimBonus}
                    className={`relative overflow-hidden rounded-2xl p-6 border-2 transition-all ${
                      bonusClaimed
                        ? 'border-gray-200 bg-gray-50 cursor-default'
                        : 'border-brand-primary bg-gradient-to-br from-brand-xlight via-white to-indigo-50 cursor-pointer hover:shadow-lg hover:shadow-brand-primary/10'
                    }`}
                  >
                    {!bonusClaimed && (
                      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(108,92,231,0.08),transparent_60%)]" />
                    )}
                    <div className="relative z-10 flex items-center gap-5">
                      <div className={`w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-md ${
                        bonusClaimed ? 'bg-gray-200' : 'bg-gradient-to-br from-brand-primary to-brand-dark'
                      }`}>
                        <Gift className={`w-8 h-8 ${bonusClaimed ? 'text-gray-400' : 'text-white'}`} />
                      </div>
                      <div className="flex-1">
                        <h3 className={`font-display font-extrabold text-lg leading-tight ${bonusClaimed ? 'text-gray-600' : 'text-gray-900'}`}>
                          {bonusClaimed ? '🎉 Bonus Harian Sudah Diklaim!' : '🎁 Selamat! Semua Misi Selesai!'}
                        </h3>
                        <p className={`text-sm mt-1 ${bonusClaimed ? 'text-gray-400' : 'text-gray-600'}`}>
                          {bonusClaimed
                            ? 'Kembali besok untuk misi baru dan lebih banyak XP reward.'
                            : 'Kamu berhak mendapat bonus harian ekstra! Klik untuk klaim sekarang.'}
                        </p>
                      </div>
                      {!bonusClaimed && (
                        <div className="flex-shrink-0 bg-brand-primary text-white font-display font-extrabold px-5 py-3 rounded-xl shadow-md flex flex-col items-center">
                          <span className="text-lg leading-none">+100</span>
                          <span className="text-xs opacity-80">XP Bonus</span>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      <Toast message={toastMessage} type={toastType} isOpen={toastOpen} onClose={() => setToastOpen(false)} />
    </div>
  );
};
