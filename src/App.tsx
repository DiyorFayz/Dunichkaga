import React, { useState, useEffect } from 'react';
import { WelcomeGate } from './components/WelcomeGate';
import { WishesHub } from './components/WishesHub';
import { SurpriseBox } from './components/SurpriseBox';
import { sound } from './utils/audio';
import { Heart } from 'lucide-react';

export const App: React.FC = () => {
  const [step, setStep] = useState<number>(1);

  useEffect(() => {
    // 1. Immediately start single-track background music on load
    sound.startBGM();

    // 2. Browser Autoplay policy resolver:
    // If suspended by browser policy before first user touch, resume immediately
    const unlockAndPlay = () => {
      sound.startBGM();
      window.removeEventListener('click', unlockAndPlay);
      window.removeEventListener('touchstart', unlockAndPlay);
      window.removeEventListener('pointerdown', unlockAndPlay);
      window.removeEventListener('scroll', unlockAndPlay);
    };

    window.addEventListener('click', unlockAndPlay, { passive: true });
    window.addEventListener('touchstart', unlockAndPlay, { passive: true });
    window.addEventListener('pointerdown', unlockAndPlay, { passive: true });
    window.addEventListener('scroll', unlockAndPlay, { passive: true });

    return () => {
      window.removeEventListener('click', unlockAndPlay);
      window.removeEventListener('touchstart', unlockAndPlay);
      window.removeEventListener('pointerdown', unlockAndPlay);
      window.removeEventListener('scroll', unlockAndPlay);
    };
  }, []);

  return (
    <div className="min-h-screen clay-bg-canvas flex flex-col justify-between relative selection:bg-rose-200">
      {/* Global Top Bar - Clean and uncluttered, no toggle button */}
      <header className="w-full max-w-5xl mx-auto px-3 sm:px-4 pt-3 pb-2 flex items-center justify-between z-20">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-2xl overflow-hidden border-2 border-white shadow-sm shrink-0 bg-peach-100">
            <img src="/images/national_dress.webp" alt="Dunichka" className="w-full h-full object-cover" />
          </div>
          <div>
            <h2 className="font-fredoka text-base sm:text-lg font-bold text-gray-800 leading-tight">
              Dunichka Hub
            </h2>
            <p className="text-[10px] sm:text-[11px] font-semibold text-rose-500">
              Birthday Edition 👑
            </p>
          </div>
        </div>

        {/* Step Indicator Progress Pills */}
        <div className="flex items-center gap-1 sm:gap-2 bg-white/80 px-2.5 sm:px-4 py-1 sm:py-1.5 rounded-full shadow-sm border border-white">
          <button
            onClick={() => { sound.playPop(); setStep(1); }}
            className={`text-[11px] sm:text-xs font-bold px-2 sm:px-3 py-1 rounded-full transition-all ${
              step === 1 ? 'bg-peach-400 text-white shadow-xs' : 'text-gray-500 hover:text-gray-800'
            }`}
          >
            1. Kirish
          </button>
          <span className="text-gray-300 text-xs">•</span>
          <button
            onClick={() => { sound.playPop(); setStep(2); }}
            className={`text-[11px] sm:text-xs font-bold px-2 sm:px-3 py-1 rounded-full transition-all ${
              step === 2 ? 'bg-lavender-400 text-white shadow-xs' : 'text-gray-500 hover:text-gray-800'
            }`}
          >
            2. Tilaklar
          </button>
          <span className="text-gray-300 text-xs">•</span>
          <button
            onClick={() => { sound.playPop(); setStep(3); }}
            className={`text-[11px] sm:text-xs font-bold px-2 sm:px-3 py-1 rounded-full transition-all ${
              step === 3 ? 'bg-amber-400 text-amber-900 shadow-xs' : 'text-gray-500 hover:text-gray-800'
            }`}
          >
            3. Sovg'a
          </button>
        </div>
      </header>

      {/* Main View Router */}
      <main className="flex-1 flex flex-col justify-center">
        {step === 1 && (
          <WelcomeGate onOpenWishes={() => setStep(2)} />
        )}
        {step === 2 && (
          <WishesHub onNext={() => setStep(3)} onBack={() => setStep(1)} />
        )}
        {step === 3 && (
          <SurpriseBox onRestart={() => setStep(1)} onBack={() => setStep(2)} />
        )}
      </main>

      {/* Global Footer */}
      <footer className="w-full py-3 px-2 text-center text-[11px] sm:text-xs text-gray-500 font-semibold z-10 flex items-center justify-center gap-1">
        <span>Cheksiz mehr bilan Dadam, Onam, Diyorbek va opang Sabrina nomidan</span>
        <Heart className="w-3 h-3 text-rose-500 fill-rose-500 inline" />
        <span>• Dunichka uchun</span>
      </footer>
    </div>
  );
};

export default App;
