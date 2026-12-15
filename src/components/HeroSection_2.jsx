import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, PerspectiveCamera, MeshDistortMaterial, Sparkles, Html } from '@react-three/drei';
import * as THREE from 'three';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowUpRight, 
  Sparkles as SparklesIcon, 
  TrendingUp, 
  Bot, 
  Cpu, 
  Zap, 
  Play, 
  ChevronRight, 
  ShieldCheck, 
  Activity, 
  BarChart3, 
  Layers, 
  Users, 
  Menu, 
  X 
} from 'lucide-react';

const AtmosphericEnvironment = ({ mousePos }) => {
  const pointsRef = useRef();
  const gridRef = useRef();
  const count = 220;

  const [positions, speeds] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const spd = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 18;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 12;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 12;

      spd[i * 3] = (Math.random() - 0.5) * 0.003;
      spd[i * 3 + 1] = (Math.random() - 0.5) * 0.004;
      spd[i * 3 + 2] = (Math.random() - 0.5) * 0.003;
    }
    return [pos, spd];
  }, []);

  useFrame((state) => {
    if (!pointsRef.current) return;
    const positionAttribute = pointsRef.current.geometry.attributes.position;
    for (let i = 0; i < count; i++) {
      let x = positionAttribute.getX(i) + speeds[i * 3];
      let y = positionAttribute.getY(i) + speeds[i * 3 + 1];
      let z = positionAttribute.getZ(i) + speeds[i * 3 + 2];

      if (Math.abs(x) > 9) speeds[i * 3] *= -1;
      if (Math.abs(y) > 6) speeds[i * 3 + 1] *= -1;
      if (Math.abs(z) > 6) speeds[i * 3 + 2] *= -1;

      positionAttribute.setXYZ(i, x, y, z);
    }
    positionAttribute.needsUpdate = true;

    // Subtle parallax tilt on grid
    if (gridRef.current) {
      gridRef.current.rotation.x = -Math.PI / 2.5 + mousePos.current.y * 0.05;
      gridRef.current.rotation.z = mousePos.current.x * 0.05;
    }
  });

  return (
    <group>
      {/* Floating Particles */}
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
          size={0.04}
          color="#38bdf8"
          transparent
          opacity={0.6}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* Cybernetic Tech Floor Grid */}
      <gridHelper
        ref={gridRef}
        args={[30, 30, "#38bdf8", "#1e1b4b"]}
        position={[0, -2.6, -2]}
      />
    </group>
  );
};

