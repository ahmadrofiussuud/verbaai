import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '../store/useAppStore';
import { Card, Badge } from '../components/atoms';
import {
  Calendar, TrendingUp, Award, Clock,
  Trophy, BookOpen, Flame, Settings, Zap,
  ArrowLeft, ShieldCheck, HelpCircle
} from 'lucide-react';
import { motion } from 'framer-motion';

interface Achievement {
  id: string;
  title: string;
  desc: string;
  badge: string;
  unlocked: boolean;
  colorClass: string;
  progress?: number;
}

export const Profile: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAppStore();

  const [activeSubTab, setActiveSubTab] = useState<'lencana' | 'aktivitas'>('lencana');

  const learningStats = [
    { label: 'Level Belajar', value: `Lv. ${user.level}`, desc: `${user.xp}/${user.nextLevelXp} XP`, icon: <Zap className="w-5 h-5 text-amber-500" />, color: 'bg-amber-50 border-amber-100 text-amber-700' },
    { label: 'Streak Belajar', value: '4 Hari', desc: 'Selesaikan misi besok!', icon: <Flame className="w-5 h-5 text-orange-500" />, color: 'bg-orange-50 border-orange-100 text-orange-700' },
    { label: 'Tulisan Diperiksa', value: '3 Draf', desc: 'Rata-rata Skor: 71', icon: <BookOpen className="w-5 h-5 text-brand-primary" />, color: 'bg-brand-xlight border-brand-light/30 text-brand-primary' },
    { label: 'Total Kata', value: '1,037', desc: 'Dalam Bahasa Indonesia', icon: <Trophy className="w-5 h-5 text-success" />, color: 'bg-green-50 border-green-100 text-green-700' },
  ];

  const achievements: Achievement[] = [
    { id: '1', title: 'Langkah Pertama', desc: 'Berhasil membuat draf tulisan pertama Anda.', badge: '🌱', unlocked: true, colorClass: 'bg-green-50 border-green-200 text-green-700' },
    { id: '2', title: 'Master Ejaan', desc: 'Raih nilai 100 untuk aspek ejaan & tanda baca.', badge: '✍️', unlocked: true, colorClass: 'bg-blue-50 border-blue-200 text-blue-700' },
    { id: '3', title: 'Konsisten Belajar', desc: 'Pertahankan streak belajar selama 4 hari.', badge: '🔥', unlocked: true, colorClass: 'bg-orange-50 border-orange-200 text-orange-700' },
    { id: '4', title: 'Pakar Kalimat', desc: 'Raih nilai 90+ untuk struktur kalimat efektif.', badge: '⚡', unlocked: false, colorClass: 'bg-gray-100 border-gray-200 text-gray-400', progress: 80 },
    { id: '5', title: 'Penjelajah Topik', desc: 'Coba menulis di 3 mode latihan yang berbeda.', badge: '🗺️', unlocked: false, colorClass: 'bg-gray-100 border-gray-200 text-gray-400', progress: 66 },
    { id: '6', title: 'Kolektor XP', desc: 'Kumpulkan total akumulasi 1.000 XP.', badge: '👑', unlocked: false, colorClass: 'bg-gray-100 border-gray-200 text-gray-400', progress: 45 },
  ];

  const recentActivities = [
    { mode: 'Esai Ilmiah', title: 'Dampak Perubahan Iklim di Indonesia', date: '23 Jun 2026', score: 84, xp: 50 },
    { mode: 'Artikel Opini', title: 'Pentingnya Literasi Digital bagi Pemuda', date: '19 Jun 2026', score: 72, xp: 35 },
    { mode: 'Cerita Pendek', title: 'Senja di Stasiun Tugu', date: '15 Jun 2026', score: 58, xp: 35 },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-start max-w-screen-xl mx-auto w-full px-6 md:px-10 py-10">
      
      {/* ── Page Header ── */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/dashboard')}
            className="p-2.5 rounded-full hover:bg-gray-200/50 bg-white border border-gray-200 text-gray-600 focus:outline-none shadow-sm transition-all hover:scale-105 active:scale-95"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="font-display font-extrabold text-2xl text-gray-900">Profil Belajar</h1>
            <p className="font-body text-sm text-gray-500 mt-1">Pantau perkembangan kompetensi dan raih lencana penghargaan Anda</p>
          </div>
        </div>
        
        <button
          onClick={() => navigate('/settings')}
          className="flex items-center gap-1.5 bg-white border border-gray-200 hover:border-brand-primary text-gray-700 hover:text-brand-primary font-display font-bold text-xs px-4 py-2.5 rounded-full shadow-sm hover:shadow-md transition-all"
        >
          <Settings className="w-4 h-4" />
          Pengaturan
        </button>
      </div>

      {/* ── Desktop Split Grid ── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        
        {/* ── LEFT COLUMN: Profile info & stats summary ── */}
        <div className="lg:col-span-1 flex flex-col gap-6">
          <Card className="p-8 bg-white border border-gray-200 rounded-2xl shadow-sm flex flex-col items-center text-center gap-6 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-brand-primary to-brand-dark" />
            
            {/* User Avatar */}
            <div className="relative">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-brand-primary via-[#5a4fcf] to-brand-dark flex items-center justify-center text-white font-display font-bold text-4xl shadow-md border-4 border-white">
                {user.name.charAt(0).toUpperCase()}
              </div>
              <div className="absolute -bottom-1 -right-1 bg-amber-400 border-2 border-white text-white p-1.5 rounded-full shadow">
                <ShieldCheck className="w-4 h-4" />
              </div>
            </div>

            <div>
              <h2 className="font-display font-extrabold text-xl text-gray-900">{user.name}</h2>
              <p className="font-body text-xs text-gray-400 mt-1 flex items-center justify-center gap-1">
                <Calendar className="w-3.5 h-3.5" /> Anggota aktif sejak Juni 2026
              </p>
              
              {/* Focus Areas badges */}
              <div className="flex flex-wrap gap-1.5 mt-4 justify-center">
                {user.focusAreas.length > 0 ? (
                  user.focusAreas.map((area: string) => (
                    <Badge key={area} variant="info" className="!text-[9px] !px-2.5 py-0.5 font-bold uppercase tracking-wider">
                      {area}
                    </Badge>
                  ))
                ) : (
                  <Badge variant="neutral" className="!text-[9px] !px-2.5 py-0.5 font-bold uppercase tracking-wider">
                    Umum / Semua Aspek
                  </Badge>
                )}
              </div>
            </div>

            {/* Level progression meter */}
            <div className="w-full bg-gray-50 border border-gray-100 rounded-2xl p-4 mt-2">
              <div className="flex justify-between items-center text-xs font-display font-bold mb-2">
                <span className="text-brand-primary">Level {user.level}</span>
                <span className="text-gray-400">{user.xp}/{user.nextLevelXp} XP</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                <div
                  className="h-full bg-brand-primary rounded-full"
                  style={{ width: `${Math.min(100, (user.xp / user.nextLevelXp) * 100)}%` }}
                />
              </div>
              <p className="text-[10px] text-gray-400 mt-2">Dapatkan {user.nextLevelXp - user.xp} XP lagi untuk naik Level {user.level + 1}!</p>
            </div>
          </Card>

          {/* Quick learning tips widget */}
          <Card className="p-6 bg-brand-xlight/20 border border-brand-light/20 rounded-2xl shadow-sm flex flex-col gap-3">
            <h3 className="font-display font-bold text-xs text-brand-primary flex items-center gap-1.5">
              <HelpCircle className="w-4 h-4" /> Tips Hari Ini
            </h3>
            <p className="font-body text-xs text-gray-700 leading-relaxed">
              Ingin menaikkan skor tata bahasa baku Anda dengan cepat? Cobalah menulis draft yang lebih berfokus pada ejaan PUEBI dan hindari kata kiasan yang berlebihan.
            </p>
          </Card>
        </div>

        {/* ── RIGHT COLUMN: Detailed stats & achievements tabs ── */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          
          {/* Detailed stats grids */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {learningStats.map((stat, i) => (
              <Card key={i} className={`p-4 border flex flex-col justify-between min-h-[110px] rounded-2xl shadow-sm ${stat.color}`}>
                <div className="flex justify-between items-start">
                  <span className="text-[10px] font-display font-bold uppercase tracking-wider opacity-85">{stat.label}</span>
                  <div className="bg-white/50 p-1.5 rounded-lg border border-white/40">
                    {stat.icon}
                  </div>
                </div>
                <div className="mt-3">
                  <p className="font-display font-extrabold text-xl leading-none">{stat.value}</p>
                  <p className="text-[9px] opacity-75 mt-1 font-semibold">{stat.desc}</p>
                </div>
              </Card>
            ))}
          </div>

          {/* Sub-tab selection */}
          <div className="flex border-b border-gray-200">
            {[
              { id: 'lencana', label: 'Lencana & Penghargaan', icon: <Award className="w-4 h-4" /> },
              { id: 'aktivitas', label: 'Riwayat Aktivitas', icon: <Clock className="w-4 h-4" /> },
            ].map((tab) => {
              const isActive = activeSubTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveSubTab(tab.id as 'lencana' | 'aktivitas')}
                  className={`flex items-center gap-2 px-5 py-3 text-xs font-display font-bold border-b-2 transition-all relative focus:outline-none uppercase tracking-wider ${
                    isActive ? 'border-brand-primary text-brand-primary' : 'border-transparent text-gray-500 hover:text-gray-800'
                  }`}
                >
                  {tab.icon}
                  <span>{tab.label}</span>
                  {isActive && (
                    <motion.div
                      layoutId="profileSubTabUnderline"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-primary"
                      transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Sub-tab contents */}
          <div>
            {activeSubTab === 'lencana' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {achievements.map((ach) => (
                  <Card
                    key={ach.id}
                    className={`p-4 border flex items-start gap-4 rounded-xl shadow-sm transition-all ${
                      ach.unlocked ? 'bg-white border-gray-200/80' : 'bg-gray-50/50 border-gray-200 opacity-60'
                    }`}
                  >
                    {/* Badge Icon */}
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0 shadow-sm border border-gray-200/50 bg-white`}>
                      {ach.badge}
                    </div>

                    {/* Badge details */}
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-center gap-2 mb-1">
                        <h4 className="font-display font-extrabold text-sm text-gray-900 truncate">{ach.title}</h4>
                        {ach.unlocked ? (
                          <Badge variant="success" className="!text-[9px] !px-2 font-bold py-0.5 uppercase">Terbuka</Badge>
                        ) : (
                          <Badge variant="neutral" className="!text-[9px] !px-2 font-bold py-0.5 uppercase">Terkunci</Badge>
                        )}
                      </div>
                      <p className="font-body text-xs text-gray-500 leading-relaxed">{ach.desc}</p>
                      
                      {/* Locked Progress bar */}
                      {!ach.unlocked && ach.progress !== undefined && (
                        <div className="mt-3">
                          <div className="flex justify-between text-[9px] font-semibold text-gray-400 mb-1">
                            <span>Progres</span>
                            <span>{ach.progress}%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-1 overflow-hidden">
                            <div className="bg-brand-primary h-full rounded-full" style={{ width: `${ach.progress}%` }} />
                          </div>
                        </div>
                      )}
                    </div>
                  </Card>
                ))}
              </div>
            ) : (
              /* Riwayat Aktivitas Feed */
              <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-6 flex flex-col gap-5">
                <h3 className="font-display font-extrabold text-sm text-gray-900 border-b border-gray-100 pb-3 flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-brand-primary" /> Log Aktivitas Terkini
                </h3>
                
                <div className="flex flex-col gap-4">
                  {recentActivities.map((act, i) => (
                    <div key={i} className="flex gap-4 items-start group">
                      <div className="flex flex-col items-center flex-shrink-0">
                        <div className="w-8 h-8 rounded-full bg-brand-xlight text-brand-primary flex items-center justify-center font-display font-bold text-xs shadow-sm border border-brand-light/30">
                          {act.score}
                        </div>
                        {i < recentActivities.length - 1 && (
                          <div className="w-0.5 bg-gray-100 h-10 my-1" />
                        )}
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-3">
                          <span className="text-[10px] font-display font-bold uppercase tracking-wider text-brand-primary bg-brand-xlight px-2 py-0.5 rounded-full">
                            {act.mode}
                          </span>
                          <span className="text-[10px] text-gray-400 font-semibold">{act.date}</span>
                        </div>
                        <h4 className="font-display font-bold text-sm text-gray-900 truncate mt-1 group-hover:text-brand-primary transition-colors">
                          "{act.title}"
                        </h4>
                        <p className="text-xs text-gray-500 font-body mt-0.5">Berhasil mengumpulkan draf dan meraih <strong className="text-amber-500">+{act.xp} XP</strong></p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

        </div>

      </div>

    </div>
  );
};
