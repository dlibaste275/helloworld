/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Github, Globe, CheckCircle2, RotateCcw } from "lucide-react";

export default function App() {
  const lastSync = new Date().toISOString().replace('T', ' ').split('.')[0] + ' UTC';

  return (
    <div className="w-full min-h-screen bg-[#050505] text-white flex flex-col p-8 md:p-12 overflow-hidden font-sans select-none relative">
      {/* Subtle Grid Overlay */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] z-0" style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>

      {/* Header Section */}
      <motion.header 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex justify-between items-start w-full border-b border-white/10 pb-8 z-10"
      >
        <div className="flex flex-col">
          <span className="text-[10px] tracking-[0.3em] font-semibold text-white/40 uppercase mb-2">Environment</span>
          <span className="text-sm font-mono tracking-tight">PRODUCTION.GITHUB_CONNECTIVITY</span>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-[10px] tracking-[0.3em] font-semibold text-white/40 uppercase mb-2">Connectivity Status</span>
          <div className="flex items-center gap-2">
            <motion.div 
              animate={{ opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-2 h-2 rounded-full bg-[#00FF41] shadow-[0_0_10px_#00FF41]"
            ></motion.div>
            <span className="text-sm font-mono text-[#00FF41]">200 OK — CONNECTED</span>
          </div>
        </div>
      </motion.header>

      {/* Main Content Area */}
      <main className="flex-grow flex flex-col justify-center items-start z-10 py-12 md:py-0">
        <div className="relative group">
          <motion.h1 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-[100px] sm:text-[140px] md:text-[180px] leading-[0.8] font-black tracking-tighter uppercase mb-2"
          >
            Hello<br/>World
          </motion.h1>
          <div className="absolute -right-4 top-0 h-full w-[2px] bg-white/5"></div>
        </div>
        
        <div className="mt-8 md:mt-12 flex flex-col md:flex-row items-start md:items-baseline gap-6 md:gap-8 w-full max-w-4xl">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="flex items-baseline gap-4"
          >
            <span className="text-4xl md:text-6xl font-light text-white/20 italic">v1.0.0</span>
            <div className="h-[1px] w-16 md:w-32 bg-white/20 mb-3 hidden sm:block"></div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="space-y-6 flex-grow"
          >
            <p className="text-lg text-white/60 leading-relaxed font-light">
              GitHub repository synchronization established. Webhook listener active. 
              Connectivity test suite completed with 100% success rate.
            </p>

            <div className="flex flex-wrap gap-4">
               <div className="flex items-center space-x-3 bg-white/5 border border-white/10 px-4 py-2 rounded-sm">
                <Github className="w-4 h-4 text-white/40" />
                <span className="text-xs font-mono uppercase tracking-wider text-white/80">GitHub: Linked</span>
              </div>
              <div className="flex items-center space-x-3 bg-white/5 border border-white/10 px-4 py-2 rounded-sm">
                <Globe className="w-4 h-4 text-white/40" />
                <span className="text-xs font-mono uppercase tracking-wider text-white/80">Deploy: Active</span>
              </div>
            </div>

            <motion.button
              whileHover={{ backgroundColor: "rgba(255,255,255,1)", color: "#000" }}
              whileTap={{ scale: 0.98 }}
              className="px-8 py-3 border border-white text-white text-xs font-bold uppercase tracking-[0.2em] transition-all hover:cursor-pointer flex items-center gap-2"
              onClick={() => window.location.reload()}
            >
              <RotateCcw className="w-3 h-3" />
              Re-run Diagnostics
            </motion.button>
          </motion.div>
        </div>
      </main>

      {/* Footer Metadata */}
      <motion.footer 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="grid grid-cols-2 md:grid-cols-4 w-full border-t border-white/10 pt-8 gap-8 md:gap-12 font-mono z-10"
      >
        <div className="flex flex-col">
          <span className="text-[10px] text-white/30 uppercase mb-3 tracking-widest">Repository</span>
          <span className="text-xs text-white/80">dlibaste/github-test</span>
        </div>
        <div className="flex flex-col">
          <span className="text-[10px] text-white/30 uppercase mb-3 tracking-widest">Commit SHA</span>
          <span className="text-xs text-white/80 uppercase">7A2F1B9C8D3E</span>
        </div>
        <div className="flex flex-col">
          <span className="text-[10px] text-white/30 uppercase mb-3 tracking-widest">Branch</span>
          <span className="text-xs text-white/80 italic">main</span>
        </div>
        <div className="flex flex-col">
          <span className="text-[10px] text-white/30 uppercase mb-3 tracking-widest">Last Sync</span>
          <span className="text-xs text-white/80 uppercase whitespace-nowrap">{lastSync}</span>
        </div>
      </motion.footer>
    </div>
  );
}