const RobotModel = ({ mousePos }) => {
  const robotGroup = useRef();
  const eyeLeftRef = useRef();
  const eyeRightRef = useRef();
  const headRef = useRef();

  useFrame(() => {
    // Smooth eye and head tracking cursor
    const targetX = mousePos.current.x * 0.4;
    const targetY = mousePos.current.y * 0.3;

    if (headRef.current) {
      headRef.current.rotation.y = THREE.MathUtils.lerp(headRef.current.rotation.y, targetX, 0.08);
      headRef.current.rotation.x = THREE.MathUtils.lerp(headRef.current.rotation.x, -targetY, 0.08);
    }

    if (eyeLeftRef.current && eyeRightRef.current) {
      const eyeOffsetX = mousePos.current.x * 0.06;
      const eyeOffsetY = mousePos.current.y * 0.06;
      eyeLeftRef.current.position.x = -0.22 + eyeOffsetX;
      eyeLeftRef.current.position.y = 0.12 + eyeOffsetY;
      eyeRightRef.current.position.x = 0.22 + eyeOffsetX;
      eyeRightRef.current.position.y = 0.12 + eyeOffsetY;
    }
  });

  return (
    <group ref={robotGroup} position={[-0.2, -0.4, 0]}>
      {/* Robot Torso - White Glossy Ceramic & Graphite */}
      <mesh position={[0, -0.9, 0]}>
        <cylinderGeometry args={[0.55, 0.65, 1.1, 32]} />
        <meshPhysicalMaterial
          color="#f8fafc"
          roughness={0.1}
          metalness={0.1}
          clearcoat={1.0}
          clearcoatRoughness={0.1}
        />
      </mesh>

      {/* Dark Graphite Chest Accent & Core Glow */}
      <mesh position={[0, -0.85, 0.32]}>
        <boxGeometry args={[0.45, 0.5, 0.1]} />
        <meshStandardMaterial color="#0f172a" metalness={0.8} roughness={0.2} />
      </mesh>
      <mesh position={[0, -0.75, 0.38]}>
        <cylinderGeometry args={[0.1, 0.1, 0.04, 24]} rotation={[Math.PI / 2, 0, 0]} />
        <meshBasicMaterial color="#38bdf8" />
      </mesh>

      {/* Robot Head Assembly */}
      <group ref={headRef} position={[0, 0.1, 0]}>
        {/* Outer White Helmet Shell */}
        <mesh>
          <sphereGeometry args={[0.62, 32, 32]} />
          <meshPhysicalMaterial
            color="#ffffff"
            roughness={0.08}
            metalness={0.15}
            clearcoat={1}
          />
        </mesh>

        {/* Dark Visor Face Screen */}
        <mesh position={[0, 0.05, 0.3]} rotation={[0.05, 0, 0]}>
          <sphereGeometry args={[0.48, 32, 32, 0, Math.PI * 2, 0, Math.PI * 0.5]} />
          <meshStandardMaterial color="#020617" roughness={0.05} metalness={0.9} />
        </mesh>

        {/* Expressive Glowing Blue LED Eyes */}
        <group position={[0, 0, 0.68]}>
          <mesh ref={eyeLeftRef} position={[-0.22, 0.12, 0]}>
            <sphereGeometry args={[0.08, 16, 16]} />
            <meshBasicMaterial color="#38bdf8" />
          </mesh>
          <mesh ref={eyeRightRef} position={[0.22, 0.12, 0]}>
            <sphereGeometry args={[0.08, 16, 16]} />
            <meshBasicMaterial color="#38bdf8" />
          </mesh>
        </group>

        {/* Earpiece LED Accents */}
        <mesh position={[-0.62, 0.05, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.12, 0.12, 0.05, 16]} />
          <meshStandardMaterial color="#38bdf8" emissive="#0284c7" emissiveIntensity={0.8} />
        </mesh>
        <mesh position={[0.62, 0.05, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.12, 0.12, 0.05, 16]} />
          <meshStandardMaterial color="#38bdf8" emissive="#0284c7" emissiveIntensity={0.8} />
        </mesh>
      </group>
    </group>
  );
};

const StrategistModel = ({ mousePos }) => {
  const headGroup = useRef();

  useFrame(() => {
    const targetX = mousePos.current.x * 0.25;
    const targetY = mousePos.current.y * 0.2;
    if (headGroup.current) {
      headGroup.current.rotation.y = THREE.MathUtils.lerp(headGroup.current.rotation.y, targetX, 0.06);
      headGroup.current.rotation.x = THREE.MathUtils.lerp(headGroup.current.rotation.x, -targetY, 0.06);
    }
  });

  return (
    <group position={[1.3, -0.4, 0.2]}>
      {/* Torso - Dark Violet/Navy Blazer */}
      <mesh position={[0, -0.85, 0]}>
        <cylinderGeometry args={[0.5, 0.6, 1.1, 32]} />
        <meshStandardMaterial color="#1e1b4b" roughness={0.6} />
      </mesh>

      {/* Modern High-Collar Accent */}
      <mesh position={[0, -0.28, 0.02]}>
        <torusGeometry args={[0.22, 0.04, 16, 32]} rotation={[Math.PI / 2, 0, 0]} />
        <meshStandardMaterial color="#4c1d95" roughness={0.4} />
      </mesh>

      {/* Head & Hair Assembly */}
      <group ref={headGroup} position={[0, 0.15, 0]}>
        {/* Head Skin */}
        <mesh>
          <sphereGeometry args={[0.42, 32, 32]} />
          <meshStandardMaterial color="#c48d68" roughness={0.5} />
        </mesh>

        {/* Hair - Braided Modern Styling */}
        <mesh position={[0, 0.12, -0.05]}>
          <sphereGeometry args={[0.46, 32, 32, 0, Math.PI * 2, 0, Math.PI * 0.6]} />
          <meshStandardMaterial color="#1c1917" roughness={0.8} />
        </mesh>

        {/* Eyes with Expressive Pupil Pupil Tracking */}
        <group position={[0, 0.04, 0.38]}>
          <mesh position={[-0.14, 0, 0]}>
            <sphereGeometry args={[0.045, 16, 16]} />
            <meshStandardMaterial color="#ffffff" />
          </mesh>
          <mesh position={[-0.14, 0, 0.035]}>
            <sphereGeometry args={[0.02, 16, 16]} />
            <meshStandardMaterial color="#292524" />
          </mesh>

          <mesh position={[0.14, 0, 0]}>
            <sphereGeometry args={[0.045, 16, 16]} />
            <meshStandardMaterial color="#ffffff" />
          </mesh>
          <mesh position={[0.14, 0, 0.035]}>
            <sphereGeometry args={[0.02, 16, 16]} />
            <meshStandardMaterial color="#292524" />
          </mesh>
        </group>
      </group>
    </group>
  );
};

