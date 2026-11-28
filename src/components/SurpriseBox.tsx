import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { ClayGiftBox } from './ClayElements';
import { sound } from '../utils/audio';
import { Sparkles, Heart, RotateCcw, Award, CheckCircle, ArrowLeft } from 'lucide-react';

interface SurpriseBoxProps {
  onRestart: () => void;
  onBack: () => void;
}

export const SurpriseBox: React.FC<SurpriseBoxProps> = ({ onRestart, onBack }) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  const handleOpenBox = () => {
    if (!isOpen) {
      sound.playMagicChime();
      setTimeout(() => sound.playApplause(), 400);

      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#FF6B6B', '#4ECDC4', '#FFE66D', '#A06CD5', '#FF8B94'],
        });
      } catch {}

      setIsOpen(true);
    } else {
      sound.playPop();
      setIsOpen(false);
    }
  };

  return (
    <div className="relative min-h-[85vh] py-5 px-3 sm:px-4 max-w-4xl mx-auto flex flex-col items-center justify-between overflow-hidden gpu-accelerated">
      {/* Top Banner */}
      <div className="text-center z-10 pt-1">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full clay-card-peach text-rose-800 font-bold text-xs uppercase tracking-wider mb-2">
          <Sparkles className="w-3.5 h-3.5 text-amber-500 animate-spin" style={{ animationDuration: '3s' }} />
          <span>3-sahifa: Maxsus Syurpriz</span>
        </div>

        <h2 className="font-fredoka text-2xl sm:text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-rose-500 to-amber-500 tracking-tight leading-tight">
          Happy Birthday, Dunichka! 🎉
        </h2>
        <p className="mt-1 text-xs sm:text-sm md:text-base text-gray-600 max-w-sm mx-auto">
          Qutichaning ustiga bosing va butun oilangizdan atalgan maxsus syurprizni kashf eting!
        </p>
      </div>

      {/* Central Mystery Box Interactive Area */}
      <div className="my-4 flex flex-col items-center justify-center z-10 w-full">
        <div className="relative flex flex-col items-center">
          <ClayGiftBox
            isOpen={isOpen}
            onClick={handleOpenBox}
            size={160}
            className="hover:scale-105 active:scale-95 transition-transform"
          />

          {!isOpen && (
            <div
              className="mt-3 px-4 py-2 clay-card-peach rounded-2xl text-xs sm:text-sm font-bold text-rose-700 shadow-sm flex items-center gap-1.5 cursor-pointer"
              onClick={handleOpenBox}
            >
              <span>🎁 Qutichani ochish uchun bosing!</span>
            </div>
          )}
        </div>

        {/* Revealed Content from Mystery Box */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="mt-4 w-full max-w-lg clay-card p-4 sm:p-7 text-center relative border-3 border-white shadow-xl bg-gradient-to-br from-white/95 via-rose-50/90 to-amber-50/95"
            >
              {/* Badge Certificate */}
              <div className="mx-auto w-14 h-14 rounded-2xl bg-gradient-to-tr from-amber-400 to-yellow-300 flex items-center justify-center shadow-md -mt-11 mb-2 border-2 border-white">
                <Award className="w-8 h-8 text-amber-900" />
              </div>

              <span className="text-[11px] font-extrabold uppercase tracking-widest text-amber-700 bg-amber-100/90 px-3 py-1 rounded-full border border-amber-200">
                Oltin Qalb Sohibasi Diplomi 📜
              </span>

              <h3 className="font-fredoka text-xl sm:text-2xl font-extrabold text-gray-800 mt-2">
                Dunichka — Dunyodagi Eng Suyukli Qizaloq!
              </h3>

              {/* Family Mini Gallery Collage inside surprise */}
              <div className="grid grid-cols-3 gap-2 my-3">
                <div className="h-20 sm:h-24 rounded-xl overflow-hidden shadow-sm border-2 border-white">
                  <img src="/images/dad_mom_complex.webp" alt="Dadam va onam bilan" className="w-full h-full object-cover" />
                </div>
                <div className="h-20 sm:h-24 rounded-xl overflow-hidden shadow-sm border-2 border-white">
                  <img src="/images/national_dress.webp" alt="Dunichka milliy libosda" className="w-full h-full object-cover" />
                </div>
                <div className="h-20 sm:h-24 rounded-xl overflow-hidden shadow-sm border-2 border-white">
                  <img src="/images/cafe_family.webp" alt="Sabrina va Diyorbek bilan" className="w-full h-full object-cover" />
                </div>
              </div>

              {/* Family Blessings */}
              <div className="my-2.5 p-3 rounded-2xl bg-white/90 shadow-inner border border-rose-100 text-left text-[11px] sm:text-xs text-gray-700 space-y-1.5">
                <p className="flex items-start gap-1.5">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                  <span><b>Dadamdan:</b> "Har bir orzuying ro'yobga oshsin, qizim! Doim yuksak cho'qqilarni zabt et!"</span>
                </p>
                <p className="flex items-start gap-1.5">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                  <span><b>Onamdan:</b> "Har bir kuning fayz va quvonchga to'lsin, mening shirin erkatoyim!"</span>
                </p>
                <p className="flex items-start gap-1.5">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                  <span><b>Akang Diyorbekdan:</b> "Orzularing sari olg'a! Akang senga doimo sodiq suyanchiq!"</span>
                </p>
                <p className="flex items-start gap-1.5">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                  <span><b>Opang Sabrinadan:</b> "Mening erka va shirin singilcham, tug'ilgan kuning bilan! Seni butun dunyodan ham ko'proq yaxshi ko'raman!"</span>
                </p>
              </div>

              <div className="p-2.5 bg-gradient-to-r from-peach-100 via-rose-100 to-lavender-100 rounded-xl text-xs sm:text-sm font-fredoka font-bold text-rose-800 flex items-center justify-center gap-1.5 border border-white">
                <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 animate-pulse" />
                <span>Tug'ilgan kuning qutlug' bo'lsin, Dunichka!</span>
                <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 animate-pulse" />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Navigation and Restart Buttons */}
      <div className="w-full flex items-center justify-between gap-3 pt-3 border-t border-rose-100 z-10">
        <button
          onClick={() => {
            sound.playPop();
            onBack();
          }}
          className="clay-button clay-button-lavender px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm flex items-center gap-1.5"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Tabriklarga qaytish</span>
        </button>

        <button
          onClick={() => {
            sound.playPop();
            onRestart();
          }}
          className="clay-button clay-button-gold px-5 sm:px-7 py-3 rounded-full text-xs sm:text-base flex items-center gap-2 shadow-md"
        >
          <RotateCcw className="w-4 h-4 text-amber-900" />
          <span>Boshidan boshlash 💫</span>
        </button>
      </div>
    </div>
  );
};
