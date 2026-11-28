import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { ClayBalloon, DunyoxonPhotoFrame } from './ClayElements';
import { sound } from '../utils/audio';
import { Sparkles, Heart, Gift, ArrowRight } from 'lucide-react';

interface WelcomeGateProps {
  onOpenWishes: () => void;
}

export const WelcomeGate: React.FC<WelcomeGateProps> = ({ onOpenWishes }) => {
  useEffect(() => {
    sound.playMagicChime();

    // Mobile-optimized confetti (lower particle count so Android doesn't lag)
    try {
      confetti({
        particleCount: 75,
        spread: 60,
        origin: { y: 0.7 },
        colors: ['#FFAAA6', '#FF8B94', '#A8E6CF', '#DCEDC1', '#FFD3B6', '#C3B1E1'],
        disableForReducedMotion: true,
      });
    } catch {
      // safe fallback
    }
  }, []);

  const handleStart = () => {
    sound.playPop();
    onOpenWishes();
  };

  return (
    <div className="relative min-h-[85vh] flex flex-col items-center justify-between py-5 px-3 sm:px-4 max-w-4xl mx-auto overflow-hidden gpu-accelerated">
      {/* Lightweight background ambient clay balloons */}
      <div className="absolute top-4 left-2 sm:left-8 pointer-events-none z-0">
        <ClayBalloon color="peach" size={56} delay={0} />
      </div>
      <div className="absolute top-6 right-2 sm:right-8 pointer-events-none z-0">
        <ClayBalloon color="mint" size={58} delay={0.6} />
      </div>

      {/* Floating Stars and Soft Decor */}
      <div className="absolute top-1/4 left-3 text-2xl select-none opacity-70 pointer-events-none hidden sm:block">
        🌟
      </div>
      <div className="absolute top-1/3 right-4 text-2xl select-none opacity-70 pointer-events-none hidden sm:block">
        🧁
      </div>

      {/* Header Badge */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="text-center z-10 pt-1"
      >
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full clay-card-peach text-rose-800 font-bold text-xs sm:text-sm mb-2 shadow-sm">
          <Sparkles className="w-3.5 h-3.5 text-amber-500 animate-spin" style={{ animationDuration: '4s' }} />
          <span>Maxsus Bayram Sahifasi</span>
          <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 animate-pulse" />
        </div>
        
        <h1 className="font-fredoka text-3xl sm:text-5xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-rose-500 via-purple-600 to-amber-500 tracking-tight leading-tight">
          Dunyoxon Birthday Hub
        </h1>
        <p className="mt-1.5 text-xs sm:text-sm md:text-base text-gray-600 max-w-md mx-auto font-medium px-2">
          Dadam, onam, akasi Diyorbek va singlisi Sabrina tomonidan <span className="font-bold text-rose-600">Dunyoxon</span> uchun tayyorlangan sehrli tabriklar maskani! 🎂✨
        </p>
      </motion.div>

      {/* Central National Dress Photo in 3D Clay Frame */}
      <motion.div
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 220, damping: 20, delay: 0.15 }}
        className="relative my-3 sm:my-5 flex flex-col items-center z-10"
      >
        <div className="relative">
          <DunyoxonPhotoFrame
            src="/images/national_dress.webp"
            alt="Dunichka milliy libosda"
            size={220}
            className="shadow-clay"
          />
        </div>

        {/* Name Plate: "Dunichka tug'ilgan kuning bilan!" */}
        <motion.div
          initial={{ y: 15, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-3.5 px-5 py-2.5 clay-card-lavender rounded-3xl flex items-center gap-2 border-2 border-white shadow-md text-center"
        >
          <span className="text-lg">👑</span>
          <span className="font-fredoka text-lg sm:text-2xl font-bold text-purple-950 tracking-wide">
            Dunichka tug'ilgan kuning bilan!
          </span>
          <span className="text-lg">🌸</span>
        </motion.div>

        <p className="mt-2 text-xs sm:text-sm text-gray-500 font-medium italic text-center px-4">
          Doimo baxt, sog'lik va yorqin tabassum senga hamroh bo'lsin! ✨
        </p>
      </motion.div>

      {/* Bottom Action Navigation */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.4 }}
        className="w-full flex flex-col items-center gap-2.5 z-10 pb-3"
      >
        <button
          onClick={handleStart}
          className="clay-button clay-button-peach px-7 sm:px-9 py-3.5 text-base sm:text-lg rounded-full shadow-md group flex items-center gap-2.5 w-[90%] sm:w-auto"
        >
          <Gift className="w-5 h-5 text-yellow-200" />
          <span>Tabriklarni ochish</span>
          <span className="text-xl">🎁</span>
          <ArrowRight className="w-4 h-4 ml-0.5 group-hover:translate-x-1 transition-transform" />
        </button>

        <span className="text-[11px] text-gray-400 font-semibold tracking-wider uppercase">
          1-qadam / 3 ta quvnoq sahifa
        </span>
      </motion.div>
    </div>
  );
};