const WorkstationStation = ({ mousePos }) => {
  return (
    <group position={[0.4, -1.3, 0.8]}>
      {/* Sleek Dark Tech Desk Tabletop */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[3.6, 0.1, 1.8]} />
        <meshStandardMaterial color="#0f172a" roughness={0.2} metalness={0.7} />
      </mesh>

      {/* Desk LED Edging */}
      <mesh position={[0, 0.05, 0.91]}>
        <boxGeometry args={[3.6, 0.02, 0.02]} />
        <meshBasicMaterial color="#38bdf8" />
      </mesh>

      {/* Sleek Metallic Laptop */}
      <group position={[0.1, 0.1, 0.1]} rotation={[0, -0.15, 0]}>
        {/* Base */}
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[0.9, 0.03, 0.65]} />
          <meshStandardMaterial color="#94a3b8" roughness={0.2} metalness={0.9} />
        </mesh>
        {/* Open Screen */}
        <mesh position={[0, 0.32, -0.32]} rotation={[0.2, 0, 0]}>
          <boxGeometry args={[0.9, 0.6, 0.02]} />
          <meshStandardMaterial color="#020617" roughness={0.1} metalness={0.8} />
        </mesh>
        {/* Glowing Screen Surface */}
        <mesh position={[0, 0.32, -0.3]} rotation={[0.2, 0, 0]}>
          <planeGeometry args={[0.84, 0.54]} />
          <meshBasicMaterial color="#1e293b" />
        </mesh>
      </group>

      {/* Floating Holographic 3D Data Cards Surrounding Characters */}
      <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5} position={[-1.2, 1.8, -0.2]}>
        <Html transform distanceFactor={3}>
          <div className="p-3.5 rounded-2xl bg-slate-900/80 backdrop-blur-xl border border-cyan-500/30 text-white shadow-2xl w-48 font-sans">
            <div className="flex items-center gap-2 mb-2 text-cyan-400">
              <TrendingUp className="w-4 h-4" />
              <span className="text-[10px] font-bold uppercase tracking-wider">Growth Acceleration</span>
            </div>
            <p className="text-xl font-extrabold text-white">+340%</p>
            <p className="text-[10px] text-slate-400 mt-0.5">Automated Campaign Yield</p>
          </div>
        </Html>
      </Float>

      <Float speed={2.5} rotationIntensity={0.25} floatIntensity={0.6} position={[1.6, 2.2, -0.5]}>
        <Html transform distanceFactor={3}>
          <div className="p-3.5 rounded-2xl bg-slate-900/80 backdrop-blur-xl border border-indigo-500/30 text-white shadow-2xl w-48 font-sans">
            <div className="flex items-center gap-2 mb-2 text-indigo-400">
              <Cpu className="w-4 h-4" />
              <span className="text-[10px] font-bold uppercase tracking-wider">AI Copilot</span>
            </div>
            <p className="text-sm font-semibold text-slate-200">99.4% Precision</p>
            <div className="w-full bg-slate-800 h-1.5 rounded-full mt-2 overflow-hidden">
              <div className="bg-gradient-to-r from-cyan-400 to-indigo-500 h-full w-[94%]" />
            </div>
          </div>
        </Html>
      </Float>
    </group>
  );
};

