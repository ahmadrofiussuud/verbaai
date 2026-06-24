import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAppStore } from '../store/useAppStore';
import { Card } from '../components/atoms';
import { FileText, MessageSquare, Landmark, BarChart3, BookOpen, ArrowRight } from 'lucide-react';

export const ModeSelect: React.FC = () => {
  const navigate = useNavigate();
  const startSession = useAppStore((state) => state.startSession);

  const modes = [
    {
      id: 'ESAI',
      title: 'Esai Ilmiah',
      desc: 'Tulis esai terstruktur akademik formal untuk melatih kelogisan pendapat dan analisis fakta ilmiah Anda.',
      icon: <FileText className="w-6 h-6 text-brand-primary" />,
      colorClass: 'bg-brand-xlight border-brand-light/20',
      badge: 'Akademik',
    },
    {
      id: 'ARTIKEL_OPINI',
      title: 'Artikel Opini',
      desc: 'Tulis tulisan opini persuasif untuk media massa. Fokus pada kejelasan sudut pandang dan kekuatan retorika bahasa.',
      icon: <MessageSquare className="w-6 h-6 text-info" />,
      colorClass: 'bg-info-light border-info/20',
      badge: 'Jurnalistik',
    },
    {
      id: 'TEKS_ARGUMENTASI',
      title: 'Teks Argumentasi',
      desc: 'Tulis paragraf tanggapan kritis atas wacana polemik publik untuk melatih konsistensi struktur penulisan.',
      icon: <Landmark className="w-6 h-6 text-success" />,
      colorClass: 'bg-success-light border-success/20',
      badge: 'Kritis',
    },
    {
      id: 'LAPORAN',
      title: 'Laporan Hasil',
      desc: 'Tulis deskripsi objektif laporan pengamatan praktikum. Berlatih penulisan data dan kesimpulan bebas dari bias personal.',
      icon: <BarChart3 className="w-6 h-6 text-warning" />,
      colorClass: 'bg-warning-light border-warning/20',
      badge: 'Metodologis',
    },
    {
      id: 'CERITA_PENDEK',
      title: 'Cerita Pendek',
      desc: 'Tulis prosa naratif fiksi kreatif. Latih diksi puitis, dialog antar-karakter, dan keindahan estetika bahasa.',
      icon: <BookOpen className="w-6 h-6 text-rose-500" />,
      colorClass: 'bg-rose-50 border-rose-100',
      badge: 'Kreatif',
    },
  ];

  const handleSelectMode = (id: string) => {
    startSession(id);
    navigate('/editor');
  };

  const containerVariants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 220, damping: 20 } },
  };

  return (
    <div className="min-h-screen bg-gray-50 px-6 md:px-10 py-10 flex flex-col gap-6 max-w-screen-xl mx-auto w-full">
      {/* Page title */}
      <div>
        <h1 className="font-display font-extrabold text-2xl text-gray-900">Pilih Mode Latihan</h1>
        <p className="font-body text-sm text-gray-500 mt-1">Pilih tipe penulisan yang ingin Anda latih bersama AI Mentor hari ini</p>
      </div>

      {/* Modes Grid (3 columns on desktop, 1 on mobile) */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
      >
        {modes.map((mode) => (
          <motion.div key={mode.id} variants={itemVariants} className="h-full">
            <Card
              variant="interactive"
              onClick={() => handleSelectMode(mode.id)}
              className="p-6 flex flex-col justify-between h-full bg-white border border-gray-200 min-h-[220px]"
            >
              <div>
                {/* Top header row inside card */}
                <div className="flex justify-between items-center">
                  <div className={`p-3 rounded-md border ${mode.colorClass} flex items-center justify-center`}>
                    {mode.icon}
                  </div>
                  <span className="text-[10px] font-display font-bold uppercase tracking-wider text-gray-400">
                    {mode.badge}
                  </span>
                </div>

                {/* Draf title & description */}
                <h3 className="font-display font-extrabold text-sm text-gray-900 mt-4 leading-none">
                  {mode.title}
                </h3>
                <p className="font-body text-xs text-gray-600 mt-3 leading-relaxed">
                  {mode.desc}
                </p>
              </div>

              {/* Action Button trigger */}
              <div className="mt-6 pt-4 border-t border-gray-100 flex justify-end">
                <span className="text-xs text-brand-primary font-display font-bold flex items-center gap-1 group">
                  Mulai Menulis <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};
