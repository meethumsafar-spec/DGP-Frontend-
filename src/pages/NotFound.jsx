import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import Header from '../components/Navbar';

export default function NotFound() {
  const [searchQuery, setSearchQuery] = useState('');
  const [isCopied, setIsCopied] = useState(false);
  const canvasRef = useRef(null);

  // Canvas interactive dot constellation animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Mouse coordinates for constellation interaction
    let mouse = { x: -1000, y: -1000, radius: 150 };
    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    window.addEventListener('mousemove', handleMouseMove);

    const handleMouseLeave = () => {
      mouse.x = -1000;
      mouse.y = -1000;
    };
    window.addEventListener('mouseleave', handleMouseLeave);

    // Create particles
    const particleCount = Math.floor((width * height) / 18000);
    const particles = [];

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.8,
        vy: (Math.random() - 0.5) * 0.8,
        radius: Math.random() * 1.5 + 1,
      });
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Update and draw particles
      for (let i = 0; i < particles.length; i++) {
        let p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        // Draw particle dot
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(234, 88, 12, 0.4)'; // subtle orange tint
        ctx.fill();

        // Connect particles within threshold
        for (let j = i + 1; j < particles.length; j++) {
          let p2 = particles[j];
          let dx = p.x - p2.x;
          let dy = p.y - p2.y;
          let dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            // Alpha based on distance
            ctx.strokeStyle = `rgba(245, 158, 11, ${0.12 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }

        // Connect with mouse
        let mdx = p.x - mouse.x;
        let mdy = p.y - mouse.y;
        let mdist = Math.sqrt(mdx * mdx + mdy * mdy);
        if (mdist < mouse.radius) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(234, 88, 12, ${0.25 * (1 - mdist / mouse.radius)})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/?search=${encodeURIComponent(searchQuery)}`;
    }
  };

  const copyPath = () => {
    const dummy = window.location.href;
    const el = document.createElement('textarea');
    el.value = dummy;
    document.body.appendChild(el);
    el.select();
    document.execCommand('copy');
    document.body.removeChild(el);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Contact', path: '/contact' },
    // { name: 'Dashboard', path: '/dashboard' },
  ];

  return (
    <div className="min-h-screen w-full bg-zinc-50 text-zinc-900 relative overflow-hidden flex flex-col justify-between font-sans select-none">
      
      {/* Interactive Dot Constellation Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none z-0 opacity-80"
      />

      {/* Soft gradient ambient accents */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-orange-500/10 rounded-full blur-[100px]" />
        <div className="absolute top-1/3 -right-32 w-96 h-96 bg-amber-500/10 rounded-full blur-[120px]" />
      </div>

      {/* Header */}
      <Header theme='light' />

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 py-12 z-10 max-w-4xl mx-auto w-full text-center">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="space-y-6 w-full"
        >
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full border border-orange-500/20 bg-orange-50 text-orange-600 text-xs font-semibold tracking-wider uppercase mb-1 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-orange-600 animate-pulse"></span>
            <span>Destination Not Found</span>
          </div>

          {/* Large Bold 404 Heading */}
          <h1 className="text-7xl sm:text-9xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-orange-600 via-amber-600 to-amber-500 drop-shadow-sm">
            404
          </h1>

          <div className="space-y-3 max-w-md mx-auto">
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-900">
              We couldn't find this page.
            </h2>
            <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
              The link you followed may be broken, or the page may have been moved. Let's guide you back to familiar territory.
            </p>
          </div>

          {/* Search Input Bar */}
          <form onSubmit={handleSearch} className="max-w-md mx-auto mt-6 relative">
            <div className="flex items-center rounded-2xl border border-zinc-200 bg-white p-1.5 shadow-xl shadow-orange-500/5 focus-within:border-orange-500 transition-all">
              <div className="pl-3 text-zinc-400">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search resources, services..."
                className="w-full px-3 py-2 bg-transparent border-none outline-none text-sm text-zinc-800 placeholder:text-zinc-400"
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-orange-600 to-amber-500 text-white font-medium text-sm hover:opacity-95 transition-opacity shadow-md shadow-orange-600/20 cursor-pointer"
              >
                Search
              </button>
            </div>
          </form>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <motion.a
              href="/"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-orange-600 via-amber-500 to-amber-500 text-white font-bold text-sm shadow-lg shadow-orange-500/25 flex items-center space-x-2"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              <span>Back to Homepage</span>
            </motion.a>

            <motion.button
              onClick={copyPath}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="px-6 py-3 rounded-xl border border-zinc-200 bg-white hover:bg-zinc-100 text-zinc-700 text-sm font-semibold transition-all shadow-sm flex items-center space-x-2 cursor-pointer"
            >
              <svg className="w-4 h-4 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
              </svg>
              <span>{isCopied ? 'Link Copied!' : 'Copy Current URL'}</span>
            </motion.button>
          </div>

          {/* Quick Navigation Cards */}
          <div className="pt-8 max-w-2xl mx-auto">
            <p className="text-xs uppercase tracking-wider font-semibold text-zinc-400 mb-4">
              Quick Navigation
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {quickLinks.map((link, idx) => (
                <motion.a
                  key={idx}
                  href={link.path}
                  whileHover={{ y: -3 }}
                  className="p-3.5 rounded-xl border border-zinc-200 bg-white hover:border-orange-500/50 hover:shadow-md text-sm font-semibold text-zinc-700 transition-all flex items-center justify-between group"
                >
                  <span>{link.name}</span>
                  <svg className="w-4 h-4 text-zinc-400 group-hover:text-orange-600 group-hover:translate-x-0.5 transition-all" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </motion.a>
              ))}
            </div>
          </div>
        </motion.div>
      </main>

      {/* Footer Branding */}
      <footer className="w-full pt-8 pb-6 border-t border-zinc-200 bg-white/80 relative overflow-hidden z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 0.25, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="w-full flex justify-center items-end select-none px-4"
        >
          <span 
            className="font-black text-transparent bg-clip-text bg-gradient-to-t from-orange-600 via-amber-500 to-amber-300 uppercase block text-center w-full leading-none tracking-tighter"
            style={{ fontSize: "clamp(1.5rem, 6.5vw, 6rem)" }}
          >
            DIGITALGROWTHPARTNER
          </span>
        </motion.div>
      </footer>
    </div>
  );
}