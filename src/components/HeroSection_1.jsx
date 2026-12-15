import React, { useRef, useMemo, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Line } from '@react-three/drei';
import * as THREE from 'three';
import { motion } from 'framer-motion';
import { ArrowUpRight, Search, Globe, Smartphone, Share2, MapPin } from 'lucide-react';

// =========================================================
// 1. DYNAMIC 3D WAVE MESH WITH CONNECTED DOTS (BACKGROUND)
// =========================================================
function ConnectedWaveGrid({ mousePos }) {
  const meshRef = useRef();
  const countX = 45;
  const countZ = 35;
  const numParticles = countX * countZ;

  // Generate initial particle grid positions
  const [positions, stepData] = useMemo(() => {
    const pos = new Float32Array(numParticles * 3);
    const steps = [];
    let i = 0;
    for (let x = 0; x < countX; x++) {
      for (let z = 0; z < countZ; z++) {
        const posX = (x - countX / 2) * 0.45;
        const posZ = (z - countZ / 2) * 0.45;
        pos[i * 3] = posX;
        pos[i * 3 + 1] = 0;
        pos[i * 3 + 2] = posZ;
        steps.push({ x, z });
        i++;
      }
    }
    return [pos, steps];
  }, [countX, countZ, numParticles]);

  const geometryRef = useRef();

  useFrame((state, delta) => {
    if (!geometryRef.current) return;
    const time = state.clock.getElapsedTime();
    const posAttr = geometryRef.current.attributes.position;
    const mx = mousePos.current.x * 4;
    const mz = mousePos.current.y * 4;

    for (let i = 0; i < numParticles; i++) {
      const x = stepData[i].x;
      const z = stepData[i].z;

      // Compound sine wave algorithm for fluid movement
      let y = Math.sin(x * 0.3 + time * 1.5) * 0.35 + Math.cos(z * 0.3 + time * 1.2) * 0.35;

      // Mouse proximity wave displacement
      const px = posAttr.getX(i);
      const pz = posAttr.getZ(i);
      const dist = Math.sqrt((px - mx) ** 2 + (pz - mz) ** 2);
      if (dist < 3) {
        y += Math.sin((3 - dist) * 2 - time * 4) * 0.4;
      }

      posAttr.setY(i, y);
    }
    posAttr.needsUpdate = true;
  });

  return (
    <group position={[0, -2, -3]} rotation={[0.4, 0, 0]}>
      <points ref={meshRef}>
        <bufferGeometry ref={geometryRef}>
          <bufferAttribute
            attach="attributes-position"
            count={numParticles}
            array={positions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.065}
          color="#38bdf8"
          transparent
          opacity={0.8}
          sizeAttenuation
        />
      </points>
    </group>
  );
}

