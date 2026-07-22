// "use client";

// import { useState, useRef } from 'react';
// import { motion, AnimatePresence } from 'framer-motion';
// import { useDateStore } from '@/hooks/useDateStore';
// import { FUNNY_NO_MESSAGES, MAX_ESCAPE_TRIES } from '@/lib/constants';
// import { Button } from '@/components/ui/button';
// import GlassCard from '../layout/GlassCard';
// import { toast } from 'sonner';

// interface HeartPop {
//   id: number;
//   x: number;
//   y: number;
// }

// export default function Step1_TheQuestion() {
//   const nextStep = useDateStore((state) => state.nextStep);
//   const incrementNoTries = useDateStore((state) => state.incrementNoTries);
//   const noButtonTries = useDateStore((state) => state.stats.noButtonTries);

//   const [position, setPosition] = useState({ x: 0, y: 0 });
//   const [currentMessage, setCurrentMessage] = useState("🙈 Non");
//   const [hearts, setHearts] = useState<HeartPop[]>([]);
//   const containerRef = useRef<HTMLDivElement>(null);

//   // Génère de petits cœurs éphémères autour du bouton
//   const spawnHearts = (buttonX: number, buttonY: number) => {
//     const newHearts = Array.from({ length: 5 }).map((_, i) => ({
//       id: Date.now() + i,
//       x: buttonX + (Math.random() * 100 - 50),
//       y: buttonY + (Math.random() * 100 - 50),
//     }));
//     setHearts((prev) => [...prev, ...newHearts]);

//     // Nettoyage automatique des cœurs après l'animation
//     setTimeout(() => {
//       setHearts((prev) => prev.filter((h) => !newHearts.find((nh) => nh.id === h.id)));
//     }, 1000);
//   };

//   const handleNoHover = (e: React.MouseEvent<HTMLButtonElement>) => {
//     // Si on a atteint la limite, le bouton redevient normal et cliquable
//     if (noButtonTries >= MAX_ESCAPE_TRIES) return;

//     incrementNoTries();

//     // Changement de message aléatoire
//     const randomMsg = FUNNY_NO_MESSAGES[Math.floor(Math.random() * FUNNY_NO_MESSAGES.length)];
//     setCurrentMessage(randomMsg);

//     // Calcul de la zone de fuite sécurisée à l'intérieur de la GlassCard
//     if (containerRef.current) {
//       const container = containerRef.current.getBoundingClientRect();
//       const buttonWidth = 140; // Largeur approximative estimée du bouton
//       const buttonHeight = 50;

//       // Calcul de positions aléatoires relatives restées dans les limites de la carte
//       const maxX = (container.width / 2) - buttonWidth;
//       const minX = -(container.width / 2) + buttonWidth;
//       const maxY = (container.height / 2) - buttonHeight;
//       const minY = -(container.height / 2) + buttonHeight;

//       const randomX = Math.random() * (maxX - minX) + minX;
//       const randomY = Math.random() * (maxY - minY) + minY;

//       setPosition({ x: randomX, y: randomY });
//       spawnHearts(randomX, randomY);
//     }
//   };

//   const handleNoClick = () => {
//     if (noButtonTries >= MAX_ESCAPE_TRIES) {
//       toast.error("Bien tenté ! Mais le destin réclame un OUI... 😉");
//     }
//   };

//   return (
//     <GlassCard className="text-center py-12 min-h-[450px] flex flex-col justify-between">
//       <div ref={containerRef} className="relative w-full flex-grow flex flex-col justify-center items-center">

//         {/* Titre de la question */}
//         <motion.h2
//           initial={{ opacity: 0, y: -10 }}
//           animate={{ opacity: 1, y: 0 }}
//           className="text-3xl md:text-4xl font-extrabold text-slate-800 mb-12"
//         >
//           Veux-tu partir en <span className="text-rose-500">date</span> avec moi ?
//         </motion.h2>

//         {/* Zone des boutons d'action */}
//         <div className="flex flex-col sm:flex-row items-center justify-center gap-6 w-full min-h-[150px] relative">

//           {/* Bouton OUI */}
//           <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
//             <Button
//               onClick={nextStep}
//               size="lg"
//               className="bg-rose-500 hover:bg-rose-600 text-white font-bold rounded-full px-10 py-7 text-xl shadow-md transition-all"
//             >
//               ❤️ Oui !
//             </Button>
//           </motion.div>

