// src/pages/LandingPage.tsx (The Final, Simplified Version)

import { motion } from 'framer-motion';
import { Integrations } from '../components/Integrations';
import { InteractiveHoverButton } from '../components/InteractiveHoverButton';

const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.2 } } };
const itemVariants = { hidden: { y: 20, opacity: 0 }, visible: { y: 0, opacity: 1, transition: { duration: 0.5, ease: "easeOut" } } };

export function LandingPage() {
  return (
    <div className="relative w-screen left-1/2 -translate-x-1/2 flex items-center justify-center h-[580px] -mt-12 overflow-hidden">
      <div className="absolute inset-0 z-0"><Integrations /></div>
      <div className="absolute inset-0 bg-slate-900/60 z-10" />
      <div className="relative z-20 text-center px-4">
        <motion.div variants={containerVariants} initial="hidden" animate="visible">
          <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl font-bold text-white leading-tight">
            <span className="text-cyan-400">Revera</span>
            <br />
            The Prediction Market for
            <br />
            Open Source
          </motion.h1>
          <motion.p variants={itemVariants} className="mt-6 text-lg md:text-xl text-slate-300 max-w-2xl mx-auto">
            Will a project hit 10k stars? Will a critical bug be fixed by the deadline? Revera lets you bet on the future of the code you care about.
          </motion.p>
          <motion.div variants={itemVariants} className="mt-12 flex justify-center">
            {/* THIS IS THE FIX: We render the button directly and pass the 'to' prop. */}
            <InteractiveHoverButton to="/markets" text="Explore Markets" />
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}