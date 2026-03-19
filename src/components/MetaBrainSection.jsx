import React, { useRef, useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

const noiseBg = `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.15'/%3E%3C/svg%3E")`;

/* ── Interactive Bento Card Wrapper ── */
function BentoCard({ children, className = '', glowColor = 'rgba(255,255,255,0.06)' }) {
  const cardRef = useRef(null);
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const [isHovered, setIsHovered] = useState(false);

  // Parallax subtle rotation
  const rotateX = useSpring(useTransform(mouseY, [0, 1], [3, -3]), { damping: 40, stiffness: 150 });
  const rotateY = useSpring(useTransform(mouseX, [0, 1], [-3, 3]), { damping: 40, stiffness: 150 });

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
    setIsHovered(false);
  };

  return (
    <div 
      className={`relative perspective-[1200px] ${className}`}
      ref={cardRef} onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave}
    >
      <motion.div 
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="w-full h-full bg-[#0a0b10] rounded-[32px] border-[1.5px] border-white/10 shadow-[0_30px_60px_rgba(0,0,0,0.15),inset_0_1px_0_rgba(255,255,255,0.15)] relative overflow-hidden group flex flex-col items-start p-8"
      >
        {/* Noise overlay */}
        <div className="absolute inset-0 pointer-events-none opacity-[0.25] mix-blend-overlay z-0" style={{ backgroundImage: noiseBg }} />

        {/* Subtle dot matrix at top */}
        <div 
          className="absolute top-0 left-0 w-full h-[180px] pointer-events-none opacity-40 transition-opacity duration-700 group-hover:opacity-60" 
          style={{ 
            backgroundImage: 'radial-gradient(rgba(255,255,255,0.2) 1px, transparent 1px)', 
            backgroundSize: '12px 12px', 
            maskImage: 'linear-gradient(to bottom, black, transparent)' 
          }} 
        />
        
        {/* Interactive Flashlight Glow */}
        <motion.div
           className="absolute pointer-events-none inset-0 transition-opacity duration-300"
           style={{ opacity: isHovered ? 1 : 0 }}
        >
          <motion.div
            className="absolute rounded-full"
            style={{
              width: '500px', height: '500px',
              x: useTransform(mouseX, [0,1], ['-100%', '100%']),
              y: useTransform(mouseY, [0,1], ['-100%', '100%']),
              background: `radial-gradient(circle, ${glowColor} 0%, transparent 60%)`,
              left: '-250px', top: '-250px',
            }}
          />
        </motion.div>

        {children}
      </motion.div>
    </div>
  );
}

