import React, { useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Avatar = ({ sentiment, isListening, isSpeaking, currentVideoUrl }) => {
  // Glow colors based on sentiment with premium HSL values
  const glowColors = useMemo(() => {
    switch (sentiment) {
      case 'positive': return { main: 'hsla(158, 100%, 50%, 0.6)', secondary: 'hsla(158, 100%, 70%, 0.3)' };
      case 'negative': return { main: 'hsla(14, 100%, 50%, 0.6)', secondary: 'hsla(14, 100%, 70%, 0.3)' };
      default: return { main: 'hsla(192, 100%, 50%, 0.6)', secondary: 'hsla(192, 100%, 70%, 0.3)' };
    }
  }, [sentiment]);

  return (
    <div className="relative w-80 h-80 flex items-center justify-center">
      {/* BACKGROUND AURA GLOW - Larger and more ethereal */}
      <motion.div 
        animate={{ 
          scale: [1, 1.15, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute inset-0 rounded-full blur-[80px] z-0"
        style={{ background: `radial-gradient(circle, ${glowColors.main} 0%, transparent 70%)` }}
      />

      {/* BREATHING OUTER RING */}
      <motion.div 
        animate={{ 
          scale: isListening ? [1, 1.2, 1] : [1, 1.05, 1],
          rotate: [0, 360],
          opacity: [0.1, 0.2, 0.1],
        }}
        transition={{ 
          scale: { duration: 3, repeat: Infinity },
          rotate: { duration: 20, repeat: Infinity, ease: "linear" }
        }}
        className="absolute inset-0 rounded-full border-2 border-white/10 shadow-[0_0_40px_rgba(255,255,255,0.1)] z-10"
      />

      {/* MAIN CONTAINER WITH FLOATING MOTION */}
      <motion.div 
        animate={{ 
          y: [-8, 8, -8],
          rotate: [-1, 1, -1]
        }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="relative z-20 flex items-center justify-center"
      >
        {/* INNER GIRL IMAGE/VIDEO CONTAINER */}
        <motion.div 
          animate={{ 
            scale: isSpeaking ? [1, 1.02, 1] : 1,
          }}
          transition={{ duration: 0.5, repeat: isSpeaking ? Infinity : 0 }}
          className="relative w-64 h-64 rounded-full overflow-hidden border-[3px] border-white/20 shadow-2xl bg-black/20 backdrop-blur-sm"
          style={{ boxShadow: `0 0 50px -10px ${glowColors.main}` }}
        >
          {/* HIGH FIDELITY VIDEO (IF READY AND SPEAKING) */}
          <AnimatePresence mode="wait">
            {isSpeaking && currentVideoUrl ? (
              <motion.video 
                key="video"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                src={currentVideoUrl}
                autoPlay
                muted
                className="w-full h-full object-cover scale-110"
              />
            ) : (
              <motion.img 
                key="image"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                src="/aura_girl.png" 
                alt="Aura" 
                className="w-full h-full object-cover scale-110 translate-y-2 select-none"
                style={{ 
                  filter: sentiment === 'negative' ? 'grayscale(0.3) brightness(0.8)' : 'none',
                  transition: 'filter 2s ease'
                }}
              />
            )}
          </AnimatePresence>

          {/* NEURAL LIP SYNC VISUALIZER (ONLY SHOW IF VIDEO IS NOT READY) */}
          <AnimatePresence>
            {isSpeaking && !currentVideoUrl && (
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="mt-[65px] flex items-end justify-center gap-[4px] h-12">
                  {[...Array(12)].map((_, i) => (
                    <motion.div 
                      key={i}
                      animate={{ 
                        height: [4, Math.random() * 24 + 8, 4],
                        opacity: [0.3, 0.8, 0.3],
                        backgroundColor: [glowColors.main, '#ffffff', glowColors.main]
                      }}
                      transition={{ 
                        duration: 0.2 + (Math.random() * 0.2), 
                        repeat: Infinity, 
                        delay: i * 0.03 
                      }}
                      className="w-[2px] rounded-full shadow-[0_0_10px_rgba(255,255,255,0.5)]"
                    />
                  ))}
                </div>
              </div>
            )}
          </AnimatePresence>

          {/* NEURAL SCAN/DATA OVERLAY (Futuristic touch) */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />
          
          {/* BLINKING/LIFE SPARKLE OVERLAY */}
          <motion.div 
            animate={{ 
              opacity: [0, 0.4, 0, 0, 0],
            }}
            transition={{ 
              duration: 4, 
              repeat: Infinity, 
              times: [0, 0.05, 0.1, 0.5, 1],
              repeatDelay: 2
            }}
            className="absolute inset-0 bg-white/5 pointer-events-none"
          />
        </motion.div>

        {/* ORBITING PARTICLES */}
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              rotate: 360,
              scale: [1, 1.2, 1]
            }}
            transition={{
              rotate: { duration: 10 + i * 5, repeat: Infinity, ease: "linear" },
              scale: { duration: 3, repeat: Infinity }
            }}
            className="absolute w-72 h-72 rounded-full border border-white/5 pointer-events-none"
            style={{ rotate: i * 120 }}
          />
        ))}
      </motion.div>
    </div>
  );
};


export default Avatar;

