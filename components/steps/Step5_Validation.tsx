"use client";

import { motion } from 'framer-motion';
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useDateStore } from '@/hooks/useDateStore';
import { ACTIVITIES } from '@/lib/constants';
import { Button } from '@/components/ui/button';
import GlassCard from '../layout/GlassCard';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';
import { CheckCircle2, User, Mail, Sparkles } from 'lucide-react';

// Schéma de validation Zod
const formSchema = z.object({
  firstName: z.string().min(2, "Le prénom est trop court"),
  email: z.string().email("Email invalide"),
});

export default function Step5_Validation() {
  const { activities, date, time, motivation, setUserInfo, nextStep } = useDateStore();

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(formSchema),
  });

  const onSubmit = (data: any) => {
    setUserInfo(data.firstName, data.email);
    nextStep(); // Passe à l'étape de processing (Cupidon)
  };

  return (
    <GlassCard className="py-8 max-w-3xl">
      <div className="grid md:grid-cols-2 gap-8 items-start">
        
        {/* Colonne Gauche : Carte Récapitulative */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
            <CheckCircle2 className="text-rose-500" /> Ton programme
          </h2>
          
          <div className="bg-rose-50/50 border border-rose-100 rounded-3xl p-6 space-y-4 shadow-inner">
            {/* Activités */}
            <div className="flex flex-wrap gap-2">
              {ACTIVITIES.filter(a => activities.includes(a.id)).map(a => (
                <span key={a.id} className="bg-white/80 px-3 py-1 rounded-full text-xs font-semibold text-rose-600 border border-rose-200">
                  {a.icon} {a.label}
                </span>
              ))}
            </div>

            {/* Date & Heure */}
            <div className="text-slate-700 space-y-1">
              <p className="text-sm font-medium opacity-60 uppercase tracking-widest">Rendez-vous le</p>
              <p className="text-xl font-bold">
                {date ? format(date, "EEEE d MMMM", { locale: fr }) : "Date non définie"}
              </p>
              <p className="text-lg font-medium text-rose-500">à {time.replace(':', 'h')}</p>
            </div>

            {/* Motivation */}
            <div className="pt-2">
              <p className="text-sm font-medium opacity-60 mb-2 uppercase tracking-widest">Niveau d'excitation</p>
              <div className="w-full bg-white rounded-full h-2 overflow-hidden border border-rose-100">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${motivation}%` }}
                  className="h-full bg-gradient-to-r from-rose-400 to-rose-500"
                />
              </div>
              <p className="text-right text-xs font-bold mt-1 text-rose-500">{motivation}%</p>
            </div>
          </div>
        </div>

        {/* Colonne Droite : Formulaire */}
        <div className="space-y-6">
          <h3 className="text-2xl font-bold text-slate-800">Derniers détails ✨</h3>
          
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-600 flex items-center gap-2">
                <User size={16} /> Prénom
              </label>
              <input
                {...register("firstName")}
                placeholder="Ton joli prénom"
                className="w-full bg-white/60 border border-slate-200 rounded-2xl px-4 py-4 outline-none focus:border-rose-400 focus:ring-2 focus:ring-rose-100 transition-all"
              />
              {errors.firstName && <p className="text-red-500 text-xs px-2">{errors.firstName.message as string}</p>}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-600 flex items-center gap-2">
                <Mail size={16} /> Email
              </label>
              <input
                {...register("email")}
                placeholder="Pour recevoir l'invitation"
                className="w-full bg-white/60 border border-slate-200 rounded-2xl px-4 py-4 outline-none focus:border-rose-400 focus:ring-2 focus:ring-rose-100 transition-all"
              />
              {errors.email && <p className="text-red-500 text-xs px-2">{errors.email.message as string}</p>}
            </div>

            <Button 
              type="submit"
              className="w-full bg-slate-800 hover:bg-slate-900 text-white rounded-full py-7 text-lg shadow-xl mt-4 group"
            >
              Valider ma demande <Sparkles className="ml-2 group-hover:animate-spin" size={18} />
            </Button>
          </form>
        </div>
      </div>
    </GlassCard>
  );
}