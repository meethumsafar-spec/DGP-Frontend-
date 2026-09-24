import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Sparkles, Send, Mail, User, ShieldCheck } from "lucide-react";

export function ConnectWithUs() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [focusedInput, setFocusedInput] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (fullName.trim() && email.trim()) {
      setIsSubscribed(true);
      setTimeout(() => {
        setIsSubscribed(false);
        setFullName("");
        setEmail("");
      }, 3500);
    }
  };

  return (
    <div className="relative min-h-screen w-full bg-zinc-950 text-white flex items-center justify-center p-4 sm:p-8 overflow-hidden font-sans selection:bg-orange-500 selection:text-white">
      
      {}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Glowing Orange Primary Ambient Blur */}
        <motion.div 
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
            x: [0, 30, 0],
            y: [0, -20, 0]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[380px] sm:w-[550px] h-[380px] sm:h-[550px] bg-gradient-to-tr from-orange-600/30 to-amber-500/20 rounded-full blur-[120px]"
        />
        
        {/* Secondary Deep Red/Orange Ambient Light */}
        <motion.div 
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.2, 0.4, 0.2],
            x: [0, -40, 0],
            y: [0, 30, 0]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-1/4 right-1/3 translate-x-1/2 translate-y-1/2 w-[350px] sm:w-[500px] h-[350px] sm:h-[500px] bg-gradient-to-br from-red-600/25 to-orange-500/20 rounded-full blur-[130px]"
        />

        {/* Subtle Background Grid Line Texture */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
      </div>

      {}
      <div className="absolute top-0 right-0 w-36 sm:w-60 h-16 sm:h-28 bg-gradient-to-l from-[#ff5500] to-orange-600 transform translate-x-8 -translate-y-8 rotate-12 pointer-events-none shadow-[0_10px_30px_rgba(255,85,0,0.5)] z-20 rounded-b-3xl border-b border-l border-white/30 backdrop-blur-md" />

      {}
      <motion.div 
        initial={{ opacity: 0, y: 30, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full max-w-4xl mx-auto py-12 px-6 sm:px-14 rounded-[38px] bg-zinc-900/40 backdrop-blur-2xl border border-white/15 shadow-[0_25px_80px_-15px_rgba(0,0,0,0.8),0_0_30px_0_rgba(255,85,0,0.12)] text-center overflow-hidden"
      >
        {/* Glass Reflection Lens Highlight */}
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-gradient-to-br from-white/20 via-white/5 to-transparent rounded-full blur-2xl pointer-events-none" />

        {}
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-semibold text-orange-400 mb-6 shadow-inner"
        >
          <Sparkles className="w-3.5 h-3.5 text-orange-400 animate-pulse" />
          <span>JOIN OUR EXCLUSIVE NETWORK</span>
        </motion.div>

        <div className="relative mb-10 select-none">
          <h2 className="text-4xl sm:text-6xl md:text-7xl font-black uppercase tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-white via-zinc-200 to-zinc-400 filter drop-shadow-[0_2px_10px_rgba(255,255,255,0.15)]">
            CONNECT WITH <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-orange-500 to-amber-300 drop-shadow-[0_0_20px_rgba(255,85,0,0.6)]">US</span>
          </h2>
          <p className="mt-3 text-zinc-400 text-sm sm:text-base font-medium max-w-lg mx-auto leading-relaxed">
            Stay updated with our latest growth insights, strategies, and exclusive digital performance techniques.
          </p>
        </div>

        {}
        <form onSubmit={handleSubmit} className="relative max-w-3xl mx-auto">
          {/* Outer Black Capsule Container */}
          <div className="relative p-2.5 sm:p-3.5 rounded-[32px] sm:rounded-full bg-black/60 backdrop-blur-xl border border-white/15 shadow-[0_15px_40px_rgba(0,0,0,0.7),inset_0_1px_1px_rgba(255,255,255,0.2)] flex flex-col sm:flex-row items-center gap-3.5 transition-all">
            
            {/* Glossy Metallic Silver Glass Pill Input 1: Full Name */}
            <div className="relative w-full sm:w-1/2 group">
              <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none z-10">
                <User className={`w-4 h-4 transition-colors duration-200 ${focusedInput === 'name' ? 'text-orange-400' : 'text-zinc-500'}`} />
              </div>
              <input
                type="text"
                required
                value={fullName}
                onFocus={() => setFocusedInput('name')}
                onBlur={() => setFocusedInput(null)}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Full Name"
                className="w-full bg-gradient-to-b from-zinc-200 via-zinc-300 to-zinc-400 text-zinc-950 placeholder-zinc-600 font-extrabold pl-12 pr-6 py-3.5 sm:py-4 rounded-full border border-white/60 shadow-[inset_0_2px_4px_rgba(255,255,255,0.8),inset_0_-2px_4px_rgba(0,0,0,0.2),0_4px_12px_rgba(0,0,0,0.3)] focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-400 transition-all text-sm sm:text-base"
              />
              {/* Glass Sheen Reflective Highlight Overlay */}
              <div className="absolute top-1/2 -translate-y-1/2 left-3 right-3 h-[45%] bg-gradient-to-b from-white/40 to-transparent rounded-full pointer-events-none" />
            </div>

            {/* Glossy Metallic Silver Glass Pill Input 2: Email */}
            <div className="relative w-full sm:w-1/2 group">
              <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none z-10">
                <Mail className={`w-4 h-4 transition-colors duration-200 ${focusedInput === 'email' ? 'text-orange-400' : 'text-zinc-500'}`} />
              </div>
              <input
                type="email"
                required
                value={email}
                onFocus={() => setFocusedInput('email')}
                onBlur={() => setFocusedInput(null)}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="xyz@gmail.com"
                className="w-full bg-gradient-to-b from-zinc-200 via-zinc-300 to-zinc-400 text-zinc-950 placeholder-zinc-600 font-extrabold pl-12 pr-6 py-3.5 sm:py-4 rounded-full border border-white/60 shadow-[inset_0_2px_4px_rgba(255,255,255,0.8),inset_0_-2px_4px_rgba(0,0,0,0.2),0_4px_12px_rgba(0,0,0,0.3)] focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-400 transition-all text-sm sm:text-base"
              />
              {/* Glass Sheen Reflective Highlight Overlay */}
              <div className="absolute top-1/2 -translate-y-1/2 left-3 right-3 h-[45%] bg-gradient-to-b from-white/40 to-transparent rounded-full pointer-events-none" />
            </div>

          </div>

          {}
          <div className="mt-8 flex flex-col items-center justify-center">
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 0 35px rgba(255,85,0,0.7)" }}
              whileTap={{ scale: 0.96 }}
              type="submit"
              className="relative overflow-hidden group bg-gradient-to-r from-[#ff5500] via-[#ff6600] to-[#e63900] text-white font-black text-base sm:text-lg px-12 py-3.5 sm:py-4 rounded-full shadow-[0_10px_30px_rgba(255,85,0,0.4)] border border-orange-300/40 transition-all duration-300 flex items-center gap-2.5 tracking-wide cursor-pointer"
            >
              {/* Hover Gloss Sheen Animation */}
              <div className="absolute -top-12 -bottom-12 -left-16 w-12 bg-white/30 rotate-12 transition-all duration-1000 group-hover:left-[120%] pointer-events-none blur-sm" />

              <AnimatePresence mode="wait">
                {isSubscribed ? (
                  <motion.div 
                    key="subscribed"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="flex items-center gap-2 text-white"
                  >
                    <CheckCircle2 className="w-5 h-5 text-white animate-bounce" />
                    <span>Subscribed!</span>
                  </motion.div>
                ) : (
                  <motion.div 
                    key="subscribe"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="flex items-center gap-2"
                  >
                    <span>Subscribe</span>
                    <Send className="w-4 h-4 text-orange-200 transition-transform group-hover:translate-x-1 group-hover:-translate-y-0.5" />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>

            {/* Privacy Trust Badge */}
            <div className="mt-4 flex items-center justify-center gap-1.5 text-xs text-zinc-500 font-medium">
              <ShieldCheck className="w-3.5 h-3.5 text-zinc-400" />
              <span>100% secure. We respect your privacy & zero spam.</span>
            </div>
          </div>
        </form>

      </motion.div>
    </div>
  );
}