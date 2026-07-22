"use client";

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { useDateStore } from '@/hooks/useDateStore';
import { submitDateRequest } from '@/services/api';
import GlassCard from '../layout/GlassCard';
import { HeartPulse, CheckCircle2, Sparkles, Target, Clock } from 'lucide-react';

export default function Step6_Processing() {
  const state = useDateStore(); // On récupère tout l'état pour l'envoyer à l'API
  const [progress, setProgress] = useState(0);
  const [loadingText, setLoadingText] = useState("Analyse de compatibilité...");
  const [isSuccess, setIsSuccess] = useState(false);

  // Logique de la fausse barre de chargement et de l'appel API
  useEffect(() => {
    // Lancement de l'appel API en arrière-plan
    submitDateRequest(state).catch(console.error);

    // Animation de la barre de progression
    const interval = setInterval(() => {
      setProgress((old) => {
        const newProgress = old + 1;
        
        // Changement dynamique du texte
        if (newProgress === 30) setLoadingText("Consultation de Cupidon...");
        if (newProgress === 60) setLoadingText("Préparation du rendez-vous...");
        if (newProgress === 90) setLoadingText("Envoi de la demande...");
        
        if (newProgress >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsSuccess(true);
            triggerConfetti();
          }, 500);
          return 100;
        }
        return newProgress;
      });
    }, 40); // 40ms * 100 = ~4 secondes de chargement visuel

    return () => clearInterval(interval);
  }, []);

  const triggerConfetti = () => {
    const duration = 3000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval: any = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({
        ...defaults, particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 }
      });
      confetti({
        ...defaults, particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 }
      });
    }, 250);
  };

  return (
    <GlassCard className="py-16 text-center min-h-[400px] flex flex-col justify-center items-center">
      <AnimatePresence mode="wait">
        
        {!isSuccess ? (
          /* --- ÉCRAN DE CHARGEMENT --- */
          <motion.div
            key="loading"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, y: -20 }}
            className="w-full max-w-md mx-auto space-y-8"
          >
            <div className="mx-auto w-24 h-24 bg-rose-50 rounded-full flex items-center justify-center shadow-inner relative">
              <HeartPulse size={48} className="text-rose-500 animate-pulse" />
              <motion.div 
                animate={{ rotate: 360 }} 
                transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
                className="absolute inset-0 border-4 border-transparent border-t-rose-300 rounded-full"
              />
            </div>
            
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-slate-800 tracking-tight">
                {loadingText}
              </h2>
              
              {/* Barre de progression */}
              <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden shadow-inner">
                <motion.div 
                  className="h-full bg-rose-500"
                  initial={{ width: "0%" }}
                  animate={{ width: `${progress}%` }}
                  transition={{ ease: "linear" }}
                />
              </div>
              <p className="text-right text-sm font-medium text-slate-400">{progress}%</p>
            </div>
          </motion.div>
        ) : (
          /* --- ÉCRAN DE SUCCÈS --- */
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", bounce: 0.5 }}
            className="space-y-8 w-full"
          >
            <div className="mx-auto w-24 h-24 bg-green-50 text-green-500 rounded-full flex items-center justify-center shadow-inner">
              <CheckCircle2 size={56} />
            </div>

            <div className="space-y-2">
              <h1 className="text-4xl md:text-5xl font-extrabold text-slate-800 tracking-tight">
                C'est envoyé ! ❤️
              </h1>
              <p className="text-lg text-slate-500">
                Ta demande a bien été transmise à <span className="font-bold text-rose-500">Cupidon</span>. Prépare-toi !
              </p>
            </div>

            {/* Statistiques amusantes */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 pt-6 max-w-2xl mx-auto">
              <div className="bg-white/60 p-4 rounded-2xl border border-white shadow-sm flex flex-col items-center justify-center">
                <Target className="text-rose-400 mb-2" size={24} />
                <span className="text-2xl font-bold text-slate-800">{state.stats.noButtonTries}</span>
                <span className="text-xs font-semibold text-slate-500 uppercase text-center mt-1">Esquives de bouton</span>
              </div>
              
              <div className="bg-white/60 p-4 rounded-2xl border border-white shadow-sm flex flex-col items-center justify-center">
                <Sparkles className="text-yellow-400 mb-2" size={24} />
                <span className="text-2xl font-bold text-slate-800">{state.stats.fakeCompatibilityScore}%</span>
                <span className="text-xs font-semibold text-slate-500 uppercase text-center mt-1">Compatibilité</span>
              </div>

              <div className="bg-white/60 p-4 rounded-2xl border border-white shadow-sm flex flex-col items-center justify-center col-span-2 md:col-span-1">
                <Clock className="text-blue-400 mb-2" size={24} />
                <span className="text-xl font-bold text-slate-800">Parfait</span>
                <span className="text-xs font-semibold text-slate-500 uppercase text-center mt-1">Timing d'envoi</span>
              </div>
            </div>
          </motion.div>
        )}
        
      </AnimatePresence>
    </GlassCard>
  );
}