import { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
}

export default function GlassCard({ children, className }: GlassCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={cn(
        "relative w-full max-w-2xl mx-auto p-8 md:p-12",
        "bg-white/40 backdrop-blur-md",
        "border border-white/60 shadow-2xl",
        "rounded-3xl overflow-hidden",
        className
      )}
    >
      {/* Léger reflet interne pour accentuer l'effet verre */}
      <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent pointer-events-none" />
      
      <div className="relative z-10">
        {children}
      </div>
    </motion.div>
  );
}