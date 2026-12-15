import React, { useRef, useState, useEffect, useMemo, useCallback } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Sparkles, Float, MeshDistortMaterial, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import {
  Sparkles as SparklesIcon,
  Play,
  ArrowRight,
  Layers,
  Activity,
  Globe,
  Zap,
  ShieldCheck,
  Cpu,
  Menu,
  X,
  Compass,
  Maximize2,
  MousePointer,
  RotateCcw,
  Sliders,
  Terminal,
  Radio
} from 'lucide-react';

const COLOR_THEMES = {
  cyber: {
    id: 'cyber',
    name: 'Cyber Neon',
    primary: '#8b5cf6',   // Violet
    secondary: '#06b6d4', // Cyan
    accent: '#f43f5e',    // Rose
    ambient: '#3b0764',   // Dark Purple
    grid: '#06b6d4',
    particleBg: '#8b5cf6',
  },
  aurora: {
    id: 'aurora',
    name: 'Aurora Borealis',
    primary: '#10b981',   // Emerald
    secondary: '#06b6d4', // Cyan
    accent: '#a855f7',    // Purple
    ambient: '#022c22',   // Dark Teal
    grid: '#10b981',
    particleBg: '#34d399',
  },
  sunset: {
    id: 'sunset',
    name: 'Sunset Gold',
    primary: '#f97316',   // Orange
    secondary: '#ec4899', // Pink
    accent: '#eab308',    // Yellow
    ambient: '#451a03',   // Dark Amber
    grid: '#f97316',
    particleBg: '#fbbf24',
  },
  emerald: {
    id: 'emerald',
    name: 'Matrix Emerald',
    primary: '#22c55e',   // Green
    secondary: '#14b8a6', // Teal
    accent: '#84cc16',    // Lime
    ambient: '#052e16',   // Dark Emerald
    grid: '#22c55e',
    particleBg: '#4ade80',
  }
};

function GlobalMouseRig({ mousePos, clickShockwave }) {
  const { camera } = useThree();
  const lightRef = useRef();

  useFrame((state, delta) => {
    // Smooth camera pan based on global mouse position
    const targetX = (mousePos.x * 2.5);
    const targetY = (mousePos.y * 2.5);
    
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetX, 0.04);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY + 1.2, 0.04);
    camera.lookAt(0, 0, 0);

    // Dynamic light tracking mouse in 3D world space
    if (lightRef.current) {
      lightRef.current.position.x = THREE.MathUtils.lerp(lightRef.current.position.x, mousePos.x * 12, 0.08);
      lightRef.current.position.y = THREE.MathUtils.lerp(lightRef.current.position.y, mousePos.y * 12, 0.08);
    }
  });

  return (
    <>
      <pointLight
        ref={lightRef}
        position={[0, 0, 8]}
        intensity={12}
        distance={25}
        color="#06b6d4"
      />
      <ambientLight intensity={0.4} />
      <directionalLight position={[10, 15, 10]} intensity={1.5} color="#ffffff" />
    </>
  );
}

function CosmicWarpMesh({ theme, mousePos, clickShockwave }) {
  const meshRef = useRef();
  const shockwaveIntensity = useRef(0);

  // Trigger shockwave pulse on mouse click
  useEffect(() => {
    if (clickShockwave > 0) {
      shockwaveIntensity.current = 2.5;
    }
  }, [clickShockwave]);

  useFrame((state, delta) => {
    if (shockwaveIntensity.current > 0) {
      shockwaveIntensity.current = THREE.MathUtils.lerp(shockwaveIntensity.current, 0, 0.05);
    }

    if (meshRef.current) {
      const time = state.clock.getElapsedTime();
      const posAttr = meshRef.current.geometry.attributes.position;
      
      for (let i = 0; i < posAttr.count; i++) {
        const u = posAttr.getX(i);
        const v = posAttr.getY(i);

        // Calculate dynamic wave displacement + mouse repulsion + shockwave ripple
        const distToMouse = Math.sqrt(Math.pow(u - mousePos.x * 15, 2) + Math.pow(v - mousePos.y * 10, 2));
        const mouseRipple = Math.sin(distToMouse * 0.8 - time * 4) * Math.max(0, 1.8 - distToMouse * 0.15);
        const shockwave = Math.sin(distToMouse * 1.5 - time * 8) * shockwaveIntensity.current;

        const z = Math.sin(u * 0.4 + time * 1.2) * Math.cos(v * 0.4 + time * 1.2) * 1.2 + mouseRipple + shockwave;
        posAttr.setZ(i, z);
      }
      posAttr.needsUpdate = true;
      meshRef.current.geometry.computeVertexNormals();
    }
  });

  return (
    <group position={[0, -2, -3]} rotation={[-Math.PI / 2.8, 0, 0]}>
      <mesh ref={meshRef}>
        <planeGeometry args={[36, 28, 64, 64]} />
        <meshStandardMaterial
          color={theme.primary}
          wireframe={true}
          emissive={theme.secondary}
          emissiveIntensity={0.6}
          roughness={0.2}
          metalness={0.8}
        />
      </mesh>
    </group>
  );
}

