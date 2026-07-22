"use client";

import { useState, useEffect } from 'react';
// import { motion } from 'framer-motion';
import { motion, Variants } from 'framer-motion';
import { useDateStore } from '@/hooks/useDateStore';
import { ACTIVITIES, ROMANTIC_QUOTES } from '@/lib/constants';
import { Button } from '@/components/ui/button';
import GlassCard from '../layout/GlassCard';
import { Check, ChevronLeft, ChevronRight } from 'lucide-react';

// Configuration de l'animation en cascade pour la grille
const containerVariants: Variants = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1 // Délai d'apparition entre chaque carte
        }
    }
};

const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
};

export default function Step2_Activities() {
    const { activities, toggleActivity, nextStep, prevStep } = useDateStore();
    const [quote, setQuote] = useState("");

    // Charge une citation aléatoire au montage du composant
    useEffect(() => {
        setQuote(ROMANTIC_QUOTES[Math.floor(Math.random() * ROMANTIC_QUOTES.length)]);
    }, []);

    return (
        <GlassCard className="py-10 min-h-[500px] flex flex-col">

            {/* En-tête de l'étape */}
            <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center mb-10"
            >
                <h2 className="text-3xl md:text-4xl font-extrabold text-slate-800 mb-4 tracking-tight">
                    Que voudrais-tu <span className="text-rose-500">faire</span> ?
                </h2>
                <p className="text-slate-500 italic text-sm md:text-base px-4 h-6">
                    {quote}
                </p>
            </motion.div>

            {/* Grille responsive des activités */}
            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="show"
                className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mb-auto"
            >
                {ACTIVITIES.map((act) => {
                    const isSelected = activities.includes(act.id);

                    return (
                        <motion.div key={act.id} variants={itemVariants} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                            <button
                                onClick={() => toggleActivity(act.id)}
                                className={`relative w-full h-full p-4 rounded-2xl border-2 transition-all duration-300 flex flex-col items-center justify-center gap-3
                  ${isSelected
                                        ? 'border-rose-500 bg-rose-50 shadow-md shadow-rose-200/50'
                                        : 'border-white/60 bg-white/40 hover:border-rose-300 hover:bg-white/80'
                                    }
                `}
                            >
                                {/* Petite coche d'animation quand c'est sélectionné */}
                                {isSelected && (
                                    <motion.div
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1 }}
                                        className="absolute -top-2 -right-2 bg-rose-500 text-white p-1 rounded-full shadow-sm z-10"
                                    >
                                        <Check size={14} strokeWidth={3} />
                                    </motion.div>
                                )}

                                <span className="text-4xl filter drop-shadow-sm">{act.icon}</span>
                                <span className={`text-sm font-semibold text-center ${isSelected ? 'text-rose-700' : 'text-slate-600'}`}>
                                    {act.label}
                                </span>
                            </button>
                        </motion.div>
                    );
                })}
            </motion.div>

            {/* Navigation entre les étapes */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="flex justify-between items-center w-full mt-10 pt-6 border-t border-slate-200/50"
            >
                <Button
                    variant="ghost"
                    onClick={prevStep}
                    className="text-slate-500 hover:text-slate-800 hover:bg-slate-200/50 rounded-full px-6 transition-colors"
                >
                    <ChevronLeft className="mr-2 h-4 w-4" /> Retour
                </Button>

                <Button
                    onClick={nextStep}
                    disabled={activities.length === 0} // Désactivé si aucune activité n'est choisie
                    className="bg-slate-800 hover:bg-slate-900 text-white rounded-full px-8 py-6 shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    Continuer <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
            </motion.div>

        </GlassCard>
    );
}