//           {/* Bouton NON avec logique de fuite */}
//           <motion.div
//             animate={{ x: position.x, y: position.y }}
//             transition={{ type: "spring", stiffness: 300, damping: 20 }}
//             className="absolute sm:relative"
//           >
//             <Button
//               onMouseEnter={handleNoHover}
//               onClick={handleNoClick}
//               variant="outline"
//               size="lg"
//               className="border-slate-300 text-slate-700 font-medium rounded-full px-8 py-6 text-lg bg-white/80 shadow-sm transition-colors hover:bg-white"
//             >
//               {currentMessage}
//             </Button>
//           </motion.div>

//           {/* Rendu des petits cœurs volants lors de la fuite */}
//           <AnimatePresence>
//             {hearts.map((heart) => (
//               <motion.span
//                 key={heart.id}
//                 initial={{ opacity: 1, scale: 0.5, x: heart.x, y: heart.y }}
//                 animate={{ opacity: 0, scale: 1.5, y: heart.y - 100 }}
//                 exit={{ opacity: 0 }}
//                 transition={{ duration: 0.8 }}
//                 className="absolute pointer-events-none text-rose-400 text-xl z-50"
//               >
//                 ❤️
//               </motion.span>
//             ))}
//           </AnimatePresence>

//         </div>
//       </div>

//       {/* Petit indicateur discret du nombre de tentatives en bas */}
//       {noButtonTries > 0 && (
//         <motion.p
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 0.6 }}
//           className="text-xs text-slate-400 mt-6"
//         >
//           Tentatives d'esquive : {noButtonTries} / {MAX_ESCAPE_TRIES}
//         </motion.p>
//       )}
//     </GlassCard>
//   );
// }


"use client";

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useDateStore } from '@/hooks/useDateStore';
import { FUNNY_NO_MESSAGES, MAX_ESCAPE_TRIES } from '@/lib/constants';
import { Button } from '@/components/ui/button';
import GlassCard from '../layout/GlassCard';
import { toast } from 'sonner';

interface HeartPop {
    id: number;
    x: number;
    y: number;
}

