import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAppStore } from '../store/useAppStore';

export const Splash: React.FC = () => {
  const navigate = useNavigate();
  const user = useAppStore((state) => state.user);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (user.onboarded) {
        navigate('/dashboard');
      } else {
        navigate('/onboarding');
      }
    }, 2500);

    return () => clearTimeout(timer);
  }, [navigate, user.onboarded]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-brand-primary to-brand-dark flex flex-col items-center justify-between py-16 px-6 text-white text-center">
      {/* Spacer */}
      <div />

      {/* Brand logo & tagline */}
      <div className="flex flex-col items-center gap-3">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="font-display font-extrabold text-[42px] tracking-tight flex items-center gap-2 select-none"
        >
          Verba<span className="text-xp">AI</span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 0.85, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3, ease: 'easeOut' }}
          className="font-body text-sm font-medium px-4 max-w-xs leading-relaxed"
        >
          Belajar Bahasa Indonesia jadi lebih percaya diri!
        </motion.p>
      </div>

      {/* Mascot illustration */}
      <motion.div
        initial={{ opacity: 0, y: 50, scale: 0.5 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{
          type: 'spring',
          stiffness: 260,
          damping: 20,
          delay: 0.6,
        }}
        className="w-[120px] h-[120px]"
      >
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full drop-shadow-lg"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Outer Ring Glow */}
          <circle cx="50" cy="50" r="45" fill="rgba(255,255,255,0.05)" />
          
          {/* Owl Body */}
          <rect x="25" y="30" width="50" height="50" rx="25" fill="#EEEDfE" />
          
          {/* Owl Head/Ears */}
          <path d="M25 35L35 20L45 30H55L65 20L75 35" fill="#EEEDfE" />
          
          {/* Owl Breast Feathers (Purple Accent) */}
          <path d="M42 62C46 65 54 65 58 62" stroke="#6C5CE7" strokeWidth="3" strokeLinecap="round" />
          <path d="M45 56C48 58 52 58 55 56" stroke="#6C5CE7" strokeWidth="3" strokeLinecap="round" />
          
          {/* Eyes Background (White Rings) */}
          <circle cx="38" cy="45" r="11" fill="white" />
          <circle cx="62" cy="45" r="11" fill="white" />
          
          {/* Pupils */}
          <circle cx="38" cy="45" r="5" fill="#1A1733" />
          <circle cx="62" cy="45" r="5" fill="#1A1733" />
          
          {/* Highlights in Eyes */}
          <circle cx="36" cy="43" r="2" fill="white" />
          <circle cx="60" cy="43" r="2" fill="white" />
          
          {/* Beak */}
          <path d="M47 50L53 50L50 56Z" fill="#FDCB6E" />
          
          {/* Cute Blush cheeks */}
          <circle cx="28" cy="51" r="3" fill="#E17055" opacity="0.4" />
          <circle cx="72" cy="51" r="3" fill="#E17055" opacity="0.4" />
        </svg>
      </motion.div>
    </div>
  );
};