function ParticleSwarmGalaxy({ theme, mousePos, clickShockwave }) {
  const count = 7500;
  const pointsRef = useRef();

  // Create initial random particle distribution across full viewport space
  const [positions, initialPositions] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const initPos = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      const x = (Math.random() - 0.5) * 35;
      const y = (Math.random() - 0.5) * 22;
      const z = (Math.random() - 0.5) * 18;

      pos[i * 3] = x;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = z;

      initPos[i * 3] = x;
      initPos[i * 3 + 1] = y;
      initPos[i * 3 + 2] = z;
    }
    return [pos, initPos];
  }, []);

  const shockwaveTime = useRef(0);

  useEffect(() => {
    if (clickShockwave > 0) {
      shockwaveTime.current = 1.0;
    }
  }, [clickShockwave]);

  useFrame((state, delta) => {
    if (pointsRef.current) {
      const time = state.clock.getElapsedTime();
      const geom = pointsRef.current.geometry;
      const posAttr = geom.attributes.position;
      
      const mouse3dX = mousePos.x * 16;
      const mouse3dY = mousePos.y * 10;

      if (shockwaveTime.current > 0) {
        shockwaveTime.current = THREE.MathUtils.lerp(shockwaveTime.current, 0, 0.04);
      }

      for (let i = 0; i < count; i++) {
        const ix = initialPositions[i * 3];
        const iy = initialPositions[i * 3 + 1];
        const iz = initialPositions[i * 3 + 2];

        // Gravitational attraction towards cursor + orbital swirl
        const dx = mouse3dX - ix;
        const dy = mouse3dY - iy;
        const dist = Math.sqrt(dx * dx + dy * dy) + 0.1;

        const force = Math.max(0, (8 - dist) / 8);
        const pushX = (dx / dist) * force * 2.2;
        const pushY = (dy / dist) * force * 2.2;

        // Shockwave expansion
        const shock = shockwaveTime.current * Math.sin(dist * 1.2 - time * 10) * 3.0;

        posAttr.setX(i, ix + pushX + Math.sin(time * 0.8 + i) * 0.3 + (dx / dist) * shock);
        posAttr.setY(i, iy + pushY + Math.cos(time * 0.8 + i) * 0.3 + (dy / dist) * shock);
        posAttr.setZ(i, iz + Math.sin(time * 1.5 + ix) * 0.5);
      }

      posAttr.needsUpdate = true;
      pointsRef.current.rotation.y = time * 0.03;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.12}
        color={theme.secondary}
        transparent={true}
        opacity={0.85}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function HyperDimensionalMatrix({ theme, mousePos, clickShockwave }) {
  const groupRef = useRef();

  // Array of floating polygon polyhedra across the screen
  const items = useMemo(() => {
    return Array.from({ length: 28 }).map((_, i) => ({
      id: i,
      position: [
        (Math.random() - 0.5) * 30,
        (Math.random() - 0.5) * 18,
        (Math.random() - 0.5) * 12 - 2,
      ],
      scale: Math.random() * 0.8 + 0.4,
      rotationSpeed: [Math.random() * 0.02, Math.random() * 0.02, Math.random() * 0.02],
    }));
  }, []);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, mousePos.x * 0.4, 0.05);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, -mousePos.y * 0.4, 0.05);
    }
  });

  return (
    <group ref={groupRef}>
      {items.map((item) => (
        <Float key={item.id} speed={2} rotationIntensity={2} floatIntensity={2}>
          <mesh position={item.position} scale={item.scale}>
            <icosahedronGeometry args={[1.2, 0]} />
            <meshStandardMaterial
              color={item.id % 2 === 0 ? theme.primary : theme.secondary}
              wireframe={true}
              emissive={theme.accent}
              emissiveIntensity={0.5}
            />
          </mesh>
        </Float>
      ))}
    </group>
  );
}

