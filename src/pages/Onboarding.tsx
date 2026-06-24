import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAppStore } from '../store/useAppStore';
import { Lightbulb, LayoutGrid, Award, SpellCheck, Check } from 'lucide-react';
import { Button, Card, Input } from '../components/atoms';

export const Onboarding: React.FC = () => {
  const navigate = useNavigate();
  const setOnboarded = useAppStore((state) => state.setOnboarded);

  const [name, setName] = useState('');
  const [selectedFocus, setSelectedFocus] = useState<string[]>([]);

  const focusCards = [
    {
      id: 'ide',
      title: 'Ide & Perencanaan',
      desc: 'Pengembangan gagasan, kejelasan pendapat, relevansi opini.',
      icon: <Lightbulb className="w-6 h-6 text-brand-primary" />,
    },
    {
      id: 'struktur',
      title: 'Struktur & Organisasi',
      desc: 'Kohesi tulisan, kelogisan alur, struktur pembuka & penutup.',
      icon: <LayoutGrid className="w-6 h-6 text-brand-primary" />,
    },
    {
      id: 'kata',
      title: 'Pilihan Kata (Diksi)',
      desc: 'Ketepatan kata baku, kosakata ilmiah, gaya bahasa.',
      icon: <Award className="w-6 h-6 text-brand-primary" />,
    },
    {
      id: 'ejaan',
      title: 'Tata Bahasa & Ejaan',
      desc: 'Tanda baca (PUEBI), huruf kapital, konjugasi kalimat.',
      icon: <SpellCheck className="w-6 h-6 text-brand-primary" />,
    },
  ];

  const handleToggle = (id: string) => {
    if (selectedFocus.includes(id)) {
      setSelectedFocus(selectedFocus.filter((f) => f !== id));
    } else {
      setSelectedFocus([...selectedFocus, id]);
    }
  };

  const handleContinue = () => {
    if (selectedFocus.length >= 1) {
      setOnboarded(name.trim(), selectedFocus);
      navigate('/dashboard');
    }
  };

  const containerVariants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.08 } },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 15 },
    show: { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 260, damping: 20 } },
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-brand-xlight flex items-center justify-center py-12 px-6">
      <div className="w-full max-w-3xl">
        {/* Header */}
        <div className="text-center mb-10">
          <span className="font-display font-extrabold text-3xl text-brand-primary tracking-tight">
            Verba<span className="text-gray-900">AI</span>
          </span>
          <div className="flex items-center gap-1.5 justify-center mt-6 mb-4">
            <div className="w-8 h-2.5 bg-brand-primary rounded-full" />
            <div className="w-2.5 h-2.5 bg-gray-200 rounded-full" />
            <div className="w-2.5 h-2.5 bg-gray-200 rounded-full" />
          </div>
          <h1 className="font-display font-extrabold text-2xl md:text-3xl text-gray-900 leading-tight">
            Mau fokus ke bagian mana?
          </h1>
          <p className="font-body text-sm text-gray-600 leading-relaxed mt-2 max-w-md mx-auto">
            Pilih fokus belajarmu. Bisa diubah kapan saja di halaman profil.
          </p>
        </div>

        {/* Name Input */}
        <div className="max-w-sm mx-auto mb-8">
          <Input
            label="Siapa namamu?"
            placeholder="Masukkan nama panggilan Anda..."
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full"
          />
        </div>

        {/* Grid focus area */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {focusCards.map((card) => {
            const isSelected = selectedFocus.includes(card.id);
            return (
              <motion.div key={card.id} variants={cardVariants} className="h-full">
                <Card
                  variant="flat"
                  onClick={() => handleToggle(card.id)}
                  className={`p-5 h-full relative flex flex-col items-start text-left cursor-pointer border-2 transition-all duration-200 ${
                    isSelected
                      ? 'border-brand-primary bg-brand-xlight shadow-md'
                      : 'border-gray-200 bg-white hover:border-brand-primary/40 hover:shadow-sm'
                  }`}
                >
                  {isSelected && (
                    <div className="absolute top-3 right-3 w-5 h-5 bg-brand-primary rounded-full flex items-center justify-center text-white shadow-sm">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </div>
                  )}
                  <div className="mb-4 bg-white p-2.5 rounded-md border border-gray-100 shadow-sm">
                    {card.icon}
                  </div>
                  <h3 className="font-display font-bold text-sm text-gray-900 leading-tight">
                    {card.title}
                  </h3>
                  <p className="font-body text-xs text-gray-600 mt-1.5 leading-relaxed">
                    {card.desc}
                  </p>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>

        {/* CTA Button */}
        <div className="mt-10 flex justify-center">
          <Button
            variant="primary"
            onClick={handleContinue}
            disabled={selectedFocus.length === 0}
            className="px-12 py-3 text-base"
          >
            Lanjutkan →
          </Button>
        </div>
      </div>
    </div>
  );
};
