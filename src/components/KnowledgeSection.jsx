import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const CursorIcon = ({ className }) => (
  <svg className={className} width="24" height="24" viewBox="0 0 24 24" stroke="white" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" style={{ overflow: "visible" }}>
    <path fill="currentColor" d="M5.5 3.21V20.8c0 .45.54.67.85.35l4.86-4.86a.5.5 0 0 1 .35-.15h6.87c.45 0 .67-.54.35-.85L6.35 2.85a.5.5 0 0 0-.85.35Z" />
  </svg>
);

export default function KnowledgeSection() {
  const sectionRef = useRef(null);
  
  // Track scroll progress of the entire section
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"]
  });

  // Crossfade Card 1 (Team) and Card 2 (Docs) overlapping slightly
  const card1Opacity = useTransform(scrollYProgress, [0.35, 0.5], [1, 0]);
  const card1Scale = useTransform(scrollYProgress, [0.35, 0.5], [1, 0.95]);
  const card1Y = useTransform(scrollYProgress, [0.35, 0.5], [0, -40]);
  
  const card2Opacity = useTransform(scrollYProgress, [0.4, 0.55], [0, 1]);
  const card2Scale = useTransform(scrollYProgress, [0.4, 0.55], [0.95, 1]);
  const card2Y = useTransform(scrollYProgress, [0.4, 0.55], [40, 0]);

  return (
    <section ref={sectionRef} className="bg-[#fbfcff] relative font-sans">
      
      {/* Container - default flex stretch so left column takes full height */}
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10 relative z-10 flex flex-col md:flex-row gap-8 md:gap-24">
        
        {/* LEFT COLUMN: Sticky Graphic Wrapper */}
        <div className="w-full md:w-[40%] relative mb-12 md:mb-0">
          {/* This wrapper stays sticky while scrolling the tall right column */}
          <div className="md:sticky md:top-0 md:h-screen flex justify-center items-center relative min-h-[400px] pt-12 md:pt-0">
            
            {/* Cyan wireframe lines */}
            <div className="absolute inset-0 pointer-events-none flex justify-center z-0 -ml-16">
               <div className="h-full w-[1px] bg-gradient-to-b from-transparent via-[#00F0FF]/30 to-transparent mx-2 opacity-50"></div>
               <div className="h-[80%] my-auto w-[1px] bg-gradient-to-b from-transparent via-[#00F0FF]/50 to-transparent mx-2 opacity-60 filter blur-[0.5px]"></div>
               <div className="h-[60%] my-auto w-[1px] bg-gradient-to-b from-transparent via-[#00F0FF]/25 to-transparent mx-2"></div>
            </div>

            {/* Interactive scrolling floating card 1 */}
            <motion.div 
              style={{ opacity: card1Opacity, scale: card1Scale, y: card1Y }}
              className="absolute z-10 w-[260px] sm:w-[300px] bg-white rounded-[20px] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1),0_0_20px_rgba(0,0,0,0.03)] border border-[#eff0f3] overflow-visible flex flex-col"
            >
               {/* Gradient top half */}
               <div className="h-[180px] w-full rounded-t-[20px] relative overflow-hidden">
                  {/* Mesh gradients */}
                  <div className="absolute inset-0 bg-white"></div>
                  <div className="absolute inset-0 opacity-70 blur-[24px]" style={{
                    backgroundImage: "radial-gradient(circle at 20% 30%, rgba(130,150,255,0.9) 0%, transparent 60%), radial-gradient(circle at 80% 80%, rgba(200,160,255,0.9) 0%, transparent 50%), radial-gradient(circle at 50% 50%, rgba(255,200,230,1) 0%, transparent 60%)"
                  }}></div>
                  {/* Very subtle noise/dots */}
                  <div className="absolute inset-0 opacity-[0.05]" style={{ backgroundImage: "radial-gradient(#000 1px, transparent 1px)", backgroundSize: "4px 4px" }}></div>

                  {/* "Team" Text block */}
                  <div className="absolute inset-0 flex items-center justify-center pl-4">
                    <div className="relative border border-[#4F46E5] bg-[#4F46E5]/[0.08] px-3 py-0.5 mt-6 mb-2">
                      <div className="absolute -top-[3px] -left-[3px] w-[6px] h-[6px] bg-[#4F46E5]"></div>
                      <div className="absolute -top-[3px] -right-[3px] w-[6px] h-[6px] bg-[#4F46E5]"></div>
                      <div className="absolute -bottom-[3px] -left-[3px] w-[6px] h-[6px] bg-[#4F46E5]"></div>
                      <div className="absolute -bottom-[3px] -right-[3px] w-[6px] h-[6px] bg-[#4F46E5]"></div>
                      <span className="text-[40px] leading-tight tracking-tight text-[#0a0a0a]" style={{ fontFamily: "ui-serif, Georgia, serif" }}>Team</span>
                      <div className="absolute right-2 top-[12px] bottom-[12px] w-[1.5px] bg-[#4F46E5] opacity-80"></div>
                    </div>
                  </div>

                  {/* Cursors */}
                  {/* Blue Cursor - John S. */}
                  <motion.div 
                    animate={{ y: [0, -4, 0], x: [0, -3, 0] }}
                    transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                    className="absolute top-10 left-5 drop-shadow-md z-20"
                  >
                    <div className="bg-[#4F46E5] text-white text-[10px] font-semibold px-2.5 py-1 rounded-full rounded-bl-none shadow-sm absolute -top-6 -left-3 whitespace-nowrap">
                      John S.
                    </div>
                    <CursorIcon className="w-[18px] h-[18px] text-[#4F46E5] relative z-10" />
                  </motion.div>

                  {/* Orange Cursor - Lilianna */}
                  <motion.div 
                    animate={{ y: [0, 4, 0], x: [0, 4, 0] }}
                    transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut", delay: 1 }}
                    className="absolute bottom-6 right-6 drop-shadow-md z-20"
                  >
                    <CursorIcon className="w-[18px] h-[18px] text-[#FF8540] relative z-10" />
                    <div className="bg-[#FF8540] text-white text-[10px] font-semibold px-2.5 py-1 rounded-full rounded-tl-none shadow-sm absolute top-5 left-3 whitespace-nowrap">
                      Lilianna
                    </div>
                  </motion.div>
               </div>

               {/* White bottom text half */}
               <div className="p-6 pb-8 bg-white rounded-b-[20px] z-10 border-t border-[#f4f5f8]">
                  <h4 className="text-[15px] font-semibold text-[#0a0a0a] mb-1.5 leading-snug">Collaborate</h4>
                  <p className="text-[13px] leading-relaxed text-[#515767] font-medium">
                    Enhance teamwork with powerful real-time collaboration features.
                  </p>
               </div>
            </motion.div>

            {/* Interactive scrolling floating card 2 */}
            <motion.div 
              style={{ opacity: card2Opacity, scale: card2Scale, y: card2Y }}
              className="absolute z-10 w-[260px] sm:w-[300px] bg-white rounded-[20px] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1),0_0_20px_rgba(0,0,0,0.03)] border border-[#eff0f3] overflow-visible flex flex-col pointer-events-none"
            >
               {/* Gradient top half */}
               <div className="h-[180px] w-full rounded-t-[20px] relative overflow-hidden">
                  {/* Mesh gradients - green/teal theme */}
                  <div className="absolute inset-0 bg-white"></div>
                  <div className="absolute inset-0 opacity-80 blur-[24px]" style={{
                    backgroundImage: "radial-gradient(circle at 20% 30%, rgba(50,220,180,0.8) 0%, transparent 60%), radial-gradient(circle at 80% 80%, rgba(0,180,255,0.8) 0%, transparent 50%), radial-gradient(circle at 50% 50%, rgba(180,250,200,0.9) 0%, transparent 60%)"
                  }}></div>
                  <div className="absolute inset-0 opacity-[0.05]" style={{ backgroundImage: "radial-gradient(#000 1px, transparent 1px)", backgroundSize: "4px 4px" }}></div>

                  {/* "Docs" Text block */}
                  <div className="absolute inset-0 flex items-center justify-center pl-4">
                    <div className="relative border border-[#059669] bg-[#059669]/[0.08] px-4 py-0.5 mt-6 mb-2">
                      <div className="absolute -top-[3px] -left-[3px] w-[6px] h-[6px] bg-[#059669]"></div>
                      <div className="absolute -top-[3px] -right-[3px] w-[6px] h-[6px] bg-[#059669]"></div>
                      <div className="absolute -bottom-[3px] -left-[3px] w-[6px] h-[6px] bg-[#059669]"></div>
                      <div className="absolute -bottom-[3px] -right-[3px] w-[6px] h-[6px] bg-[#059669]"></div>
                      <span className="text-[36px] leading-tight tracking-tight text-[#0a0a0a] font-serif">Documents</span>
                    </div>
                  </div>

                  {/* Green Cursor - Alex */}
                  <motion.div 
                    animate={{ y: [0, -4, 0], x: [0, 5, 0] }}
                    transition={{ repeat: Infinity, duration: 4.2, ease: "easeInOut" }}
                    className="absolute top-[3.5rem] right-10 drop-shadow-md z-20"
                  >
                    <CursorIcon className="w-[18px] h-[18px] text-[#059669] relative z-10" />
                    <div className="bg-[#059669] text-white text-[10px] font-semibold px-2.5 py-1 rounded-full rounded-tl-none shadow-sm absolute top-5 left-3 whitespace-nowrap">
                      Alex M.
                    </div>
                  </motion.div>
               </div>

               <div className="p-6 pb-8 bg-white rounded-b-[20px] z-10 border-t border-[#f4f5f8]">
                  <h4 className="text-[15px] font-semibold text-[#0a0a0a] mb-1.5 leading-snug">Centralize</h4>
                  <p className="text-[13px] leading-relaxed text-[#515767] font-medium">
                    Keep projects, notes, and roadmaps structured in a single secure hub.
                  </p>
               </div>
            </motion.div>

          </div>
        </div>

        {/* RIGHT COLUMN: Scrolling Content */}
        <div className="w-full md:w-[60%] md:pr-12 lg:pr-20">
          
          {/* Scroll Block 1 */}
          <div className="md:min-h-[80vh] flex flex-col justify-center pt-8 md:pt-32 pb-16 md:pb-32">
            <h2 className="text-[#0a0a0a] text-5xl sm:text-[64px] font-bold tracking-[-0.03em] leading-[1.05] mb-8 w-fit relative">
              Knowledge at<br />
              Your Fingertip
              
              {/* The animated caret and avatar */}
              <span className="absolute right-[-6px] bottom-[10px] w-[3px] h-[64px] bg-[#4F46E5] max-sm:hidden">
                 <div className="absolute -bottom-[2px] -left-[2.5px] w-[8px] h-[8px] rounded-full bg-[#4F46E5]"></div>
                 <motion.div 
                   animate={{ y: [0, -6, 0] }}
                   transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
                   className="absolute -top-[52px] -left-[24px] w-12 h-12 rounded-full border-2 border-white shadow-xl overflow-hidden bg-gray-200 z-10"
                 >
                   <img src="https://i.pravatar.cc/150?img=11" alt="User" loading="lazy" className="w-full h-full object-cover" />
                 </motion.div>
              </span>
            </h2>

            <p className="text-[#30363D] text-[17px] leading-[1.6] max-w-[560px] mb-12">
              Huly offers a wide range of features to create and manage your project documentation. Huly's suite of collaborative editing tools boosts team efficiency.
            </p>

            {/* Editor block mockup */}
            <div className="relative mt-8 mb-8 max-w-[620px] text-[16.5px] leading-[1.7] text-[#0a0a0a] font-medium">
               
               {/* Floating Toolbar */}
               <motion.div 
                 initial={{ opacity: 0, scale: 0.95 }}
                 whileInView={{ opacity: 1, scale: 1 }}
                 viewport={{ once: true }}
                 className="absolute -top-[52px] left-0 sm:left-16 bg-[#21262d] text-white rounded-lg shadow-2xl p-1 flex items-center gap-1 z-20"
               >
                 <button className="flex items-center gap-1.5 px-2.5 py-1.5 bg-[#4F46E5] hover:bg-[#4338ca] rounded-[5px] text-[13px] font-semibold transition-colors">
                   <svg className="w-3.5 h-3.5" viewBox="0 0 16 16" fill="currentColor"><path fillRule="evenodd" d="M10.75 3a.75.75 0 0 0 0 1.5h1.69L8.22 8.72a.75.75 0 0 0 1.06 1.06l4.22-4.22v1.69a.75.75 0 0 0 1.5 0V3h-4.25ZM2.5 4v9a.5.5 0 0 0 .5.5h9a.5.5 0 0 0 .5-.5V9.75a.75.75 0 0 1 1.5 0V13A2 2 0 0 1 12 15H3a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h3.25a.75.75 0 0 1 0 1.5H3a.5.5 0 0 0-.5.5Z"/></svg>
                   Link
                 </button>
                 <div className="w-[1px] h-4 bg-white/10 mx-0.5" />
                 <button className="w-[28px] h-[28px] rounded hover:bg-white/10 flex items-center justify-center font-serif font-bold text-[15px]">B</button>
                 <button className="w-[28px] h-[28px] rounded hover:bg-white/10 flex items-center justify-center font-serif italic text-[15px]">I</button>
                 <button className="w-[28px] h-[28px] rounded hover:bg-white/10 flex items-center justify-center font-[500] underline text-[15px] underline-offset-2">U</button>
                 <button className="w-[28px] h-[28px] rounded hover:bg-white/10 flex items-center justify-center font-[500] line-through text-[15px]">S</button>
                 <div className="w-[1px] h-4 bg-white/10 mx-0.5" />
                 <button className="w-[28px] h-[28px] rounded hover:bg-white/10 flex items-center justify-center text-[14px]">@</button>
                 <button className="w-[28px] h-[28px] rounded hover:bg-white/10 flex items-center justify-center text-[14px]">
                   <svg className="w-[15px] h-[15px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>
                 </button>
               </motion.div>

               {/* Highlighted text block */}
               <div className="relative inline">
                   <span className="bg-[#FFF4B8] text-[#30363D] box-decoration-clone leading-relaxed py-[2px]">
                      <span className="font-semibold text-black">Documents in Huly</span> can be used for sharing reference materials among team members, collaborating on plans and roadmaps, storing meeting notes and assigning action items.
                   </span>
                   
                   {/* Carets / boundaries (Left and Right) */}
                   <div className="absolute top-[6px] -left-[2px] w-[2px] h-[19px] bg-[#1a1a1a]">
                      <div className="absolute -top-[3px] -left-[2px] w-[6px] h-[6px] bg-[#1a1a1a] rounded-[1px]"></div>
                   </div>

                   <span className="inline-block relative">
                      <div className="absolute top-[2px] left-[1px] w-[2px] h-[19px] bg-[#1a1a1a]">
                         <div className="absolute -bottom-[3px] -left-[2px] w-[6px] h-[6px] bg-[#1a1a1a] rounded-[1px]"></div>
                      </div>
                   </span>
               </div>
            </div>
          </div>

          {/* Scroll Block 2 */}
          <div className="md:min-h-[100vh] flex flex-col justify-center pb-32 pt-16 md:pt-0">
            {/* Billboard Image mock */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="w-full rounded-[14px] overflow-hidden shadow-sm border border-[#E5E7EB] bg-gray-100 mb-8 max-w-[620px]"
            >
               <div className="relative w-full h-[240px] sm:h-[320px] bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop')" }}>
                  
                  {/* The Screen Display */}
                  <div className="absolute inset-x-[10%] sm:inset-x-[12%] inset-y-[15%] sm:inset-y-[18%] bg-[#0B0D14] shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden border-[4px] border-[#222]">
                     <div className="absolute inset-0 bg-gradient-to-br from-[#4F46E5]/40 via-purple-600/30 to-[#00F0FF]/25 mix-blend-screen blur-[30px]" />
                     
                     <div className="absolute top-3 left-4 sm:top-5 sm:left-6 text-white/90 text-[9px] sm:text-[11px] font-bold flex items-center gap-1.5 z-10 transition-transform">
                       <svg className="w-3 h-3 sm:w-4 sm:h-4 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57.143-.306.39-.636.732-.888C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>
                       huly
                     </div>

                     <div className="absolute right-6 top-[37%] sm:right-8 sm:top-[38%] text-white/80 text-[8px] sm:text-[10px] z-10">And nothing</div>
                     <div className="absolute left-6 bottom-[35%] sm:left-8 sm:bottom-[33%] text-white/80 text-[8px] sm:text-[10px] z-10">The app for</div>
                     
                     <div className="absolute inset-0 flex flex-col items-center justify-center z-10 pointer-events-none">
                       <span className="text-[48px] sm:text-[76px] font-black tracking-[-0.04em] text-white drop-shadow-2xl leading-none">
                         Anything
                       </span>
                     </div>
                  </div>
               </div>
            </motion.div>

            {/* Under image text block */}
            <div className="text-[17px] text-[#30363D] leading-[1.6] flex items-center pr-4 font-medium flex-wrap">
               With <span className="line-through text-[#8b949e] mx-1">live</span> real-time collab
               <span className="relative inline-flex flex-col items-center w-[1.5px] h-[20px] mx-[1.5px] bg-[#FF8540] translate-y-[2px]">
                 <div className="absolute -bottom-[14px] -left-[9px] text-[#FF8540]">
                   <CursorIcon className="w-[18px] h-[18px] fill-current" />
                 </div>
               </span>
               oration, remote teams are able to work together<br className="max-sm:hidden" />
               seamlessly across different time zones.
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
