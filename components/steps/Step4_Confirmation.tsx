"use client";

import { motion } from 'framer-motion';
import { useDateStore } from '@/hooks/useDateStore';
import { Button } from '@/components/ui/button';
import GlassCard from '../layout/GlassCard';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"; // Note: Si tu n'as pas alert-dialog, utilise Dialog
import { Heart, Pencil, XCircle, AlertTriangle } from 'lucide-react';

export default function Step4_Confirmation() {
  const { nextStep, prevStep, cancelRequest } = useDateStore();

  return (
    <GlassCard className="py-12 text-center">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="space-y-8"
      >
        <div className="mx-auto w-20 h-20 bg-rose-50 text-rose-500 rounded-full flex items-center justify-center shadow-inner">
          <Heart size={40} className="fill-current animate-pulse" />
        </div>

        <h2 className="text-3xl md:text-4xl font-extrabold text-slate-800 tracking-tight">
          Es-tu <span className="text-rose-500">certain(e)</span> de vouloir <br /> accepter ce rendez-vous ?
        </h2>

        <div className="flex flex-col gap-4 max-w-sm mx-auto pt-4">
          <Button
            onClick={nextStep}
            size="lg"
            className="bg-rose-500 hover:bg-rose-600 text-white rounded-full py-7 text-xl shadow-lg hover:shadow-rose-500/25 transition-all"
          >
            Oui, je valide ! ❤️
          </Button>

          <Button
            onClick={() => prevStep()} // Retourne à l'étape 3 (Logistique)
            variant="outline"
            className="rounded-full py-6 border-slate-200 text-slate-600 hover:bg-slate-50"
          >
            <Pencil className="mr-2 h-4 w-4" /> Modifier mes choix
          </Button>

          {/* Bouton Annuler avec Dialogue de confirmation */}
          <AlertDialog>
            {/* On retire "asChild" et le composant Button pour éviter le conflit HTML */}
            <AlertDialogTrigger className="inline-flex w-full items-center justify-center rounded-full py-4 mt-2 text-sm font-medium text-slate-400 hover:text-red-500 hover:bg-red-50 transition-colors focus:outline-none">
              <XCircle className="mr-2 h-5 w-5" /> Annuler la demande
            </AlertDialogTrigger>
            <AlertDialogContent className="rounded-3xl border-none shadow-2xl">
              <AlertDialogHeader>
                <div className="flex items-center gap-2 text-red-500 mb-2">
                  <AlertTriangle size={24} />
                  <AlertDialogTitle className="text-2xl font-bold">Attention</AlertDialogTitle>
                </div>
                <AlertDialogDescription className="text-slate-600 text-lg">
                  Cette action est <span className="font-bold text-red-500">définitive</span>.<br />
                  Il sera impossible de revenir en arrière.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter className="mt-6">
                <AlertDialogCancel className="rounded-full py-6 border-slate-200">Retour</AlertDialogCancel>
                <AlertDialogAction
                  onClick={() => cancelRequest()}
                  className="rounded-full py-6 bg-red-500 hover:bg-red-600"
                >
                  Confirmer l'annulation
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </motion.div>
    </GlassCard>
  );
}