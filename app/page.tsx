// import Image from "next/image";

// export default function Home() {
//   return (
//     <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
//       <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
//         <Image
//           className="dark:invert"
//           src="/next.svg"
//           alt="Next.js logo"
//           width={100}
//           height={20}
//           priority
//         />
//         <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
//           <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
//             To get started, edit the page.tsx file.
//           </h1>
//           <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
//             Looking for a starting point or more instructions? Head over to{" "}
//             <a
//               href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//               className="font-medium text-zinc-950 dark:text-zinc-50"
//             >
//               Templates
//             </a>{" "}
//             or the{" "}
//             <a
//               href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//               className="font-medium text-zinc-950 dark:text-zinc-50"
//             >
//               Learning
//             </a>{" "}
//             center.
//           </p>
//         </div>
//         <div className="flex flex-col gap-4 text-base font-medium sm:flex-row">
//           <a
//             className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] md:w-[158px]"
//             href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//             target="_blank"
//             rel="noopener noreferrer"
//           >
//             <Image
//               className="dark:invert"
//               src="/vercel.svg"
//               alt="Vercel logomark"
//               width={16}
//               height={16}
//             />
//             Deploy Now
//           </a>
//           <a
//             className="flex h-12 w-full items-center justify-center rounded-full border border-solid border-black/[.08] px-5 transition-colors hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a] md:w-[158px]"
//             href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//             target="_blank"
//             rel="noopener noreferrer"
//           >
//             Documentation
//           </a>
//         </div>
//       </main>
//     </div>
//   );
// }

// "use client";

// import { AnimatePresence } from "framer-motion";
// import { useDateStore } from "@/hooks/useDateStore";
// import Step0_Welcome from "@/components/steps/Step0_Welcome";

// export default function Home() {
//   // On récupère l'étape actuelle depuis notre store Zustand
//   const currentStep = useDateStore((state) => state.currentStep);

//   return (
//     <div className="w-full max-w-4xl mx-auto">
//       {/* AnimatePresence permet d'animer les composants qui disparaissent de l'écran */}
//       <AnimatePresence mode="wait">
//         {currentStep === 0 && <Step0_Welcome key="step0" />}

//         {/* Les prochaines étapes viendront ici */}
//         {/* {currentStep === 1 && <Step1_TheQuestion key="step1" />} */}
//       </AnimatePresence>
//     </div>
//   );
// }


// "use client";

// import { AnimatePresence } from "framer-motion";
// import { useDateStore } from "@/hooks/useDateStore";
// import Step0_Welcome from "@/components/steps/Step0_Welcome";
// import Step1_TheQuestion from "@/components/steps/Step1_TheQuestion"; // Import de l'étape 1

// export default function Home() {
//   const currentStep = useDateStore((state) => state.currentStep);

//   return (
//     <div className="w-full max-w-4xl mx-auto">
//       <AnimatePresence mode="wait">
//         {currentStep === 0 && <Step0_Welcome key="step0" />}
//         {currentStep === 1 && <Step1_TheQuestion key="step1" />}
//       </AnimatePresence>
//     </div>
//   );
// }

// "use client";

// import { AnimatePresence } from "framer-motion";
// import { useDateStore } from "@/hooks/useDateStore";
// import Step0_Welcome from "@/components/steps/Step0_Welcome";
// import Step1_TheQuestion from "@/components/steps/Step1_TheQuestion";
// import Step2_Activities from "@/components/steps/Step2_Activities"; // <-- L'import

// export default function Home() {
//   const currentStep = useDateStore((state) => state.currentStep);

//   return (
//     <div className="w-full max-w-4xl mx-auto">
//       <AnimatePresence mode="wait">
//         {currentStep === 0 && <Step0_Welcome key="step0" />}
//         {currentStep === 1 && <Step1_TheQuestion key="step1" />}
//         {currentStep === 2 && <Step2_Activities key="step2" />} {/* <-- La nouvelle étape */}
//       </AnimatePresence>
//     </div>
//   );
// }

// "use client";

// import { AnimatePresence } from "framer-motion";
// import { useDateStore } from "@/hooks/useDateStore";
// import Step0_Welcome from "@/components/steps/Step0_Welcome";
// import Step1_TheQuestion from "@/components/steps/Step1_TheQuestion";
// import Step2_Activities from "@/components/steps/Step2_Activities";
// import Step3_Logistics from "@/components/steps/Step3_Logistics"; // <-- Import

// export default function Home() {
//   const currentStep = useDateStore((state) => state.currentStep);

//   return (
//     <div className="w-full max-w-4xl mx-auto">
//       <AnimatePresence mode="wait">
//         {currentStep === 0 && <Step0_Welcome key="step0" />}
//         {currentStep === 1 && <Step1_TheQuestion key="step1" />}
//         {currentStep === 2 && <Step2_Activities key="step2" />}
//         {currentStep === 3 && <Step3_Logistics key="step3" />} {/* <-- Étape 3 */}
//       </AnimatePresence>
//     </div>
//   );
// }

"use client";

import { AnimatePresence } from "framer-motion";
import { useDateStore } from "@/hooks/useDateStore";
import Step0_Welcome from "@/components/steps/Step0_Welcome";
import Step1_TheQuestion from "@/components/steps/Step1_TheQuestion";
import Step2_Activities from "@/components/steps/Step2_Activities";
import Step3_Logistics from "@/components/steps/Step3_Logistics";
import Step4_Confirmation from "@/components/steps/Step4_Confirmation";
import Step5_Validation from "@/components/steps/Step5_Validation";
import Step6_Processing from "@/components/steps/Step6_Processing";
// On créera le processing et success juste après

export default function Home() {
  const { currentStep, isCancelled } = useDateStore();

  // Écran d'annulation finale
  if (isCancelled) {
    return (
      <div className="text-center p-8 bg-white/40 backdrop-blur-md rounded-3xl border border-white/60 shadow-2xl max-w-md mx-auto">
        <h1 className="text-3xl font-bold text-slate-800 mb-4">Demande annulée 🕊️</h1>
        <p className="text-slate-500">La demande est définitivement annulée. Merci d'avoir essayé !</p>
      </div>
    );
  }

  return (
    <div className="w-full max-w-5xl mx-auto px-4">
      <AnimatePresence mode="wait">
        {currentStep === 0 && <Step0_Welcome key="step0" />}
        {currentStep === 1 && <Step1_TheQuestion key="step1" />}
        {currentStep === 2 && <Step2_Activities key="step2" />}
        {currentStep === 3 && <Step3_Logistics key="step3" />}
        {currentStep === 4 && <Step4_Confirmation key="step4" />}
        {currentStep === 5 && <Step5_Validation key="step5" />}
        {currentStep === 6 && <Step6_Processing key="step6" />}
      </AnimatePresence>
    </div>
  );
}