export default function HeroSection() {
  const [activeMode, setActiveMode] = useState('warp'); // 'warp' | 'particles' | 'matrix'
  const [activeThemeKey, setActiveThemeKey] = useState('cyber');
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [mouseRaw, setMouseRaw] = useState({ x: 0, y: 0 });
  const [clickShockwave, setClickShockwave] = useState(0);
  const [fps, setFps] = useState(60);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const activeTheme = COLOR_THEMES[activeThemeKey];

  // Track global viewport mouse movement
  const handleMouseMove = useCallback((e) => {
    const { innerWidth, innerHeight } = window;
    setMouseRaw({ x: e.clientX, y: e.clientY });
    setMousePos({
      x: (e.clientX / innerWidth) * 2 - 1,
      y: -(e.clientY / innerHeight) * 2 + 1,
    });
  }, []);

  // Track viewport touch movement for mobile devices
  const handleTouchMove = useCallback((e) => {
    if (e.touches.length > 0) {
      const touch = e.touches[0];
      const { innerWidth, innerHeight } = window;
      setMouseRaw({ x: touch.clientX, y: touch.clientY });
      setMousePos({
        x: (touch.clientX / innerWidth) * 2 - 1,
        y: -(touch.clientY / innerHeight) * 2 + 1,
      });
    }
  }, []);

  // Handle dynamic click shockwave trigger
  const handleCanvasClick = () => {
    setClickShockwave((prev) => prev + 1);
  };

  // FPS Counter simulation logic
  useEffect(() => {
    let frameCount = 0;
    let lastTime = performance.now();
    const interval = setInterval(() => {
      const now = performance.now();
      const delta = (now - lastTime) / 1000;
      setFps(Math.round(Math.min(60, Math.max(54, frameCount / delta))));
      frameCount = 0;
      lastTime = now;
    }, 1000);

    const anim = () => {
      frameCount++;
      requestAnimationFrame(anim);
    };
    const req = requestAnimationFrame(anim);

    return () => {
      clearInterval(interval);
      cancelAnimationFrame(req);
    };
  }, []);

  return (
    <div
      onMouseMove={handleMouseMove}
      onTouchMove={handleTouchMove}
      onClick={handleCanvasClick}
      className="dgp-responsive-hero relative w-screen h-screen overflow-hidden bg-[#030712] text-slate-100 font-sans select-none cursor-crosshair"
    >
      {/* Dynamic Background Ambient Gradient Glows */}
      <div
        className="pointer-events-none fixed inset-0 transition-all duration-1000 z-0 opacity-40"
        style={{
          background: `radial-gradient(circle at ${mouseRaw.x}px ${mouseRaw.y}px, ${activeTheme.primary}40 0%, transparent 45%), radial-gradient(circle at 50% 50%, ${activeTheme.ambient} 0%, transparent 100%)`,
        }}
      />

      {/* FULL-SCREEN 3D CANVAS EMERSION (100vw x 100vh) */}
      <div className="absolute inset-0 z-0 w-full h-full">
        <Canvas
          camera={{ position: [0, 1.2, 8], fov: 55 }}
          gl={{ antialias: true, alpha: true }}
          dpr={[1, 2]}
        >
          <GlobalMouseRig mousePos={mousePos} clickShockwave={clickShockwave} />

          {/* Ambient Background Starfield Particles */}
          <Sparkles
            count={220}
            scale={25}
            size={2.5}
            speed={0.4}
            color={activeTheme.particleBg}
          />

          {/* Render Active Interactive 3D World Mode */}
          {activeMode === 'warp' && (
            <CosmicWarpMesh
              theme={activeTheme}
              mousePos={mousePos}
              clickShockwave={clickShockwave}
            />
          )}

          {activeMode === 'particles' && (
            <ParticleSwarmGalaxy
              theme={activeTheme}
              mousePos={mousePos}
              clickShockwave={clickShockwave}
            />
          )}

          {activeMode === 'matrix' && (
            <HyperDimensionalMatrix
              theme={activeTheme}
              mousePos={mousePos}
              clickShockwave={clickShockwave}
            />
          )}
        </Canvas>
      </div>

      {/* CUSTOM GLOWING MOUSE FOLLOWER SPOTLIGHT */}
      <div
        className="pointer-events-none fixed z-30 w-8 h-8 -ml-4 -mt-4 rounded-full border border-cyan-400/60 bg-cyan-500/10 backdrop-blur-[1px] transition-transform duration-75 ease-out shadow-[0_0_20px_rgba(6,182,212,0.5)]"
        style={{
          transform: `translate3d(${mouseRaw.x}px, ${mouseRaw.y}px, 0)`,
        }}
      />

      {/* FOREGROUND HUD OVERLAY & TAILWIND UI NAVIGATION */}
      <div className="relative z-10 w-full h-full flex flex-col justify-between p-4 sm:p-6 lg:p-8 pointer-events-none">
        
        {/* Navigation Bar */}
        <header className="w-full max-w-7xl mx-auto pointer-events-auto">
          <nav className="flex items-center justify-between p-3 sm:p-4 rounded-2xl bg-slate-900/60 backdrop-blur-xl border border-slate-800/80 shadow-2xl">
            {/* Brand Logo */}
            <div className="flex items-center space-x-3 cursor-pointer group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-violet-600 via-cyan-500 to-emerald-400 p-[2px] transition-transform duration-300 group-hover:scale-105">
                <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                  <Radio className="w-5 h-5 text-cyan-400 animate-pulse" />
                </div>
              </div>
              <span className="text-xl font-black tracking-wider bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-200 to-cyan-400">
                QUANTUM<span className="text-cyan-400">3D</span>
              </span>
            </div>

            {/* Desktop Navigation Links */}
            <div className="hidden md:flex items-center space-x-8 text-sm font-medium text-slate-300">
              <a href="#engine" className="hover:text-cyan-400 transition-colors duration-200">Engine</a>
              <a href="#architecture" className="hover:text-cyan-400 transition-colors duration-200">Architecture</a>
              <a href="#showcase" className="hover:text-cyan-400 transition-colors duration-200">Showcase</a>
              <a href="#docs" className="hover:text-cyan-400 transition-colors duration-200">Docs</a>
            </div>

            {/* Header Right Action CTA */}
            <div className="hidden md:flex items-center space-x-4">
              <button className="relative group overflow-hidden px-5 py-2.5 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-violet-600 to-cyan-500 p-[1px] shadow-lg shadow-violet-500/20 hover:shadow-cyan-500/40 transition-all duration-300 active:scale-95">
                <span className="relative z-10 flex items-center space-x-2 px-4 py-1.5 rounded-[10px] bg-slate-950/80 backdrop-blur-sm group-hover:bg-transparent transition-all duration-300">
                  <span>Launch Spatial</span>
                  <ArrowRight className="w-4 h-4 text-cyan-400 group-hover:translate-x-1 transition-transform" />
                </span>
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg bg-slate-800/80 text-slate-300 hover:text-white"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </nav>

          {/* Mobile Navigation Dropdown */}
          {mobileMenuOpen && (
            <div className="md:hidden mt-3 p-4 rounded-2xl bg-slate-900/95 border border-slate-800 backdrop-blur-2xl flex flex-col space-y-3 text-sm font-medium">
              <a href="#engine" className="text-slate-300 hover:text-cyan-400 py-1">Engine</a>
              <a href="#architecture" className="text-slate-300 hover:text-cyan-400 py-1">Architecture</a>
              <a href="#showcase" className="text-slate-300 hover:text-cyan-400 py-1">Showcase</a>
              <button className="w-full py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 text-white font-semibold shadow-lg">
                Launch Spatial
              </button>
            </div>
          )}
        </header>

        {/* HERO CONTENT CENTER SECTION */}
        <div className="w-full max-w-7xl mx-auto my-auto py-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Main Hero Headline & Copywriting */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left pointer-events-auto">
            
            {/* Pill Badge */}
            <div className="inline-flex items-center space-x-2.5 px-4 py-2 rounded-full bg-slate-900/80 border border-violet-500/40 text-xs font-bold text-violet-300 shadow-lg shadow-violet-950/50 backdrop-blur-xl">
              <SparklesIcon className="w-4 h-4 text-cyan-400 animate-spin" style={{ animationDuration: '6s' }} />
              <span className="tracking-wider">NEXT-GEN FULL VIEWPORT SPATIAL CANVAS</span>
            </div>

            {/* Main Title Header */}
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[1.08]">
              ARCHITECTING <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-violet-400 via-cyan-300 to-emerald-400 animate-pulse">
                DIGITAL FRONTIERS
              </span>
            </h1>

            {/* Subtitle Paragraph */}
            <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed backdrop-blur-sm bg-slate-950/20 p-2 rounded-xl border border-slate-800/30">
              Immerse your users in an infinite, GPU-accelerated 3D reactive universe. Every pixel reacts in real-time to mouse trajectory, force vectors, and quantum shockwaves.
            </p>

            {/* CTA Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-3">
              <button className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-violet-600 via-cyan-600 to-emerald-500 font-bold text-white text-base shadow-2xl shadow-cyan-500/30 hover:shadow-cyan-400/50 hover:scale-[1.02] active:scale-95 transition-all duration-300 flex items-center justify-center space-x-3">
                <span>Explore Interactive World</span>
                <ArrowRight className="w-5 h-5 text-cyan-100" />
              </button>

              <button className="w-full sm:w-auto px-7 py-4 rounded-xl bg-slate-900/80 hover:bg-slate-800/90 border border-slate-700/80 font-semibold text-slate-200 text-base backdrop-blur-xl hover:border-slate-500 transition-all duration-300 flex items-center justify-center space-x-2.5">
                <Play className="w-4 h-4 text-cyan-400 fill-cyan-400" />
                <span>Watch Demo</span>
              </button>
            </div>

            {/* Stats Metrics Bar */}
            <div className="pt-6 border-t border-slate-800/80 grid grid-cols-3 gap-4 text-left max-w-xl mx-auto lg:mx-0">
              <div className="p-3 rounded-xl bg-slate-900/40 border border-slate-800/60 backdrop-blur-md">
                <p className="text-2xl sm:text-3xl font-extrabold text-white">60 <span className="text-xs font-semibold text-cyan-400">FPS</span></p>
                <p className="text-xs text-slate-400 mt-0.5">WebGL Acceleration</p>
              </div>
              <div className="p-3 rounded-xl bg-slate-900/40 border border-slate-800/60 backdrop-blur-md">
                <p className="text-2xl sm:text-3xl font-extrabold text-white">10K+</p>
                <p className="text-xs text-slate-400 mt-0.5">Active Vertices</p>
              </div>
              <div className="p-3 rounded-xl bg-slate-900/40 border border-slate-800/60 backdrop-blur-md">
                <p className="text-2xl sm:text-3xl font-extrabold text-white">&lt; 2<span className="text-xs font-semibold text-violet-400">ms</span></p>
                <p className="text-xs text-slate-400 mt-0.5">Physics Latency</p>
              </div>
            </div>

          </div>

          {/* Floating Interactive Controls & Real-Time Telemetry HUD */}
          <div className="lg:col-span-5 space-y-4 pointer-events-auto">
            
            {/* 3D Mode Selector Panel */}
            <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800/90 backdrop-blur-2xl shadow-2xl space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center space-x-2 text-xs font-bold text-slate-300">
                  <Sliders className="w-4 h-4 text-cyan-400" />
                  <span>3D SIMULATION MODES</span>
                </div>
                <span className="text-[10px] font-mono text-cyan-400 bg-cyan-950/80 border border-cyan-800/60 px-2 py-0.5 rounded-full">
                  CLICK CANVAS TO SHOCKWAVE
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <button
                  onClick={() => setActiveMode('warp')}
                  className={`p-3 rounded-xl text-xs font-bold flex flex-col items-center space-y-1.5 transition-all duration-200 border ${
                    activeMode === 'warp'
                      ? 'bg-violet-600/30 border-violet-500 text-white shadow-lg shadow-violet-600/30'
                      : 'bg-slate-800/50 border-slate-700/60 text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                  }`}
                >
                  <Activity className="w-4 h-4 text-cyan-400" />
                  <span>Cosmic Warp</span>
                </button>

                <button
                  onClick={() => setActiveMode('particles')}
                  className={`p-3 rounded-xl text-xs font-bold flex flex-col items-center space-y-1.5 transition-all duration-200 border ${
                    activeMode === 'particles'
                      ? 'bg-cyan-600/30 border-cyan-500 text-white shadow-lg shadow-cyan-600/30'
                      : 'bg-slate-800/50 border-slate-700/60 text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                  }`}
                >
                  <Globe className="w-4 h-4 text-emerald-400" />
                  <span>Particle Swarm</span>
                </button>

                <button
                  onClick={() => setActiveMode('matrix')}
                  className={`p-3 rounded-xl text-xs font-bold flex flex-col items-center space-y-1.5 transition-all duration-200 border ${
                    activeMode === 'matrix'
                      ? 'bg-emerald-600/30 border-emerald-500 text-white shadow-lg shadow-emerald-600/30'
                      : 'bg-slate-800/50 border-slate-700/60 text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                  }`}
                >
                  <Layers className="w-4 h-4 text-violet-400" />
                  <span>Poly Matrix</span>
                </button>
              </div>

              {/* Theme Selector Palette Buttons */}
              <div className="pt-2 border-t border-slate-800 flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-400">Color Spectrum:</span>
                <div className="flex items-center space-x-2">
                  {Object.keys(COLOR_THEMES).map((key) => (
                    <button
                      key={key}
                      onClick={() => setActiveThemeKey(key)}
                      className={`w-7 h-7 rounded-full transition-all duration-200 flex items-center justify-center border-2 ${
                        activeThemeKey === key
                          ? 'scale-110 border-white shadow-lg shadow-white/20'
                          : 'opacity-60 border-transparent hover:opacity-100'
                      }`}
                      style={{ backgroundColor: COLOR_THEMES[key].primary }}
                      title={COLOR_THEMES[key].name}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Real-time Telemetry HUD Panel */}
            <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800/90 backdrop-blur-2xl shadow-xl space-y-2 text-xs font-mono text-slate-400">
              <div className="flex items-center justify-between border-b border-slate-800/80 pb-2 text-slate-300 font-sans font-semibold">
                <div className="flex items-center space-x-2">
                  <Terminal className="w-3.5 h-3.5 text-emerald-400" />
                  <span>REALTIME SPATIAL HUD</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  <span className="text-[10px] text-emerald-400">ONLINE</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-1 text-[11px]">
                <div className="flex justify-between">
                  <span>Mouse Normalized:</span>
                  <span className="text-cyan-400 font-bold">{mousePos.x.toFixed(2)}, {mousePos.y.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Frame Rate:</span>
                  <span className="text-emerald-400 font-bold">{fps} FPS</span>
                </div>
                <div className="flex justify-between">
                  <span>Render Engine:</span>
                  <span className="text-slate-200">R3F / WebGL2</span>
                </div>
                <div className="flex justify-between">
                  <span>Click Impulses:</span>
                  <span className="text-violet-400 font-bold">{clickShockwave}</span>
                </div>
              </div>
            </div>

          </div>

        </div>

        {/* Footer Bar */}
        <footer className="w-full max-w-7xl mx-auto pt-4 border-t border-slate-800/40 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 font-medium pointer-events-auto">
          <p>© 2026 QUANTUM3D Spatial Platform. Engineered with React Three Fiber & Tailwind CSS.</p>
          <div className="flex space-x-6 mt-2 sm:mt-0">
            <a href="#privacy" className="hover:text-cyan-400 transition-colors">Privacy Policy</a>
            <a href="#terms" className="hover:text-cyan-400 transition-colors">Terms of Service</a>
            <a href="#status" className="hover:text-cyan-400 transition-colors">System Status</a>
          </div>
        </footer>

      </div>
    </div>
  );
}
