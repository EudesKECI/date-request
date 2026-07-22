import { motion } from 'framer-motion';
import { useDateStore } from '@/hooks/useDateStore';
import { Button } from '@/components/ui/button';
import { Heart } from 'lucide-react';
import GlassCard from '../layout/GlassCard';

export default function Step0_Welcome() {
  const nextStep = useDateStore((state) => state.nextStep);

  return (
    <GlassCard className="text-center py-16">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.2 }}
        className="mx-auto w-20 h-20 bg-rose-100 text-rose-500 rounded-full flex items-center justify-center mb-8 shadow-inner"
      >
        <Heart size={40} className="fill-current" />
      </motion.div>

      <motion.h1 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="text-4xl md:text-5xl font-extrabold text-slate-800 tracking-tight mb-4"
      >
        J'ai une question <br className="hidden md:block" />
        <span className="text-rose-500">très importante</span> ❤️
      </motion.h1>

      <motion.p 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="text-slate-500 mb-10 text-lg"
      >
        Prends ton temps, mais ne me fais pas trop languir...
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
      >
        <Button 
          onClick={nextStep}
          size="lg"
          className="bg-rose-500 hover:bg-rose-600 text-white rounded-full px-8 py-6 text-lg shadow-lg hover:shadow-rose-500/25 transition-all"
        >
          Commencer l'expérience
        </Button>
      </motion.div>
    </GlassCard>
  );
}