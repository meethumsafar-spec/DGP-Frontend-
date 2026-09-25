import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Globe, 
  Search, 
  Target, 
  BarChart3, 
  Share2, 
  Smartphone, 
  Code, 
  Compass
} from 'lucide-react';

const SERVICES = [
  {
    id: 'web-design',
    title: 'Website Design',
    angle: 0, // 12 o'clock (0 deg)
    icon: Globe,
    description: 'High-converting responsive UI/UX tailored for seamless digital engagement.',
    metrics: '+240% Conv. Rate'
  },
  {
    id: 'seo',
    title: 'SEO & Search',
    angle: 45, // 1:30 o'clock
    icon: Search,
    description: 'Dominant organic rankings through deep technical optimization and authority building.',
    metrics: '#1 SERP Ranking'
  },
  {
    id: 'brand-strategy',
    title: 'Brand Strategy',
    angle: 90, // 3 o'clock
    icon: Target,
    description: 'Distinct positioning and visual identity systems that resonate with high-value audiences.',
    metrics: '99% Recognition'
  },
  {
    id: 'analytics',
    title: 'Analytics & Reporting',
    angle: 135, // 4:30 o'clock
    icon: BarChart3,
    description: 'Real-time telemetry and predictive models for actionable marketing decisions.',
    metrics: '100% Attribution'
  },
  {
    id: 'social-media',
    title: 'Social Media Management',
    angle: 180, // 6 o'clock
    icon: Share2,
    description: 'Autonomous content engines driving viral brand affinity and community interaction.',
    metrics: '5.2M Engagement'
  },
  {
    id: 'app-dev',
    title: 'App Development',
    angle: 225, // 7:30 o'clock
    icon: Smartphone,
    description: 'Native iOS/Android and cross-platform high-performance web applications.',
    metrics: '4.9★ App Store'
  },
  {
    id: 'web-dev',
    title: 'Web Development',
    angle: 270, // 9 o'clock
    icon: Code,
    description: 'Blazing fast Jamstack architectures with robust backend integrations.',
    metrics: '99/100 Lighthouse'
  },
  {
    id: 'target-strategy',
    title: 'Target Strategy',
    angle: 315, // 10:30 o'clock
    icon: Compass,
    description: 'Precision buyer persona mapping and hyper-targeted conversion funnels.',
    metrics: '4.8x ROI Average'
  }
];