export default function Step1_TheQuestion() {
    const nextStep = useDateStore((state) => state.nextStep);
    const incrementNoTries = useDateStore((state) => state.incrementNoTries);
    const noButtonTries = useDateStore((state) => state.stats.noButtonTries);

    const [position, setPosition] = useState({ x: 0, y: 0 }); // Position relative gérée par Framer Motion
    const [currentFunnyMessage, setCurrentFunnyMessage] = useState<string | null>(null); // Pour la bulle centrale
    const [hearts, setHearts] = useState<HeartPop[]>([]);
    const containerRef = useRef<HTMLDivElement>(null);

    // Génère de petits cœurs éphémères autour du bouton
    const spawnHearts = (buttonX: number, buttonY: number) => {
        const newHearts = Array.from({ length: 5 }).map((_, i) => ({
            id: Date.now() + i,
            x: buttonX + (Math.random() * 100 - 50),
            y: buttonY + (Math.random() * 100 - 50),
        }));
        setHearts((prev) => [...prev, ...newHearts]);

        // Nettoyage automatique des cœurs après l'animation
        setTimeout(() => {
            setHearts((prev) => prev.filter((h) => !newHearts.find((nh) => nh.id === h.id)));
        }, 1000);
    };


    // Logique pour gérer l'affichage éphémère du message dans la bulle
    useEffect(() => {
        if (currentFunnyMessage) {
            const timer = setTimeout(() => {
                setCurrentFunnyMessage(null);
            }, 2500); // Le message disparaît après 2.5 secondes
            return () => clearTimeout(timer);
        }
    }, [currentFunnyMessage]);

    const handleNoHover = (e: React.MouseEvent<HTMLButtonElement>) => {
        // CONDITION CLÉ : Si on a atteint ou dépassé la limite de tentatives (10)
        if (noButtonTries >= MAX_ESCAPE_TRIES) {
            // Le bouton s'arrête de fuir. On le ramène à sa position d'origine.
            setPosition({ x: 0, y: 0 });
            // Un dernier message d'abandon dans la bulle centrale
            setCurrentFunnyMessage("D'accord, d'accord... 😄 Tu m'as eu !");
            return;
        }

        // Incrémenter le compteur de tentatives dans le store
        incrementNoTries();

        // Choisir un message aléatoire et le mettre dans l'état local pour la bulle centrale
        const randomMsg = FUNNY_NO_MESSAGES[Math.floor(Math.random() * FUNNY_NO_MESSAGES.length)];
        setCurrentFunnyMessage(randomMsg);

        // Calcul de la zone de fuite sécurisée à l'intérieur de la GlassCard
        if (containerRef.current) {
            const container = containerRef.current.getBoundingClientRect();
            const buttonWidth = 100; // Largeur approximative estimée du bouton
            const buttonHeight = 50;

            // Calcul de positions aléatoires relatives restées dans les limites de la carte
            const maxX = (container.width / 2) - buttonWidth;
            const minX = -(container.width / 2) + buttonWidth;
            const maxY = (container.height / 2) - buttonHeight;
            const minY = -(container.height / 2) + buttonHeight;

            const randomX = Math.random() * (maxX - minX) + minX;
            const randomY = Math.random() * (maxY - minY) + minY;

            setPosition({ x: randomX, y: randomY });
            spawnHearts(randomX, randomY);
        }
    };

    const handleNoClick = () => {
        if (noButtonTries >= MAX_ESCAPE_TRIES) {
            toast.error("Bien tenté ! Mais le destin réclame un OUI... 😉 C'est l'heure d'accepter !");
        }
    };

    return (
        <GlassCard className="text-center py-12 min-h-[450px] flex flex-col justify-between">
            <div ref={containerRef} className="mt-5 relative w-full flex-grow flex flex-col justify-center items-center">

                {/* Titre de la question : Forcé sur une seule ligne avec un espace insécable */}
                <motion.h2
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-3xl md:text-4xl font-extrabold text-slate-800 mb-12 md:whitespace-nowrap tracking-tight"
                >
                    Veux-tu partir en <span className="text-rose-500">date </span> avec moi&nbsp;?
                </motion.h2>

                {/* Zone des boutons d'action */}
                <div className="flex flex-col sm:flex-row items-center justify-center gap-6 w-full min-h-[150px] relative">

                    {/* BULLE DE MESSAGE CENTRALE : Positionnée dynamiquement */}
                    <AnimatePresence>
                        {currentFunnyMessage && (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.8, y: 20 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.8, y: 20 }}
                                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                                // Positionnement absolu juste en dessous de la question, au centre
                                className="absolute top-[-30px] left-1/2 -translate-x-1/2 bg-white px-5 py-3 rounded-full shadow-lg border border-slate-200 z-20"
                            >
                                <p className="text-slate-600 text-sm font-medium whitespace-nowrap">{currentFunnyMessage}</p>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Bouton OUI */}
                    <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
                        <Button
                            onClick={nextStep}
                            size="lg"
                            className="mt-20 bg-rose-500 hover:bg-rose-600 text-white font-bold rounded-full px-10 py-7 text-xl shadow-md transition-all"
                        >
                            ❤️ Oui !
                        </Button>
                    </motion.div>

                    {/* Bouton NON avec logique de fuite LIMITED À 10 */}
                    <motion.div
                        animate={{ x: position.x, y: position.y }}
                        transition={{ type: "spring", stiffness: 300, damping: 20 }}
                        className="absolute sm:relative"
                    >
                        <Button
                            onMouseEnter={handleNoHover}
                            onClick={handleNoClick}
                            variant="outline"
                            size="lg"
                            className="mt-20 border-slate-300 text-slate-700 font-medium rounded-full px-8 py-6 text-lg bg-white/80 shadow-sm transition-colors hover:bg-white"
                        >
                            Non {/* Toujours "Non" */}
                        </Button>
                    </motion.div>
                    {/* Rendu des petits cœurs volants lors de la fuite */}
                    <AnimatePresence>
                        {hearts.map((heart) => (
                            <motion.span
                                key={heart.id}
                                initial={{ opacity: 1, scale: 0.5, x: heart.x, y: heart.y }}
                                animate={{ opacity: 0, scale: 1.5, y: heart.y - 100 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.8 }}
                                className="absolute pointer-events-none text-rose-400 text-xl z-50"
                            >
                                ❤️
                            </motion.span>
                        ))}
                    </AnimatePresence>

                </div>
            </div>

            {/* Petit indicateur discret du nombre de tentatives en bas */}
            {noButtonTries > 0 && (
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.6 }}
                    className="text-xs text-slate-400 mt-6"
                >
                    Tentatives d'esquive : {noButtonTries} / {MAX_ESCAPE_TRIES}
                </motion.p>
            )}
        </GlassCard>
    );
}