const Scene3D = ({ mousePos }) => {
  return (
    <div className="w-full h-full relative">
      <Canvas>
        <PerspectiveCamera makeDefault position={[0, 0.2, 5.2]} fov={45} />
        
        {/* Lighting Setup */}
        <ambientLight intensity={0.4} />
        <directionalLight position={[5, 6, 5]} intensity={1.2} color="#38bdf8" />
        <directionalLight position={[-5, -2, -2]} intensity={0.8} color="#818cf8" />
        <pointLight position={[1, 1, 2]} intensity={1.5} color="#c084fc" />
        <pointLight position={[-1, 0, 1]} intensity={1.2} color="#38bdf8" />

        {/* Atmospheric Particles & Floor Grid */}
        <AtmosphericEnvironment mousePos={mousePos} />

        {/* 3D Character & Desk Group */}
        <group position={[0.4, 0, 0]}>
          <RobotModel mousePos={mousePos} />
          <StrategistModel mousePos={mousePos} />
          <WorkstationStation mousePos={mousePos} />
        </group>

        <Sparkles count={60} scale={8} size={2} speed={0.3} color="#38bdf8" opacity={0.4} />
      </Canvas>
    </div>
  );
};

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-8 py-5">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-3.5 rounded-2xl bg-slate-950/70 backdrop-blur-xl border border-white/10 shadow-2xl">
        
        {/* Brand Logo */}
        <a href="#hero" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 via-indigo-500 to-purple-600 p-[1px] flex items-center justify-center shadow-lg shadow-cyan-500/20 group-hover:scale-105 transition-transform">
            <div className="w-full h-full bg-slate-950 rounded-[11px] flex items-center justify-center">
              <Zap className="w-5 h-5 text-cyan-400 fill-cyan-400/20" />
            </div>
          </div>
          <div className="flex flex-col">
            <span className="text-base font-black tracking-tight text-white flex items-center gap-1">
              DIGITAL<span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-400">GROWTH</span>
            </span>
            <span className="text-[9px] uppercase tracking-widest text-slate-400 font-semibold -mt-1">PARTNER</span>
          </div>
        </a>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
          <a href="#services" className="hover:text-cyan-400 transition-colors">AI Services</a>
          <a href="#engine" className="hover:text-cyan-400 transition-colors">Growth Engine</a>
          <a href="#case-studies" className="hover:text-cyan-400 transition-colors">Case Studies</a>
          <a href="#agency" className="hover:text-cyan-400 transition-colors">About Us</a>
        </nav>

        {/* Operational Status & Call-To-Action */}
        <div className="hidden lg:flex items-center gap-4">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/80 border border-emerald-500/30 text-xs font-medium text-emerald-400">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            AI Systems Operational
          </div>
          <button className="relative group overflow-hidden rounded-xl p-[1px] font-semibold text-xs text-white">
            <span className="absolute inset-0 bg-gradient-to-r from-cyan-500 via-indigo-500 to-purple-500 rounded-xl transition-all duration-300 group-hover:opacity-90" />
            <span className="relative flex items-center gap-2 px-4 py-2.5 rounded-[11px] bg-slate-950 transition-colors duration-300 group-hover:bg-slate-950/80">
              Schedule Consultation <ArrowUpRight className="w-4 h-4 text-cyan-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </span>
          </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden p-2 rounded-lg bg-slate-900 border border-white/10 text-slate-300"
        >
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden absolute top-20 left-4 right-4 p-6 rounded-2xl bg-slate-950/95 backdrop-blur-2xl border border-white/10 shadow-2xl flex flex-col gap-4 text-slate-200 font-medium z-50"
          >
            <a href="#services" onClick={() => setMenuOpen(false)}>AI Services</a>
            <a href="#engine" onClick={() => setMenuOpen(false)}>Growth Engine</a>
            <a href="#case-studies" onClick={() => setMenuOpen(false)}>Case Studies</a>
            <a href="#agency" onClick={() => setMenuOpen(false)}>About Us</a>
            <button className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 text-white font-semibold text-sm flex items-center justify-center gap-2">
              Schedule Consultation <ArrowUpRight className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default function HeroSection_2() {
  const mousePos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handlePointerMove = (e) => {
      mousePos.current = {
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: -(e.clientY / window.innerHeight) * 2 + 1,
      };
    };
    window.addEventListener('mousemove', handlePointerMove);
    return () => window.removeEventListener('mousemove', handlePointerMove);
  }, []);

  return (
    <div className="dgp-responsive-hero relative min-h-screen bg-[#030712] text-slate-100 overflow-hidden font-sans selection:bg-cyan-500 selection:text-slate-950">
      
      {/* Background Lighting Aura Glows */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-[600px] h-[600px] bg-indigo-600/10 rounded-full blur-[160px] pointer-events-none" />

      {/* Navigation Header */}
      <Navbar />

      {/* Main Grid Content Area */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-12 min-h-screen flex flex-col justify-between">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center my-auto min-h-[70vh]">
          
          {/* LEFT COLUMN: Agency Copywriting & Interactive CTAs (45% space) */}
          <motion.div 
            className="lg:col-span-5 space-y-8 z-20 text-left"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Version Badge */}
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-slate-900/90 border border-cyan-500/30 backdrop-blur-md">
              <SparklesIcon className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
              <span className="text-xs font-semibold bg-gradient-to-r from-cyan-300 via-indigo-200 to-purple-300 bg-clip-text text-transparent uppercase tracking-wider">
                Human Intelligence + AI Automation
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.08] text-white">
              Transforming <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-indigo-300 to-purple-400">
                Digital Growth
              </span> <br />
              With Human Genius & AI.
            </h1>

            {/* Subheading */}
            <p className="text-base sm:text-lg text-slate-300 max-w-lg font-normal leading-relaxed">
              We empower industry-leading brands by deploying elite digital marketing strategists accompanied by custom autonomous AI agents to engineer scalable revenue engines.
            </p>

            {/* Interactive Call-To-Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <button className="group relative inline-flex items-center justify-center gap-3 px-7 py-4 rounded-xl font-bold text-sm text-slate-950 bg-gradient-to-r from-cyan-400 via-cyan-300 to-indigo-300 shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/40 hover:scale-[1.02] transition-all duration-300">
                <span>Explore Services</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>

              <button className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl font-semibold text-sm text-white bg-slate-900/80 hover:bg-slate-800/80 border border-white/15 backdrop-blur-md transition-all duration-300 hover:border-cyan-500/50">
                <Play className="w-4 h-4 fill-cyan-400 text-cyan-400" />
                <span>Watch Growth Engine Demo</span>
              </button>
            </div>

            {/* Metric Counter Badges */}
            <div className="pt-8 border-t border-white/10 grid grid-cols-3 gap-4">
              <div>
                <p className="text-2xl sm:text-3xl font-black text-white tracking-tight">99.4%</p>
                <p className="text-xs text-slate-400 font-medium mt-1">AI Precision Rate</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-400 tracking-tight">4.8x</p>
                <p className="text-xs text-slate-400 font-medium mt-1">Average Revenue ROI</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-black text-purple-400 tracking-tight">24/7</p>
                <p className="text-xs text-slate-400 font-medium mt-1">Autonomous Growth</p>
              </div>
            </div>
          </motion.div>

          {/* RIGHT COLUMN: Interactive 3D Canvas Scene (55% space) */}
          <motion.div 
            className="lg:col-span-7 h-[480px] sm:h-[560px] lg:h-[620px] w-full relative"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <Scene3D mousePos={mousePos} />
          </motion.div>

        </div>

        {/* Client Logos Marquee Footer */}
        <div className="w-full pt-8 border-t border-white/5 flex flex-wrap items-center justify-between gap-6 opacity-70">
          <p className="text-xs uppercase tracking-widest text-slate-400 font-semibold">Trusted by visionary industry leaders</p>
          <div className="flex items-center flex-wrap gap-8 text-slate-400 font-extrabold text-sm tracking-wider">
            <span>NEXUS.AI</span>
            <span>HYPERION</span>
            <span>AETHER LABS</span>
            <span>SYNTHESIS</span>
            <span>QUANTUM SCALE</span>
          </div>
        </div>

      </div>
    </div>
  );
}