export default function ClockPage({ theme = "dark" }) {
  const [mode, setMode] = useState('sweep'); // 'sweep' (time), 'demo' (auto-rotate), 'manual'
  const [currentTime, setCurrentTime] = useState(new Date());
  const [demoAngle, setDemoAngle] = useState(0);
  const [hoveredService, setHoveredService] = useState(null);
  const [selectedService, setSelectedService] = useState(SERVICES[0]);
  const [isPlayingDemo] = useState(true);

  const isDark = theme === "dark";

  useEffect(() => {
    if (mode !== 'sweep') return;
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 50); // 20fps smooth update for real-time sweeping
    return () => clearInterval(interval);
  }, [mode]);

  useEffect(() => {
    if (mode !== 'demo' || !isPlayingDemo) return;
    const interval = setInterval(() => {
      setDemoAngle((prev) => (prev + 0.4) % 360);
    }, 20);
    return () => clearInterval(interval);
  }, [mode, isPlayingDemo]);

  // Calculate angles for hands
  let hourHandAngle = 0;
  let minuteHandAngle = 0;
  let secondHandAngle = 0;

  if (mode === 'sweep') {
    const hours = currentTime.getHours() % 12;
    const minutes = currentTime.getMinutes();
    const seconds = currentTime.getSeconds();
    const millis = currentTime.getMilliseconds();

    secondHandAngle = ((seconds + millis / 1000) / 60) * 360;
    minuteHandAngle = ((minutes + seconds / 60) / 60) * 360;
    hourHandAngle = ((hours + minutes / 60) / 12) * 360;
  } else if (mode === 'demo') {
    secondHandAngle = demoAngle;
    minuteHandAngle = demoAngle / 12;
    hourHandAngle = demoAngle / 144;
  } else if (mode === 'manual' && selectedService) {
    secondHandAngle = selectedService.angle;
    minuteHandAngle = selectedService.angle;
    hourHandAngle = selectedService.angle;
  }

  const currentPrimaryAngle = mode === 'manual' 
    ? (selectedService ? selectedService.angle : 0)
    : (secondHandAngle % 360);

  // Find service item nearest to current active needle angle
  const activeServiceByAngle = SERVICES.reduce((prev, curr) => {
    const prevDiff = Math.min(
      Math.abs(prev.angle - currentPrimaryAngle),
      360 - Math.abs(prev.angle - currentPrimaryAngle)
    );
    const currDiff = Math.min(
      Math.abs(curr.angle - currentPrimaryAngle),
      360 - Math.abs(curr.angle - currentPrimaryAngle)
    );
    return currDiff < prevDiff ? curr : prev;
  });

  const activeService = hoveredService || activeServiceByAngle;

  // Theme Dynamic Style Configurations
  const clockContainerBg = isDark
    ? "border-slate-800/80 bg-slate-950/20 backdrop-blur-md shadow-[0_0_40px_rgba(0,0,0,0.5)]"
    : "border-slate-200/90 bg-white/70 backdrop-blur-md shadow-[0_10px_30px_rgba(0,0,0,0.06)]";

  const dashedRingBorder = isDark ? "border-amber-500/20" : "border-amber-500/30";
  const innerRingBorder = isDark ? "border-slate-800/40" : "border-slate-200";

  const hourHandBg = isDark ? "bg-slate-300" : "bg-slate-700";
  const minuteHandBg = isDark ? "bg-slate-100" : "bg-slate-900";

  const nodeInactiveStyle = isDark
    ? "bg-slate-900/90 text-slate-300 border-slate-800 hover:border-amber-500/50 hover:text-amber-400"
    : "bg-white text-slate-700 border-slate-200 hover:border-amber-500/60 hover:text-amber-600 shadow-sm";

  const textInactiveStyle = isDark
    ? "text-slate-400 group-hover:text-slate-200"
    : "text-slate-600 group-hover:text-slate-900 font-medium";

  const subTextRingColor = isDark ? "text-amber-500/40" : "text-amber-600/50";

  return (
    <div className={`relative w-full bg-transparent flex flex-col items-center justify-center overflow-hidden font-sans p-2 sm:p-4 ${isDark ? 'text-slate-100 selection:bg-amber-500 selection:text-slate-950' : 'text-slate-900 selection:bg-amber-500 selection:text-white'}`}>
      
      {/* Main Interactive Clock Body */}
      <main className="relative z-20 flex items-center justify-center w-full max-w-sm sm:max-w-md">
        
        {/* CENTER: THE COMPACT ANALOG CLOCK FACE */}
        <div className="relative w-[240px] h-[240px] sm:w-[320px] sm:h-[320px] flex items-center justify-center flex-shrink-0">
          
          {/* Outer Ambient Ring */}
          <div className={`absolute inset-0 rounded-full border transition-colors duration-500 ${clockContainerBg}`} />
          <div className={`absolute inset-2 sm:inset-3 rounded-full border border-dashed transition-colors duration-500 ${dashedRingBorder}`} />
          <div className={`absolute inset-10 sm:inset-12 rounded-full border transition-colors duration-500 ${innerRingBorder}`} />

          {/* Service Node Circles */}
          {SERVICES.map((service) => {
            const Icon = service.icon;
            const isHighlighted = activeService.id === service.id;
            
            // Calculate X/Y position along circular radius
            const rad = ((service.angle - 90) * Math.PI) / 180;
            const radiusPercent = 38; // distance from center in %
            const xPos = Math.cos(rad) * radiusPercent;
            const yPos = Math.sin(rad) * radiusPercent;

            return (
              <div
                key={service.id}
                style={{
                  left: `calc(50% + ${xPos}%)`,
                  top: `calc(50% + ${yPos}%)`,
                }}
                onMouseEnter={() => setHoveredService(service)}
                onMouseLeave={() => setHoveredService(null)}
                onClick={() => {
                  setSelectedService(service);
                  setMode('manual');
                }}
                className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer z-30 transition-all duration-300 flex flex-col items-center group"
              >
                {/* Node Icon Box */}
                <div
                  className={`relative flex items-center justify-center rounded-xl transition-all duration-300 ${
                    isHighlighted
                      ? 'w-8 h-8 sm:w-10 sm:h-10 bg-amber-500 text-slate-950 shadow-[0_0_20px_rgba(245,158,11,0.6)] scale-110 border border-amber-300'
                      : `w-6 h-6 sm:w-8 sm:h-8 hover:scale-105 ${nodeInactiveStyle}`
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform group-hover:scale-110" />

                  {/* Active Pulse Ring */}
                  {isHighlighted && (
                    <span className="absolute -inset-1 rounded-xl border border-amber-400 animate-ping opacity-75 pointer-events-none" />
                  )}
                </div>

                {/* Node Label Text */}
                <span
                  className={`mt-1 text-[8px] sm:text-[10px] font-bold tracking-tight whitespace-nowrap px-1.5 py-0.2 rounded-full transition-all ${
                    isHighlighted
                      ? isDark
                        ? 'text-amber-300 bg-amber-500/10 border border-amber-500/30 backdrop-blur-md'
                        : 'text-amber-700 bg-amber-50 border border-amber-300 backdrop-blur-md'
                      : textInactiveStyle
                  }`}
                >
                  {service.title}
                </span>
              </div>
            );
          })}

          {/* Clock Hands Container */}
          <div className="absolute inset-0 m-auto w-full h-full pointer-events-none z-20 flex items-center justify-center">
            
            {/* Hour Hand */}
            <div
              className={`absolute w-1.5 rounded-full origin-bottom transition-transform ease-linear shadow-lg ${hourHandBg}`}
              style={{
                height: '22%',
                bottom: '50%',
                transform: `rotate(${hourHandAngle}deg)`,
              }}
            />

            {/* Minute Hand */}
            <div
              className={`absolute w-1 rounded-full origin-bottom transition-transform ease-linear shadow-xl ${minuteHandBg}`}
              style={{
                height: '32%',
                bottom: '50%',
                transform: `rotate(${minuteHandAngle}deg)`,
              }}
            />

            {/* Sweep Primary Needle Hand (Orange Lightning Spear) */}
            <div
              className="absolute origin-bottom transition-transform ease-linear flex flex-col items-center justify-end"
              style={{
                width: '8px',
                height: '40%',
                bottom: '50%',
                transform: `rotate(${secondHandAngle}deg)`,
              }}
            >
              {/* Pointed Needle Glow Tip */}
              <div className="w-0 h-0 border-l-[4px] border-r-[4px] border-b-[16px] border-l-transparent border-r-transparent border-b-amber-500 filter drop-shadow-[0_0_8px_#f59e0b]" />
              {/* Shaft Body */}
              <div className="w-[2px] flex-1 bg-gradient-to-t from-amber-600 via-amber-500 to-amber-400 shadow-[0_0_12px_#f59e0b]" />
            </div>

            {/* Central Glowing Pivot Cap */}
            <div className="relative z-40 w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-gradient-to-tr from-amber-600 via-amber-400 to-amber-300 p-[1.5px] shadow-[0_0_20px_rgba(245,158,11,0.8)]">
              <div className={`w-full h-full rounded-full flex items-center justify-center ${isDark ? 'bg-slate-950' : 'bg-white'}`}>
                <div className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
              </div>
            </div>

          </div>

          {/* Sub-center Decorative Ring */}
          <div className="absolute w-20 h-20 sm:w-24 sm:h-24 rounded-full border border-amber-500/20 pointer-events-none flex items-center justify-center">
            <span className={`text-[8px] font-mono uppercase tracking-widest font-semibold ${subTextRingColor}`}>
              360° SYNCHRON
            </span>
          </div>

        </div>

      </main>

    </div>
  );
}