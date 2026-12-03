'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Gift, Cake, Sparkles, Star } from 'lucide-react';

const BirthdayPage = () => {
  const [currentPage, setCurrentPage] = useState(0);
  const [isFlipping, setIsFlipping] = useState(false);
  const [showFlowers, setShowFlowers] = useState(false);
  const [flowers, setFlowers] = useState<Array<{ id: number, x: number, y: number, delay: number, type: string }>>([]);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [mouseClickPosition, setMouseClickPosition] = useState({ x: 0, y: 0 });
  const [showMonkeyWaves, setShowMonkeyWaves] = useState(false);
  const [monkeyWaves, setMonkeyWaves] = useState<Array<{ id: number, x: number, y: number, delay: number, rotation: number, scale: number }>>([]);

  const pages = [
    {
      title: "Happy Birthday Bestu!",
      subtitle: "Mere Promises Tujhse",
      content: [
        "• Promise karti hoon k tere ilawa kisi ko bestu nahi banaungi... 🙈",
        "• Tujhe kabhi ignore nahi karungi... unless tu mujhe pehle kare",
        "• Jab bhi naraz houngi... tu hi manayega, that's the rule! 🙈",
        "• Meri life mein koi aur bestu nahi chahiye... tu hi kaafi hai",
        "• Tu hai mera first aur last bestu... ab kya karein, tujhse hi stuck hoon 💚"
      ],
      footer: "Tu mera bestu hai... ab kya karein! 💚",
      type: "promises"
    },
    {
      title: "Dekh Bestu...",
      content: [
        "Tu pagal hai. Full on crazy.",
        "Lekin... tu MERA pagal hai.",
        "Jab bhi main naraz hoti hoon, tu puchta rehta hai 'kya hua batao mujhe'",
        "aur phir mera mood theek kar deta hai.",
        "Tujh jaisa koi nahi... seriously, koi nahi!"
      ],
      hasImage: true,
      type: "message"
    },
    {
      title: "Aaj Tera Din Hai!",
      content: [
        "• Aaj ka din special hai kyun ke mera monkey duniya mein aaya tha!",
        "• Tere bina din normal lagta hai, tere saath har cheez cinematic ho jati hai.",
        "• Tu thora pagal hai, thora special hai… lekin 100% mera bestu hai.",
        "• Tu hai hi aisa... koi dusra nahi ho sakta!"
      ],
      wishes: [
        "• Kamyabi milti rahe har taraf 🌟",
        "• Hamesha itna hi crazy reh",
        "• Mera bestu reh... hamesha 💚"
      ],
      type: "waves"
    },
    {
      title: "Happy Birthday Bestu!",
      content: [
        "• Shayad hum itne purane dost nahi hain, lekin lagta hai jaise saalon se saath hain.",
        "• Waqt kam tha, lekin connection itna strong ke sab kuch apna sa lagne laga.",
        "• Pata nahi kaise, par tu itna close ho gaya jaise bachpan ka dost ho.",
        "• Bas ek dua hai… ye dosti kabhi na tootay, chahe koi kuch bhi kahe ya kuch bhi ho jaye."
      ],

      footer: "Teri Bestie Forever 💚",
      type: "final"
    }
  ];

  const nextPage = () => {
    if (currentPage < pages.length - 1 && !isFlipping) {
      setIsFlipping(true);
      setTimeout(() => {
        setCurrentPage(currentPage + 1);
        setIsFlipping(false);
      }, 600);
    }
  };

  const prevPage = () => {
    if (currentPage > 0 && !isFlipping) {
      setIsFlipping(true);
      setTimeout(() => {
        setCurrentPage(currentPage - 1);
        setIsFlipping(false);
      }, 600);
    }
  };

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') nextPage();
      if (e.key === 'ArrowLeft') prevPage();
    };

    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('keydown', handleKeyPress);
    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('keydown', handleKeyPress);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [currentPage, isFlipping]);

  const handleFlowersClick = () => {
    const flowerTypes = ['🌸', '🌺', '🌻', '🌷', '🌹', '🌼', '💮', '🏵️'];
    
    const newFlowers = Array.from({ length: 30 }, (_, i) => ({
      id: Date.now() + i,
      x: Math.random() * 100,
      y: -80,
      delay: Math.random() * 4,
      type: flowerTypes[Math.floor(Math.random() * flowerTypes.length)]
    }));
    
    setFlowers(newFlowers);
    setShowFlowers(true);
    
    setTimeout(() => {
      setShowFlowers(false);
      setFlowers([]);
    }, 8000);
  };

  const handleBoyClick = (e: React.MouseEvent) => {
    // Store click position
    setMouseClickPosition({ x: e.clientX, y: e.clientY });
    
    // Check if next page exists, if not go to first page
    const nextPageIndex = currentPage < pages.length - 1 ? currentPage + 1 : 0;
    
    // Create bananas for boy - all over screen
    const newBananas = Array.from({ length: 30 }, (_, i) => ({
      id: Date.now() + i,
      x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000),
      y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 800),
      delay: Math.random() * 2,
      rotation: Math.random() * 360,
      scale: 0.5 + Math.random() * 1
    }));
    
    setMonkeyWaves(newBananas);
    setShowMonkeyWaves(true);
    
    // Change page after bananas start
    setTimeout(() => {
      setCurrentPage(nextPageIndex);
    }, 500);
    
    setTimeout(() => {
      setShowMonkeyWaves(false);
      setMonkeyWaves([]);
    }, 3000);
  };

  const handleGirlClick = (e: React.MouseEvent) => {
    // Store click position
    setMouseClickPosition({ x: e.clientX, y: e.clientY });
    
    // Check if next page exists, if not go to first page
    const nextPageIndex = currentPage < pages.length - 1 ? currentPage + 1 : 0;
    
    // Create only roses for girl - all over screen
    const newFlowers = Array.from({ length: 35 }, (_, i) => ({
      id: Date.now() + i,
      x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000),
      y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 800),
      delay: Math.random() * 3,
      type: '🌹'
    }));
    
    setFlowers(newFlowers);
    setShowFlowers(true);
    
    // Change page after roses start
    setTimeout(() => {
      setCurrentPage(nextPageIndex);
    }, 500);
    
    setTimeout(() => {
      setShowFlowers(false);
      setFlowers([]);
    }, 6000);
  };

  const MonkeyWaves = () => (
    <AnimatePresence>
      {showMonkeyWaves && (
        <div className="fixed inset-0 overflow-hidden pointer-events-none z-50">
          {monkeyWaves.map((banana) => (
            <motion.div
              key={banana.id}
              initial={{ scale: 0, opacity: 0, rotate: 0 }}
              animate={{
                scale: [0, banana.scale, banana.scale * 0.8, 0],
                opacity: [0, 1, 0.8, 0],
                rotate: [0, banana.rotation, banana.rotation * 2],
                y: [0, -80, -150]
              }}
              exit={{ opacity: 0, scale: 0 }}
              transition={{
                duration: 3,
                delay: banana.delay,
                ease: "easeOut"
              }}
              className="absolute text-3xl md:text-5xl"
              style={{
                left: banana.x,
                top: banana.y,
                filter: 'drop-shadow(0 0 15px rgba(255, 255, 255, 0.8))'
              }}
            >
              🍌
            </motion.div>
          ))}
        </div>
      )}
    </AnimatePresence>
  );

  const FloatingFlowers = () => (
    <AnimatePresence>
      {showFlowers && (
        <div className="fixed inset-0 overflow-hidden pointer-events-none z-50">
          {flowers.map((flower) => (
            <motion.div
              key={flower.id}
              initial={{ scale: 0, opacity: 0, rotate: 0 }}
              animate={{
                scale: [0, 1.5, 0.8, 0],
                opacity: [0, 1, 0.8, 0],
                rotate: [0, 180, 360],
                y: [0, -80, -150]
              }}
              exit={{ opacity: 0, scale: 0 }}
              transition={{
                duration: 3,
                delay: flower.delay,
                ease: "easeOut"
              }}
              className="absolute text-3xl md:text-5xl"
              style={{
                left: flower.x,
                top: flower.y,
                filter: 'drop-shadow(0 0 15px rgba(255, 255, 255, 0.8))'
              }}
            >
              {flower.type}
            </motion.div>
          ))}
        </div>
      )}
    </AnimatePresence>
  );

  const BackgroundEffects = () => (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Animated glowing orbs */}
      <motion.div
        animate={{
          x: [0, 100, 0],
          y: [0, -50, 0],
          scale: [1, 1.5, 1]
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute top-20 left-20 w-32 h-32 bg-emerald-500/20 rounded-full blur-3xl"
      />
      <motion.div
        animate={{
          x: [0, -100, 0],
          y: [0, 50, 0],
          scale: [1, 1.3, 1]
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute bottom-20 right-20 w-40 h-40 bg-cyan-500/20 rounded-full blur-3xl"
      />

      {/* Floating particles */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-emerald-400 rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [-20, 20],
            opacity: [0, 1, 0],
            scale: [0, 1, 0]
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 2,
            ease: "easeInOut"
          }}
        />
      ))}

      {/* Twinkling stars */}
      {[...Array(40)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 bg-emerald-400 rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            opacity: [0, 1, 0],
            scale: [0, 1, 0]
          }}
          transition={{
            duration: 2 + Math.random() * 3,
            repeat: Infinity,
            delay: Math.random() * 5,
            ease: "easeInOut"
          }}
        />
      ))}
    </div>
  );

  const CustomCursor = () => (
    <>
      {/* Banana cursor */}
      <div
        className="fixed pointer-events-none z-40"
        style={{
          left: mousePosition.x - 15,
          top: mousePosition.y - 15,
        }}
      >
        <motion.div
          className="text-2xl"
          animate={{
            rotate: [0, -10, 10, 0],
            scale: [1, 1.1, 1]
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          🍌
        </motion.div>
      </div>

      {/* Light waves around cursor */}
      <div
        className="fixed pointer-events-none z-40"
        style={{
          left: mousePosition.x - 30,
          top: mousePosition.y - 30,
        }}
      >
        <motion.div
          className="w-16 h-16 rounded-full bg-gradient-to-r from-pink-400/20 to-purple-400/20 blur-xl"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>

      <div
        className="fixed pointer-events-none z-40"
        style={{
          left: mousePosition.x - 25,
          top: mousePosition.y - 25,
        }}
      >
        <motion.div
          className="w-12 h-12 rounded-full bg-gradient-to-r from-cyan-400/30 to-emerald-400/30 blur-lg"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.4, 0.6, 0.4]
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.3
          }}
        />
      </div>

      <div
        className="fixed pointer-events-none z-40"
        style={{
          left: mousePosition.x - 20,
          top: mousePosition.y - 20,
        }}
      >
        <motion.div
          className="w-10 h-10 rounded-full bg-gradient-to-r from-yellow-400/40 to-orange-400/40 blur-md"
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.5, 0.7, 0.5]
          }}
          transition={{
            duration: 1,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.6
          }}
        />
      </div>
    </>
  );

  const renderPage = (page: any, index: number) => {
    return (
      <motion.div
        key={index}
        initial={{ rotateY: 90, opacity: 0 }}
        animate={{ rotateY: 0, opacity: 1 }}
        exit={{ rotateY: -90, opacity: 0 }}
        transition={{ duration: 0.6, ease: "easeInOut" }}
        className="absolute inset-0 w-full h-full"
        style={{ transformStyle: 'preserve-3d' }}
      >
        <div className="w-full h-full bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-2xl shadow-2xl border border-emerald-500/20 backdrop-blur-xl overflow-hidden relative">

          {/* Glassmorphism overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 via-cyan-500/5 to-teal-500/10 backdrop-blur-sm" />

          {/* Page content */}
          <div className="relative z-10 p-6 md:p-8 h-full flex flex-col justify-between text-white">

            {/* Header */}
            <div className="text-center mb-4">
              <motion.h1
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-emerald-400 via-cyan-400 to-teal-400 bg-clip-text text-transparent mb-2"
              >
                {page.title}
              </motion.h1>
              {page.subtitle && (
                <motion.h2
                  initial={{ y: -20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="text-lg md:text-xl text-cyan-300 font-semibold"
                >
                  {page.subtitle}
                </motion.h2>
              )}
            </div>

            {/* Main content - Centered */}
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center max-w-2xl flex items-center justify-center min-h-[200px]">
                {page.type === 'promises' && (
                  <div className="space-y-3">
                    {page.content.map((promise: string, i: number) => (
                      <motion.div
                        key={i}
                        initial={{ x: -30, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: 0.1 * i }}
                        className="flex items-start gap-2 text-xs md:text-sm text-slate-200"
                      >
                        <span className="text-lg text-emerald-400 font-bold">{i + 1}.</span>
                        <span>{promise}</span>
                      </motion.div>
                    ))}
                  </div>
                )}

                {page.type === 'message' && (
                  <div className="space-y-4">
                    <motion.p
                      initial={{ scale: 0.9, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: 0.2 }}
                      className="text-xs md:text-sm text-slate-200 leading-relaxed"
                    >
                      {page.content.map((promise: string, i: number) => (
                        <motion.div
                          key={i}
                          initial={{ x: -30, opacity: 0 }}
                          animate={{ x: 0, opacity: 1 }}
                          transition={{ delay: 0.1 * i }}
                          className="flex items-start gap-2 text-xs md:text-sm text-slate-200"
                        >
                          <span className="text-lg text-emerald-400 font-bold">{i + 1}.</span>
                          <span>{promise}</span>
                        </motion.div>
                      ))}
                    </motion.p>
                    {/* {page.hasImage && (
                      <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: 0.4 }}
                        className="w-32 h-32 mx-auto bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 rounded-xl flex items-center justify-center border border-emerald-400/30"
                      >
                        <div className="text-center">
                          <div className="text-3xl md:text-4xl mb-1">🐵</div>
                          <p className="text-emerald-300 text-xs md:text-sm">Bestu Memories</p>
                        </div>
                      </motion.div>
                    )} */}
                  </div>
                )}

                {page.type === 'waves' && (
                  <div className="space-y-4">
                    <motion.p
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.2 }}
                      className="text-xs md:text-sm text-slate-200 leading-relaxed"
                    >
                      {page.content.map((promise: string, i: number) => (
                        <motion.div
                          key={i}
                          initial={{ x: -30, opacity: 0 }}
                          animate={{ x: 0, opacity: 1 }}
                          transition={{ delay: 0.1 * i }}
                          className="flex items-start gap-2 text-xs md:text-sm text-slate-200"
                        >
                          <span className="text-lg text-emerald-400 font-bold">{i + 1}.</span>
                          <span>{promise}</span>
                        </motion.div>
                      ))}
                    </motion.p>
                    <motion.div
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.4 }}
                      className="space-y-2"
                    >
                      {page.wishes.map((wish: string, i: number) => (
                        <motion.div
                          key={i}
                          initial={{ x: 20, opacity: 0 }}
                          animate={{ x: 0, opacity: 1 }}
                          transition={{ delay: 0.5 + 0.1 * i }}
                          className="text-sm md:text-base text-emerald-300 font-semibold p-2 rounded-lg bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 border border-emerald-400/20"
                        >
                          {wish}
                        </motion.div>
                      ))}
                    </motion.div>
                  </div>
                )}

                {page.type === 'final' && (
                  <div className="space-y-4">
                    <motion.p
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.2 }}
                      className="text-xs md:text-sm text-slate-200 leading-relaxed"
                    >
                      {page.content.map((promise: string, i: number) => (
                        <motion.div
                          key={i}
                          initial={{ x: -30, opacity: 0 }}
                          animate={{ x: 0, opacity: 1 }}
                          transition={{ delay: 0.1 * i }}
                          className="flex items-start gap-2 text-xs md:text-sm text-slate-200"
                        >
                          <span className="text-lg text-emerald-400 font-bold">{i + 1}.</span>
                          <span>{promise}</span>
                        </motion.div>
                      ))}
                    </motion.p>
                  </div>
                )}
              </div>
            </div>

            {/* Footer */}
            <div className="text-center mt-4">
              {page.footer && (
                <motion.p
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.6 }}
                  className="text-lg md:text-xl text-emerald-400 font-bold"
                >
                  {page.footer}
                </motion.p>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950 relative overflow-hidden" style={{ cursor: 'none' }}>

      {/* Background effects */}
      <BackgroundEffects />
      <FloatingFlowers />
      <MonkeyWaves />
      <CustomCursor />

      {/* Main split screen layout */}
      <div className="relative z-10 min-h-screen flex flex-col md:flex-row">

        {/* LEFT SIDE - Book */}
        <div className="w-full md:w-1/2 flex items-center justify-center p-4 md:p-8">
          <div className="relative w-full max-w-2xl h-[400px] md:h-[500px]">

            {/* Book pages */}
            <div className="relative w-full h-full" style={{ perspective: '2000px' }}>
              <AnimatePresence mode="wait">
                {renderPage(pages[currentPage], currentPage)}
              </AnimatePresence>
            </div>

            {/* Page indicators */}
            <div className="absolute bottom-4 md:bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-2">
              {pages.map((_, index) => (
                <button
                  key={index}
                  onClick={() => !isFlipping && setCurrentPage(index)}
                  className={`w-2 h-2 md:w-3 md:h-3 rounded-full transition-all duration-300 ${index === currentPage
                      ? 'bg-emerald-400 w-6 md:w-8'
                      : 'bg-white/30 hover:bg-white/50'
                    }`}
                />
              ))}
            </div>

            {/* Floating icons */}
            <motion.div
              animate={{ y: [0, -20, 0], rotate: [0, 10, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute top-10 left-10 text-emerald-400 opacity-60"
            >
              <Cake className="w-6 h-6 md:w-8 md:h-8" />
            </motion.div>

            <motion.div
              animate={{ y: [0, -15, 0], rotate: [0, -15, 15, 0] }}
              transition={{ duration: 3, repeat: Infinity, delay: 1 }}
              className="absolute top-20 right-20 text-cyan-400 opacity-60"
            >
              <Gift className="w-5 h-5 md:w-7 md:h-7" />
            </motion.div>

            <motion.div
              animate={{ scale: [1, 1.2, 1], rotate: [0, 180, 360] }}
              transition={{ duration: 5, repeat: Infinity, delay: 2 }}
              className="absolute bottom-20 left-20 text-teal-400 opacity-60"
            >
              <Sparkles className="w-5 h-5 md:w-7 md:h-7" />
            </motion.div>

            <motion.div
              animate={{ y: [0, -10, 0], rotate: [0, 360] }}
              transition={{ duration: 6, repeat: Infinity, delay: 3 }}
              className="absolute bottom-10 right-10 text-yellow-400 opacity-60"
            >
              <Star className="w-5 h-5 md:w-7 md:h-7" />
            </motion.div>
          </div>
        </div>

        {/* RIGHT SIDE - Two Monkeys */}
        <div className="w-full md:w-1/2 flex items-center justify-center p-4 md:p-8">
          <motion.div
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="relative flex gap-4 md:gap-8"
          >
            {/* Boy Monkey - Larakha */}
            <motion.div
              onClick={handleBoyClick}
              animate={{
                y: [0, -20, 0],
                rotate: [0, -5, 5, 0],
                scale: [1, 1.05, 1]
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="relative cursor-pointer"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              {/* Boy Monkey SVG - Shy Style */}
              <svg width="250" height="320" viewBox="0 0 250 320" className="w-48 h-60 md:w-56 md:h-72">
                {/* Tail */}
                <path d="M 180 240 Q 210 220 230 240 Q 240 260 220 280"
                  fill="none" stroke="#8B4513" strokeWidth="10" strokeLinecap="round" />

                {/* Body - Dark brown */}
                <ellipse cx="125" cy="200" rx="50" ry="60" fill="#8B4513" stroke="#654321" strokeWidth="3" />

                {/* Belly */}
                <ellipse cx="125" cy="206" rx="28" ry="36" fill="#FFE4B5" />

                {/* Head */}
                <ellipse cx="125" cy="110" rx="40" ry="38" fill="#8B4513" stroke="#654321" strokeWidth="3" />

                {/* Face */}
                <ellipse cx="125" cy="112" rx="32" ry="28" fill="#FFE4B5" />

                {/* Ears */}
                <circle cx="90" cy="100" r="14" fill="#8B4513" stroke="#654321" strokeWidth="3" />
                <circle cx="160" cy="100" r="14" fill="#8B4513" stroke="#654321" strokeWidth="3" />
                <circle cx="90" cy="100" r="7" fill="#FFB6C1" />
                <circle cx="160" cy="100" r="7" fill="#FFB6C1" />

                {/* Shy eyes */}
                <ellipse cx="110" cy="115" rx="8" ry="5" fill="white" />
                <ellipse cx="140" cy="115" rx="8" ry="5" fill="white" />
                <circle cx="112" cy="116" r="3" fill="#4A4A4A" />
                <circle cx="138" cy="116" r="3" fill="#4A4A4A" />
                <circle cx="113" cy="115" r="1" fill="white" />
                <circle cx="137" cy="115" r="1" fill="white" />

                {/* Blush */}
                <ellipse cx="85" cy="122" rx="12" ry="8" fill="#FF69B4" opacity="0.7" />
                <ellipse cx="165" cy="122" rx="12" ry="8" fill="#FF69B4" opacity="0.7" />

                {/* Nose */}
                <ellipse cx="125" cy="128" rx="4" ry="2" fill="#654321" />

                {/* Mouth */}
                <path d="M 118 138 Q 125 141 132 138"
                  fill="none" stroke="#654321" strokeWidth="1.5" strokeLinecap="round" />

                {/* Arms */}
                <ellipse cx="70" cy="175" rx="12" ry="32" fill="#8B4513" stroke="#654321" strokeWidth="3"
                  transform="rotate(-60 70 175)" />
                <ellipse cx="180" cy="175" rx="12" ry="32" fill="#8B4513" stroke="#654321" strokeWidth="3"
                  transform="rotate(60 180 175)" />

                {/* Hands */}
                <circle cx="50" cy="145" r="10" fill="#8B4513" stroke="#654321" strokeWidth="3" />
                <circle cx="200" cy="145" r="10" fill="#8B4513" stroke="#654321" strokeWidth="3" />

                {/* Legs */}
                <ellipse cx="100" cy="250" rx="12" ry="28" fill="#8B4513" stroke="#654321" strokeWidth="3" />
                <ellipse cx="150" cy="250" rx="12" ry="28" fill="#8B4513" stroke="#654321" strokeWidth="3" />

                {/* Feet */}
                <ellipse cx="100" cy="275" rx="14" ry="10" fill="#654321" />
                <ellipse cx="150" cy="275" rx="14" ry="10" fill="#654321" />

                {/* Cap */}
                <ellipse cx="125" cy="75" rx="28" ry="6" fill="#4169E1" stroke="#1E90FF" strokeWidth="2"
                  transform="rotate(-10 125 75)" />
                <rect x="105" y="62" width="40" height="16" rx="4" fill="#4169E1" stroke="#1E90FF" strokeWidth="2"
                  transform="rotate(-10 125 70)" />
                <circle cx="125" cy="68" r="2" fill="#FFD700" />
              </svg>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="text-cyan-400 font-bold text-lg md:text-xl mt-2 text-center"
              >
                Bestu Boy 🐵
              </motion.p>
            </motion.div>

            {/* Girl Monkey */}
            <motion.div
              onClick={handleGirlClick}
              animate={{
                y: [0, -15, 0],
                rotate: [0, 5, -5, 0],
                scale: [1, 1.03, 1]
              }}
              transition={{
                duration: 3.5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.5
              }}
              className="relative cursor-pointer"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              {/* Girl Monkey SVG - Cute Style */}
              <svg width="250" height="320" viewBox="0 0 250 320" className="w-48 h-60 md:w-56 md:h-72">
                {/* Tail */}
                <path d="M 70 240 Q 40 220 20 240 Q 10 260 30 280"
                  fill="none" stroke="#D2691E" strokeWidth="10" strokeLinecap="round" />

                {/* Body - Light brown */}
                <ellipse cx="125" cy="200" rx="50" ry="60" fill="#D2691E" stroke="#A0522D" strokeWidth="3" />

                {/* Belly */}
                <ellipse cx="125" cy="206" rx="28" ry="36" fill="#FFE4E1" />

                {/* Head */}
                <ellipse cx="125" cy="110" rx="40" ry="38" fill="#D2691E" stroke="#A0522D" strokeWidth="3" />

                {/* Face */}
                <ellipse cx="125" cy="112" rx="32" ry="28" fill="#FFE4E1" />

                {/* Ears */}
                <circle cx="90" cy="100" r="14" fill="#D2691E" stroke="#A0522D" strokeWidth="3" />
                <circle cx="160" cy="100" r="14" fill="#D2691E" stroke="#A0522D" strokeWidth="3" />
                <circle cx="90" cy="100" r="7" fill="#FFC0CB" />
                <circle cx="160" cy="100" r="7" fill="#FFC0CB" />

                {/* Cute eyes */}
                <ellipse cx="110" cy="110" rx="10" ry="12" fill="white" />
                <ellipse cx="140" cy="110" rx="10" ry="12" fill="white" />
                <circle cx="112" cy="112" r="5" fill="#4A4A4A" />
                <circle cx="138" cy="112" r="5" fill="#4A4A4A" />
                <circle cx="114" cy="110" r="2" fill="white" />
                <circle cx="136" cy="110" r="2" fill="white" />

                {/* Eyelashes */}
                <path d="M 105 105 L 108 102" stroke="#4A4A4A" strokeWidth="1" strokeLinecap="round" />
                <path d="M 115 105 L 117 102" stroke="#4A4A4A" strokeWidth="1" strokeLinecap="round" />
                <path d="M 135 105 L 133 102" stroke="#4A4A4A" strokeWidth="1" strokeLinecap="round" />
                <path d="M 145 105 L 142 102" stroke="#4A4A4A" strokeWidth="1" strokeLinecap="round" />

                {/* Blush */}
                <ellipse cx="85" cy="120" rx="12" ry="8" fill="#FFC0CB" opacity="0.6" />
                <ellipse cx="165" cy="120" rx="12" ry="8" fill="#FFC0CB" opacity="0.6" />

                {/* Nose */}
                <ellipse cx="125" cy="125" rx="4" ry="3" fill="#A0522D" />

                {/* Smile */}
                <path d="M 115 135 Q 125 142 135 135"
                  fill="none" stroke="#A0522D" strokeWidth="2" strokeLinecap="round" />

                {/* Arms */}
                <ellipse cx="70" cy="175" rx="12" ry="32" fill="#D2691E" stroke="#A0522D" strokeWidth="3"
                  transform="rotate(-45 70 175)" />
                <ellipse cx="180" cy="175" rx="12" ry="32" fill="#D2691E" stroke="#A0522D" strokeWidth="3"
                  transform="rotate(45 180 175)" />

                {/* Hands */}
                <circle cx="50" cy="155" r="10" fill="#D2691E" stroke="#A0522D" strokeWidth="3" />
                <circle cx="200" cy="155" r="10" fill="#D2691E" stroke="#A0522D" strokeWidth="3" />

                {/* Legs */}
                <ellipse cx="100" cy="250" rx="12" ry="28" fill="#D2691E" stroke="#A0522D" strokeWidth="3" />
                <ellipse cx="150" cy="250" rx="12" ry="28" fill="#D2691E" stroke="#A0522D" strokeWidth="3" />

                {/* Feet */}
                <ellipse cx="100" cy="275" rx="14" ry="10" fill="#A0522D" />
                <ellipse cx="150" cy="275" rx="14" ry="10" fill="#A0522D" />

                {/* Bow */}
                <path d="M 95 85 Q 125 70 155 85 Q 145 78 125 75 Q 105 78 95 85"
                  fill="#FF69B4" stroke="#FF1493" strokeWidth="2" />
                <circle cx="125" cy="78" r="6" fill="#FF69B4" />
                <circle cx="105" cy="82" r="4" fill="#FFC0CB" />
                <circle cx="145" cy="82" r="4" fill="#FFC0CB" />
              </svg>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7 }}
                className="text-pink-400 font-bold text-lg md:text-xl mt-2 text-center"
              >
                Bestie Girl 🐵
              </motion.p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default BirthdayPage;