// =========================================================
// 2. CONNECTED CONSTELLATION SERVICE NODES & GP LOGO CORE
// =========================================================
function ServiceConstellation({ mousePos, activeNode, setActiveNode }) {
  const groupRef = useRef();

  // Nodes metadata matching the design
  const nodes = useMemo(() => [
    { id: 'web', label: 'Web Development', icon: Globe, pos: [-2.2, 1.8, 0] },
    { id: 'seo', label: 'SEO', icon: Search, pos: [2.5, 1.6, 0] },
    { id: 'app1', label: 'App Development', icon: Smartphone, pos: [-0.8, 0.9, 0.5] },
    { id: 'smm', label: 'Social Media Marketing', icon: Share2, pos: [-1.8, -0.8, 0] },
    { id: 'app2', label: 'App Development', icon: Smartphone, pos: [0.8, -1.8, 0.2] },
    { id: 'local', label: 'Local SEO', icon: MapPin, pos: [2.6, -1.1, 0] },
  ], []);

  const corePos = [1.5, 0, 0];

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    // Smooth camera tilt follow mouse pointer
    const targetX = mousePos.current.x * 0.4;
    const targetY = mousePos.current.y * 0.4;
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetX, delta * 3);
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, -targetY, delta * 3);
  });

  return (
    <group ref={groupRef} position={[1, 0, 1]}>
      {/* Laser connection lines from Service Nodes to Central GP Core */}
      {nodes.map((node, i) => (
        <React.Fragment key={i}>
          {/* Main beam line to center */}
          <Line
            points={[node.pos, corePos]}
            color={activeNode === node.id ? "#fbbf24" : "#38bdf8"}
            lineWidth={activeNode === node.id ? 2.5 : 1}
            transparent
            opacity={activeNode === node.id ? 0.9 : 0.4}
          />
          {/* Inter-node connection network */}
          {i < nodes.length - 1 && (
            <Line
              points={[node.pos, nodes[i + 1].pos]}
              color="#1e40af"
              lineWidth={0.8}
              transparent
              opacity={0.3}
            />
          )}
        </React.Fragment>
      ))}

      {/* Central GP Logo Core */}
      <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
        <group position={corePos}>
          {/* Outer Pulsing Ring */}
          <mesh>
            <ringGeometry args={[0.85, 0.95, 64]} />
            <meshBasicMaterial color="#fbbf24" transparent opacity={0.6} side={THREE.DoubleSide} />
          </mesh>

          {/* Central Yellow Core Disc */}
          <mesh>
            <circleGeometry args={[0.75, 64]} />
            <meshBasicMaterial color="#eab308" />
          </mesh>

          {/* Inner Core Glow Light */}
          <pointLight color="#fbbf24" intensity={3} distance={5} />
        </group>
      </Float>

      {/* Floating Service Nodes */}
      {nodes.map((node) => {
        const isSelected = activeNode === node.id;
        return (
          <Float key={node.id} speed={1.5} floatIntensity={0.4}>
            <group position={node.pos}>
              {/* Outer Wireframe Box Node */}
              <mesh
                onPointerOver={() => setActiveNode(node.id)}
                onPointerOut={() => setActiveNode(null)}
              >
                <octahedronGeometry args={[0.25]} />
                <meshStandardMaterial
                  color={isSelected ? "#fbbf24" : "#38bdf8"}
                  wireframe
                  emissive={isSelected ? "#eab308" : "#0284c7"}
                  emissiveIntensity={1.5}
                />
              </mesh>
            </group>
          </Float>
        );
      })}
    </group>
  );
}

