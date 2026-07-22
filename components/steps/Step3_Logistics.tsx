"use client";

// import { motion } from 'framer-motion';
import { motion, AnimatePresence } from 'framer-motion';
import { useDateStore } from '@/hooks/useDateStore';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Slider } from '@/components/ui/slider';
import GlassCard from '../layout/GlassCard';
import { ChevronLeft, ChevronRight, Clock, Flame, CalendarHeart } from 'lucide-react';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';

export default function Step3_Logistics() {
    const { date, setDate, time, setTime, motivation, setMotivation, nextStep, prevStep } = useDateStore();

    // On empêche de sélectionner une date dans le passé
    const isDateDisabled = (day: Date) => {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        return day < today;
    };

    // Fonction pour déterminer le texte élégant en fonction du score
    const getMotivationLabel = (value: number) => {
        if (value <= 15) return "Timide intrigue...";
        if (value <= 35) return "Douce curiosité";
        if (value <= 55) return "Agréable perspective";
        if (value <= 75) return "L'impatience monte !";
        if (value <= 95) return "Des papillons dans le ventre";
        return "Je compte les secondes ! 😍";
    };
    return (
        <GlassCard className="py-10 min-h-[500px] flex flex-col">

            {/* En-tête */}
            <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center mb-8"
            >
                <h2 className="text-3xl md:text-4xl font-extrabold text-slate-800 mb-2 tracking-tight">
                    Bloque la <span className="text-rose-500">date</span> 📅
                </h2>
                <p className="text-slate-500">Quand seras-tu disponible pour cette aventure ?</p>
            </motion.div>

            {/* Contenu principal en 2 colonnes (Desktop) */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="flex flex-col md:flex-row gap-8 items-start mb-auto w-full max-w-3xl mx-auto"
            >
                {/* Colonne Gauche : Calendrier */}
                <div className="flex-1 w-full bg-white/50 p-4 rounded-2xl border border-white/60 shadow-sm flex flex-col items-center">
                    <div className="flex items-center gap-2 mb-4 text-slate-700 font-semibold w-full">
                        <CalendarHeart className="text-rose-500" size={20} />
                        <span>Le jour J</span>
                    </div>
                    <Calendar
                        mode="single"
                        selected={date || undefined}
                        onSelect={(d) => setDate(d || null)}
                        disabled={isDateDisabled}
                        locale={fr}
                        className="rounded-md"
                    />
                </div>

                {/* Colonne Droite : Heure & Motivation */}
                <div className="flex-1 w-full space-y-6">

                    {/* Sélecteur d'heure */}
                    <div className="bg-white/50 p-6 rounded-2xl border border-white/60 shadow-sm">
                        <div className="flex items-center gap-2 mb-4 text-slate-700 font-semibold">
                            <Clock className="text-rose-500" size={20} />
                            <span>À quelle heure ?</span>
                        </div>
                        <input
                            type="time"
                            value={time}
                            onChange={(e) => setTime(e.target.value)}
                            className="w-full bg-white border border-slate-200 text-slate-800 rounded-xl px-4 py-3 outline-none focus:border-rose-400 focus:ring-2 focus:ring-rose-200 transition-all font-medium text-lg"
                        />
                    </div>

                    {/* Slider de motivation */}
                    <div className="bg-white/50 p-6 rounded-2xl border border-white/60 shadow-sm">
                        <div className="flex justify-between items-end mb-6">
                            <div className="flex items-center gap-2 text-slate-700 font-semibold">
                                <Flame className={motivation > 80 ? "text-rose-500" : "text-orange-400"} size={20} />
                                <span>Niveau de motivation</span>
                            </div>
                            {/* On ajoute un fallback (|| 50) pour s'assurer qu'il y a toujours un chiffre à afficher */}
                            <span className="text-2xl font-bold text-rose-500">{motivation ?? 50}%</span>
                        </div>

                        <Slider
                            value={[motivation ?? 50]}
                            max={100}
                            step={1}
                            // On accepte n'importe quel type en entrée (any) pour faire taire l'erreur TypeScript
                            onValueChange={(val: any) => {
                                // On s'adapte dynamiquement : si c'est un tableau on prend le premier élément, sinon on prend la valeur brute
                                const newValue = Array.isArray(val) ? val[0] : val;
                                setMotivation(newValue);
                            }}
                            className="w-full"
                        />

                        {/* Zone des emojis avec le texte dynamique au centre */}
                        <div className="flex justify-between items-center w-full mt-4 text-2xl relative h-8">
                            <span className="opacity-70 transition-opacity hover:opacity-100 cursor-help" title="Juste pour voir">🙂</span>

                            {/* Le texte dynamique au centre avec animation de fondu */}
                            <AnimatePresence mode="wait">
                                <motion.span
                                    key={getMotivationLabel(motivation ?? 50)}
                                    initial={{ opacity: 0, y: 5 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -5 }}
                                    transition={{ duration: 0.2 }}
                                    className="absolute left-1/2 -translate-x-1/2 text-sm font-medium text-rose-400 italic text-center w-full pointer-events-none"
                                >
                                    {getMotivationLabel(motivation ?? 50)}
                                </motion.span>
                            </AnimatePresence>

                            <span className="opacity-70 transition-opacity hover:opacity-100 cursor-help" title="Trop hâte !">😍</span>
                        </div>

                        {/* <div className="flex justify-between w-full mt-4 text-2xl">
                            <span className="opacity-70 transition-opacity hover:opacity-100 cursor-help" title="Juste pour voir">🙂</span>
                            <span className="opacity-70 transition-opacity hover:opacity-100 cursor-help" title="Trop hâte !">😍</span>
                        </div> */}
                    </div>
                </div>
            </motion.div>

            {/* Navigation */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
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
                    disabled={!date} // On bloque si aucune date n'est choisie
                    className="bg-slate-800 hover:bg-slate-900 text-white rounded-full px-8 py-6 shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    Continuer <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
            </motion.div>

        </GlassCard>
    );
}