/* ── Date Circle ── */
function DateCircle() {
  const ref = useRef(null);
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const [isHovered, setIsHovered] = useState(false);

  const rotateX = useSpring(useTransform(mouseY, [0, 1], [6, -6]), { damping: 40, stiffness: 150 });
  const rotateY = useSpring(useTransform(mouseX, [0, 1], [-6, 6]), { damping: 40, stiffness: 150 });

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
    setIsHovered(true);
  };

  return (
    <div className="relative w-full aspect-square perspective-[1200px] group" ref={ref} onMouseMove={handleMouseMove} onMouseLeave={() => {mouseX.set(0.5); mouseY.set(0.5); setIsHovered(false)}}>
      <motion.div style={{rotateX, rotateY, transformStyle:"preserve-3d"}} className="w-full h-full bg-[#0a0b10] border-[1.5px] border-white/10 shadow-[0_30px_60px_rgba(0,0,0,0.15),inset_0_1px_0_rgba(255,255,255,0.15)] rounded-full relative overflow-hidden flex flex-col items-center justify-center cursor-default">
         {/* Noise overlay */}
         <div className="absolute inset-0 pointer-events-none opacity-[0.25] mix-blend-overlay z-0" style={{ backgroundImage: noiseBg }} />

         {/* Dots */}
         <div className="absolute inset-0 opacity-[0.15] bg-[radial-gradient(rgba(255,255,255,1)_1px,transparent_1px)] bg-[size:10px_10px]" style={{ maskImage: 'radial-gradient(ellipse at center, transparent 30%, black 70%)' }} />
         
         {/* Glow hover */}
         <motion.div className="absolute inset-0 pointer-events-none transition-opacity duration-300" style={{opacity: isHovered? 1 : 0}}>
           <motion.div style={{x: useTransform(mouseX,[0,1],['-50%','50%']), y: useTransform(mouseY,[0,1],['-50%','50%'])}} className="w-[150%] h-[150%] bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.06)_0%,transparent_50%)] absolute -top-1/4 -left-1/4" />
         </motion.div>

         {/* Faint Calendar Arc numbers */}
         <div className="absolute inset-4 rounded-full pointer-events-none border border-white/[0.02]" />
         <span className="absolute left-[15%] top-[30%] text-[10px] sm:text-xs text-white/10 -rotate-12">15</span>
         <span className="absolute left-[10%] top-[50%] -translate-y-1/2 text-[10px] sm:text-xs text-white/10 -rotate-90">16</span>
         <span className="absolute left-[15%] bottom-[30%] text-[10px] sm:text-xs text-white/10 rotate-12">17</span>
         <span className="absolute right-[15%] top-[30%] text-[10px] sm:text-xs text-white/10 rotate-12">27</span>
         <span className="absolute right-[10%] top-[50%] -translate-y-1/2 text-[10px] sm:text-xs text-white/10 rotate-90">28</span>
         <span className="absolute right-[15%] bottom-[30%] text-[10px] sm:text-xs text-white/10 -rotate-12">29</span>

         {/* Center Data */}
         <div className="relative z-10 flex flex-col justify-center items-center pointer-events-none" style={{transform:"translateZ(20px)"}}>
            <span className="text-[90px] sm:text-[110px] lg:text-[130px] font-black text-white/95 leading-[0.8] tracking-tighter drop-shadow-2xl">08</span>
            <span className="text-white/50 text-base sm:text-xl font-medium tracking-wide mt-2">March</span>
         </div>

         {/* Add + Button */}
         <div className="absolute bottom-6 right-6 w-12 h-12 rounded-full bg-[#111114] border border-white/20 shadow-xl flex items-center justify-center text-white/80 shrink-0 text-3xl font-light cursor-pointer hover:bg-white/10 hover:scale-110 transition-all z-20" style={{transform:"translateZ(30px)"}}>
            +
         </div>
      </motion.div>
    </div>
  )
}