// =========================================================
// 3. MAIN APP HERO SECTION WITH TAILWIND UI OVERLAY
// =========================================================
export default function HeroSection_1() {
  const mousePos = useRef({ x: 0, y: 0 });
  const [activeNode, setActiveNode] = useState(null);

  // Global cursor position tracking
  const handleMouseMove = (e) => {
    const { innerWidth, innerHeight } = window;
    mousePos.current = {
      x: (e.clientX / innerWidth) * 2 - 1,
      y: -(e.clientY / innerHeight) * 2 + 1,
    };
  };

  const tickerItems = [
    'Local SEO',
    'Web Design & Development',
    'PPC (Google Ads)',
    'Social Media Marketing',
    'Link Building',
    'App Development',
    'Paid Media',
  ];

  return (
    <div
      className="dgp-responsive-hero relative w-screen h-screen overflow-hidden bg-[#090a1f] text-white font-sans select-none"
      onMouseMove={handleMouseMove}
    >
      {/* 3D Background Canvas Layer */}
      <Canvas
        camera={{ position: [0, 0, 7.5], fov: 45 }}
        style={{ position: 'absolute', inset: 0, pointerEvents: 'auto' }}
      >
        <ambientLight intensity={0.8} />
        <pointLight position={[10, 10, 10]} intensity={1.5} color="#38bdf8" />
        
        {/* Connected Wave Background */}
        <ConnectedWaveGrid mousePos={mousePos} />

        {/* 3D Constellation Nodes */}
        <ServiceConstellation
          mousePos={mousePos}
          activeNode={activeNode}
          setActiveNode={setActiveNode}
        />
      </Canvas>

      {/* Hero UI Overlay Layer */}
      <div className="relative z-10 flex flex-col justify-between w-full h-full px-6 py-6 md:px-16 md:py-8 pointer-events-none">

        {/* Hero Headline Copy & Floating HTML Labels */}
        <div className="grid grid-cols-1 md:grid-cols-12 items-center my-auto w-full">
          {/* Left Text Block */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="md:col-span-6 pointer-events-auto"
          >
            <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-[1.05] mb-6">
              <span className="text-amber-400">Your Business.</span> <br />
              <span className="text-white">Our Growth </span>
              <span className="italic font-serif text-amber-300 font-normal">Strategy.</span>
            </h1>

            <p className="text-slate-300 text-base md:text-lg max-w-md font-normal leading-relaxed mb-8">
              SEO, Paid Media, Social & Web — Connected by one strategy built around your growth.
            </p>

            <div className="flex flex-col items-start space-y-3">
              <div className="flex items-center space-x-2 text-xl font-semibold text-white">
                <span>Start Growing</span>
                <ArrowUpRight className="w-5 h-5 text-amber-400" />
              </div>
              <button className="bg-amber-400 hover:bg-amber-300 text-[#090a1f] font-bold text-sm px-8 py-3.5 rounded-xl shadow-lg shadow-amber-400/20 transition-all duration-200">
                Connect with us
              </button>
            </div>
          </motion.div>

          {/* Right Floating HTML Badges corresponding to 3D Nodes */}
          <div className="hidden md:block md:col-span-6 relative h-[400px] pointer-events-none">
            {/* HTML Floating Pill overlay elements matching GP Logo center */}
            <div className="absolute right-[28%] top-[38%] transform translate-x-1/2 -translate-y-1/2 pointer-events-auto">
              <div className="w-16 h-16 rounded-full bg-amber-400 flex items-center justify-center font-black text-[#090a1f] text-2xl shadow-2xl border-4 border-[#090a1f]">
                GP
              </div>
            </div>

            {/* Interactive Service Pills */}
            <div className="absolute left-[20%] top-[10%] bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full border border-sky-400/30 text-xs font-semibold text-sky-200 shadow-lg">
              Web Development
            </div>

            <div className="absolute right-[10%] top-[15%] bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full border border-sky-400/30 text-xs font-semibold text-sky-200 shadow-lg">
              SEO
            </div>

            <div className="absolute right-[28%] top-[28%] bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full border border-sky-400/30 text-xs font-semibold text-sky-200 shadow-lg">
              App Development
            </div>

            <div className="absolute left-[12%] bottom-[35%] bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full border border-sky-400/30 text-xs font-semibold text-sky-200 shadow-lg">
              Social Media Marketing
            </div>

            <div className="absolute right-[12%] bottom-[25%] bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full border border-sky-400/30 text-xs font-semibold text-sky-200 shadow-lg">
              Local SEO
            </div>

            <div className="absolute left-[35%] bottom-[12%] bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full border border-sky-400/30 text-xs font-semibold text-sky-200 shadow-lg">
              App Development
            </div>
          </div>
        </div>

        {/* Bottom Angled Yellow Marquee Ribbon */}
        <div className="absolute bottom-0 left-0 w-[110%] -ml-[5%] transform -rotate-2 bg-amber-400 text-[#090a1f] py-3 shadow-2xl overflow-hidden pointer-events-auto">
          <div className="flex space-x-8 animate-marquee whitespace-nowrap text-sm font-black uppercase tracking-wider">
            {[...tickerItems, ...tickerItems, ...tickerItems].map((item, index) => (
              <span key={index} className="flex items-center space-x-8">
                <span>• {item}</span>
              </span>
            ))}
          </div>
        </div>

      </div>

      {/* Marquee Animation Keyframes */}
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-33.33%); }
        }
        .animate-marquee {
          animation: marquee 25s linear infinite;
        }
      `}</style>
    </div>
  );
}