export default function MetaBrainSection() {
  return (
    <section className="relative overflow-hidden bg-white py-24 sm:py-32" id="metabrain">
      
      <div className="relative z-10 max-w-[1240px] mx-auto px-4 sm:px-6">
        
        {/* ── Title ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 sm:mb-20"
        >
          <h2 className="text-5xl sm:text-6xl md:text-[68px] font-light text-[#0D0D11] tracking-tight leading-[1.1] mb-6">
            Huly MetaBrain
          </h2>
          <p className="text-sm sm:text-base md:text-[17px] text-[#555] max-w-2xl mx-auto leading-relaxed font-medium">
            Connect every element of your workflow to build a dynamic knowledge base.<br className="hidden sm:block" />
            Soon, Huly AI will turn it into a powerful asset — a <span className="text-[#111] font-semibold">second brain</span> for your team.
          </p>
        </motion.div>

        {/* ── Bento Grid ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 auto-rows-min gap-6 md:gap-8 relative mt-10">
          
          {/* ── Luminous Neural Pathway Background (Bleeds onto white canvas) ── */}
          <div className="absolute inset-[-100px] md:inset-[-200px] z-[-1] pointer-events-none flex items-center justify-center overflow-hidden mix-blend-multiply opacity-[0.95]">
             {/* Main Central Linkage Light (Between Row 1 and Row 2) */}
             <motion.div
               whileInView={{ opacity: [0.8, 1, 0.8] }}
               viewport={{ once: false, amount: 0 }}
               transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
               className="absolute w-[800px] h-[300px] bg-gradient-to-r from-transparent via-[#1E90FF] to-transparent blur-[60px] top-[40%] left-1/2 -translate-x-1/2"
             />

             {/* Intense glowing core exactly between "Take notes" and "Sync in real time" */}
             <motion.div
               whileInView={{ scale: [1, 1.1, 1] }}
               viewport={{ once: false, amount: 0 }}
               transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
               className="absolute w-[300px] h-[300px] bg-[radial-gradient(circle_at_center,#00FFFF_0%,transparent_50%)] blur-[40px] top-[50%] left-[30%]"
             />

             {/* Secondary purple glow */}
             <motion.div
               whileInView={{ scale: [1, 1.15, 1], opacity: [0.6, 0.8, 0.6], rotate: [0, 10, 0] }}
               viewport={{ once: false, amount: 0 }}
               transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
               className="absolute w-[600px] h-[400px] bg-[radial-gradient(circle_at_center,#9D00FF_0%,transparent_60%)] blur-[80px] top-[20%] right-[10%]"
             />
             
             {/* Glowing Halftone Dots (As seen in the image's light bleed) */}
             <div 
                className="absolute inset-0 opacity-[0.9]" 
                style={{
                  backgroundImage: 'radial-gradient(rgba(30,144,255,0.8) 1px, transparent 1px)',
                  backgroundSize: '8px 8px',
                  maskImage: 'radial-gradient(ellipse 70% 60% at center, black 0%, transparent 60%)',
                  WebkitMaskImage: 'radial-gradient(ellipse 70% 60% at center, black 0%, transparent 60%)'
                }}
             />
          </div>

          {/* Row 1, Col 1: Create Tasks */}
          <div className="col-span-1 min-h-[380px] h-full">
            <BentoCard glowColor="rgba(30,144,255,0.15)" className="h-full">
              <h3 className="text-white text-[17px] font-light">Create tasks. <span className="text-white/40 font-normal">Schedule your personal events and todos.</span></h3>
              
              <div className="mt-8 w-full flex-1 relative flex flex-col gap-3">
                 <motion.div animate={{y:[0,-4,0]}} transition={{duration:3, repeat:Infinity, ease:"easeInOut"}} className="bg-gradient-to-r from-blue-500/20 to-blue-500/5 border border-blue-400/30 rounded-lg p-3 flex gap-3 items-center shadow-[0_0_20px_rgba(30,144,255,0.2)] backdrop-blur-md relative z-10 cursor-pointer">
                   <div className="w-4 h-4 bg-blue-500 rounded flex items-center justify-center text-[10px] text-white font-bold">✓</div>
                   <span className="text-white/90 text-xs font-medium">Automated testing</span>
                 </motion.div>
                 
                 <motion.div animate={{y:[0,4,0]}} transition={{duration:4, repeat:Infinity, delay:1}} className="bg-white/[0.03] border border-white/5 rounded-lg p-3 flex gap-3 items-center cursor-pointer hover:bg-white/[0.06]">
                   <div className="w-4 h-4 border border-white/20 rounded" />
                   <span className="text-white/40 text-xs">Initial usability assessment</span>
                 </motion.div>

                 <motion.div animate={{y:[0,-3,0]}} transition={{duration:3.5, repeat:Infinity, delay:0.5}} className="bg-white/[0.03] border border-white/5 rounded-lg p-3 flex gap-3 items-center opacity-70 cursor-pointer">
                   <div className="w-4 h-4 border border-white/20 rounded" />
                   <span className="text-white/40 text-xs">Updating the documen...</span>
                 </motion.div>
              </div>
            </BentoCard>
          </div>

          {/* Row 1, Col 2: Plan your work */}
          <div className="col-span-1 min-h-[380px] h-full">
            <BentoCard glowColor="rgba(255,255,255,0.08)" className="h-full">
              <h3 className="text-white text-[17px] font-light">Plan your work. <span className="text-white/40 font-normal">Visualize your workday in your planner.</span></h3>
              
              <div className="mt-auto mb-6 w-full relative">
                 <motion.div animate={{y:[0,-5,0]}} transition={{duration:4, repeat:Infinity}} className="w-[110%] ml-[-5%] bg-[#1c1e23] border border-white/10 rounded-xl p-4 shadow-2xl relative z-10 cursor-pointer hover:scale-105 transition-transform">
                    <p className="text-white/80 text-[13px] leading-relaxed font-medium">Discuss detailed project plans outlining tasks</p>
                    <p className="text-white/30 text-[10px] mt-1.5">01:00 - 01:30 pm</p>
                    <div className="flex -space-x-1.5 mt-4">
                       <div className="w-6 h-6 rounded-full bg-orange-400 border-[1.5px] border-[#1c1e23] flex items-center justify-center text-[8px] font-bold text-white shadow-sm z-20">A</div>
                       <div className="w-6 h-6 rounded-full bg-[#1E90FF] border-[1.5px] border-[#1c1e23] flex items-center justify-center text-[8px] font-bold text-white shadow-sm z-10">K</div>
                       <div className="w-6 h-6 rounded-full bg-white/10 border-[1.5px] border-[#1c1e23] flex items-center justify-center text-[8px] font-medium text-white/60 shadow-sm">+1</div>
                    </div>
                 </motion.div>
              </div>
            </BentoCard>
          </div>

          {/* Row 1, Col 3: Date Circle */}
          <div className="col-span-1 min-h-[380px] h-full flex items-center justify-center">
             <DateCircle />
          </div>

          {/* Row 1, Col 4: Chat with team */}
          <div className="col-span-1 min-h-[380px] h-full">
            <BentoCard glowColor="rgba(160,32,240,0.15)" className="h-full">
              <h3 className="text-white text-[17px] font-light">Chat with team. <span className="text-white/40 font-normal">Send DM and create group chats.</span></h3>
              {/* Internal Mockup */}
              <div className="relative w-full flex-1 flex flex-col justify-end gap-3 mt-6">
                 {/* Red/Purple ambient backing glow */}
                 <div className="absolute top-1/2 right-0 w-[150px] h-[150px] bg-red-500/10 blur-[50px] rounded-full pointer-events-none" />

                 <motion.div animate={{x:[0,-3,0]}} transition={{duration:3.5, repeat:Infinity}} className="self-end bg-white/10 border border-white/5 py-2.5 px-3.5 rounded-2xl rounded-tr-sm text-[11px] text-white/90 max-w-[90%] shadow-lg relative z-10 cursor-pointer">
                    <span className="text-blue-300 font-medium mr-1.5">@Mark</span>Their decision is very important
                 </motion.div>

                 <motion.div animate={{x:[0,3,0]}} transition={{duration:4, repeat:Infinity, delay:1}} className="flex items-end gap-2 max-w-[95%] relative z-10 cursor-pointer">
                    <div className="w-6 h-6 rounded-full shrink-0 flex items-center justify-center bg-orange-500 text-[10px] font-bold text-white shadow-md">J</div>
                    <div className="bg-white/5 border border-white/5 py-2.5 px-3.5 rounded-2xl rounded-tl-sm text-[11px] text-white/90 shadow-lg">
                       <span className="text-orange-300 font-medium mr-1.5">@Joahn</span>Have they signed their contract yet?
                    </div>
                 </motion.div>

                 <div className="mt-2 w-full bg-[#181a1f] border border-white/10 rounded-full py-2.5 px-4 flex items-center justify-between text-white/30 text-[11px] cursor-text">
                    Type a message...
                    <svg className="w-3.5 h-3.5 opacity-50" fill="currentColor" viewBox="0 0 24 24"><path d="M2 21l21-9L2 3v7l15 2-15 2v7z" /></svg>
                 </div>
              </div>
            </BentoCard>
          </div>

          {/* ───────────────────────────────────────────────────────────────── */}
          {/* Row 2 */}
          {/* ───────────────────────────────────────────────────────────────── */}

          {/* Row 2, Col 1: Take notes */}
          <div className="col-span-1 min-h-[380px] h-full">
            <BentoCard glowColor="rgba(30,144,255,0.15)" className="h-full">
              <div className="w-6 h-6 bg-white/10 rounded flex items-center justify-center font-serif text-white/90 text-sm mb-3">
                ¶
              </div>
              <h3 className="text-white text-[17px] font-light">Take notes. <span className="text-white/40 font-normal">Create documents to keep track of team resources</span></h3>
              
              <div className="mt-8 bg-[#14151a] border border-white/5 rounded-xl p-4 w-full shadow-xl relative z-10">
                 <div className="text-[10px] uppercase tracking-wider text-white/30 font-semibold mb-3">Basic blocks</div>
                 
                 <div className="flex gap-3 items-center group cursor-pointer p-2 -mx-2 rounded-lg hover:bg-white/5 transition-colors">
                    <div className="w-8 h-8 bg-white/5 border border-white/10 rounded flex items-center justify-center font-serif text-white/80 text-sm">Aa</div>
                    <div>
                      <div className="text-white/90 text-xs font-medium">Text</div>
                      <div className="text-white/30 text-[10px]">Embed a sub-page inside page.</div>
                    </div>
                 </div>

                 <div className="flex gap-3 items-center group cursor-pointer p-2 -mx-2 rounded-lg hover:bg-white/5 transition-colors opacity-70">
                    <div className="w-8 h-8 bg-white/5 border border-white/10 rounded flex items-center justify-center text-white/80 text-sm">☐</div>
                    <div>
                      <div className="text-white/90 text-xs font-medium">To-do list</div>
                      <div className="text-white/30 text-[10px]">Track tasks with a to-do list.</div>
                    </div>
                 </div>

                 <div className="flex gap-3 items-center group cursor-pointer p-2 -mx-2 rounded-lg hover:bg-white/5 transition-colors opacity-50">
                    <div className="w-8 h-8 bg-white/5 border border-white/10 rounded flex items-center justify-center text-white/80 text-sm">🔗</div>
                    <div>
                      <div className="text-white/90 text-xs font-medium">Link to page</div>
                      <div className="text-white/30 text-[10px]">Embed a sub-page link.</div>
                    </div>
                 </div>
              </div>
            </BentoCard>
          </div>

          {/* Row 2, Col 2+3: Sync in real time (Span 2) */}
          <div className="col-span-1 md:col-span-2 min-h-[380px] h-full">
            <BentoCard className="h-full w-full">
              <div className="absolute top-8 left-8 max-w-[280px] z-20 pointer-events-none">
                 <h3 className="text-white text-[17px] font-light">Sync in real time. <span className="text-white/40 font-normal">Connect with your team instantly to monitor progress and track updates.</span></h3>
              </div>

              {/* Graphic container */}
              <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
                {/* Deep blue/purple glowing galaxy background */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-[#1E90FF]/20 blur-[60px] rounded-full pointer-events-none" />
                <div className="absolute top-[60%] left-[40%] w-[250px] h-[200px] bg-purple-500/10 blur-[80px] rounded-full pointer-events-none" />

                {/* Central Microphone Glass Sphere */}
                <div className="relative z-30 group/mic">
                   <div className="w-[84px] h-[84px] bg-gradient-to-b from-white/10 to-transparent border border-white/20 rounded-full flex items-center justify-center shadow-[0_0_50px_rgba(30,144,255,0.4)] backdrop-blur-md cursor-pointer transition-transform hover:scale-105 active:scale-95">
                      <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                         <path strokeLinecap="round" strokeLinejoin="round" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                      </svg>
                   </div>
                   {/* Expanding sound rings */}
                   <motion.div animate={{scale:[1,1.5], opacity:[0.5,0]}} transition={{duration:2, repeat:Infinity, ease:"easeOut"}} className="absolute inset-0 border border-[#1E90FF] rounded-full pointer-events-none" />
                   <motion.div animate={{scale:[1,2], opacity:[0.2,0]}} transition={{duration:2, repeat:Infinity, delay:0.5, ease:"easeOut"}} className="absolute inset-0 border border-[#1E90FF] rounded-full pointer-events-none" />
                </div>

                {/* Orbiting Avatars around the mic manually placed to match image exactly */}
                <motion.div animate={{y:[0,6,0]}} transition={{duration:4, repeat:Infinity, delay:0.2}} className="absolute left-[20%] top-[45%] w-12 h-12 bg-black border border-white/20 rounded-full flex items-center justify-center text-white/80 font-bold text-sm shadow-xl z-20 cursor-pointer">
                  AN
                </motion.div>

                <motion.div animate={{y:[0,-5,0]}} transition={{duration:5, repeat:Infinity, delay:1}} className="absolute left-[33%] bottom-[20%] w-14 h-14 rounded-full overflow-hidden border-2 border-white/20 shadow-xl z-20 cursor-pointer">
                  <div className="w-full h-full bg-orange-400 flex items-center justify-center text-white font-bold">L</div>
                </motion.div>

                <motion.div animate={{y:[0,4,0]}} transition={{duration:3.5, repeat:Infinity, delay:0}} className="absolute left-[35%] top-[25%] w-8 h-8 rounded-full bg-emerald-500 border border-white/20 shadow-xl flex items-center justify-center text-[10px] text-white font-bold z-20 cursor-pointer">
                  V
                </motion.div>

                <motion.div animate={{y:[0,-6,0]}} transition={{duration:6, repeat:Infinity, delay:2}} className="absolute right-[20%] bottom-[25%] w-12 h-12 bg-black border border-white/20 rounded-full flex items-center justify-center text-white text-sm shadow-xl z-20 overflow-hidden cursor-pointer">
                  <img src="https://i.pravatar.cc/100?img=11" alt="avatar" className="w-full h-full object-cover" />
                </motion.div>

                <motion.div animate={{y:[0,3,0]}} transition={{duration:4.5, repeat:Infinity, delay:0.8}} className="absolute right-[28%] top-[35%] w-10 h-10 border border-white/20 rounded-full flex items-center justify-center bg-black text-white text-xs shadow-xl z-20 overflow-hidden cursor-pointer">
                  <img src="https://i.pravatar.cc/100?img=5" alt="avatar" className="w-full h-full object-cover grayscale" />
                </motion.div>

              </div>
            </BentoCard>
          </div>

          {/* Row 2, Col 4: Manage projects */}
          <div className="col-span-1 min-h-[380px] h-full">
            <BentoCard glowColor="rgba(255,255,255,0.1)" className="h-full overflow-hidden">
              <h3 className="text-white text-[17px] font-light">Manage projects. <span className="text-white/40 font-normal">Customize your workspace to fit the needs of your teams.</span></h3>
              
              <div className="mt-8 relative w-[130%] ml-[-15%] flex-1 flex items-center justify-center">
                 {/* Faded Background Mockup */}
                 <div className="absolute inset-0 bg-[#121318] border border-white/5 rounded-xl shadow-lg opacity-40 blur-[2px] p-4 pt-12">
                   <div className="w-12 h-3 bg-white/20 rounded mb-4" />
                   <div className="w-full h-2 bg-white/10 rounded mb-2" />
                   <div className="w-[80%] h-2 bg-white/10 rounded mb-2" />
                   <div className="w-[90%] h-2 bg-white/10 rounded" />
                 </div>

                 {/* Foreground sharp popup */}
                 <motion.div animate={{y:[0,-4,0]}} transition={{duration:5, repeat:Infinity}} className="w-[200px] bg-[#f2f2f5] rounded-xl shadow-2xl overflow-hidden border border-white/20 relative z-20 hover:scale-105 cursor-pointer max-w-full">
                    <div className="p-3 bg-[#e8e8ec] border-b border-black/5 flex justify-between items-center">
                       <div>
                         <div className="text-[11px] font-bold text-black/80">Marketing</div>
                         <div className="text-[9px] text-black/40 mt-0.5">Strategic digital campaign</div>
                       </div>
                       <div className="w-5 h-5 bg-white rounded shadow-sm flex items-center justify-center text-orange-400 text-xs">★</div>
                    </div>
                    <div className="p-3 bg-white text-black space-y-3">
                       <div className="flex items-center justify-between">
                          <span className="text-[9px] text-black/50 flex items-center gap-1">
                             <div className="w-3 h-3 text-blue-500 rounded flex items-center justify-center bg-blue-50">👤</div>
                             6 members
                          </span>
                          <div className="flex -space-x-1">
                            <div className="w-4 h-4 rounded-full bg-blue-200 border border-white" />
                            <div className="w-4 h-4 rounded-full bg-purple-200 border border-white" />
                            <div className="w-4 h-4 rounded-full bg-gray-100 flex items-center justify-center text-[7px] border border-white text-black/40">+2</div>
                          </div>
                       </div>
                       <div className="border-t border-black/5 pt-2 space-y-2">
                          <div className="flex items-center gap-2 text-[9px] font-medium text-black/70 hover:text-black transition-colors"><span className="text-black/30">☰</span> General information</div>
                          <div className="flex items-center gap-2 text-[9px] font-medium text-black/70 hover:text-black transition-colors"><span className="text-black/30">💬</span> Communication</div>
                          <div className="flex items-center gap-2 text-[9px] font-medium text-black/70 hover:text-black transition-colors"><span className="text-black/30">📄</span> Pages</div>
                       </div>
                    </div>
                 </motion.div>
              </div>
            </BentoCard>
          </div>

        </div>
      </div>
    </section>
  );
}
