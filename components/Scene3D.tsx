import React, { useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Stars, Icosahedron, Sparkles, Float } from '@react-three/drei';
import * as THREE from 'three';
import { useTheme } from '../context/ThemeContext';

// Fix for TypeScript not recognizing R3F intrinsic elements
// We declare both global and module-scoped interfaces to cover different TS/React setups
declare global {
  namespace JSX {
    interface IntrinsicElements {
      group: any;
      mesh: any;
      meshStandardMaterial: any;
      meshBasicMaterial: any;
      sphereGeometry: any;
      pointLight: any;
      ambientLight: any;
      directionalLight: any;
      fog: any;
    }
  }
}

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      group: any;
      mesh: any;
      meshStandardMaterial: any;
      meshBasicMaterial: any;
      sphereGeometry: any;
      pointLight: any;
      ambientLight: any;
      directionalLight: any;
      fog: any;
    }
  }
}

const Globe = ({ isDark }: { isDark: boolean }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<THREE.MeshStandardMaterial>(null);
  const wireframeRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    
    // Rotation
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.001;
      meshRef.current.rotation.x = Math.sin(time * 0.1) * 0.1;

      // Smooth scale on hover
      const targetScale = hovered ? 1.1 : 1;
      meshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);
    }
    
    // Wireframe follows mesh
    if (wireframeRef.current && meshRef.current) {
      wireframeRef.current.rotation.copy(meshRef.current.rotation);
      
      const targetScale = hovered ? 1.105 : 1.005;
      wireframeRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);
    }

    // Dynamic pulsating glow
    if (materialRef.current) {
      // Base intensity oscillates
      const baseIntensity = isDark ? (1.2 + Math.sin(time * 1.5) * 0.4) : (0.5 + Math.sin(time * 1.5) * 0.2);
      // Hover boost creates a "bloom" like effect
      const targetIntensity = hovered ? (isDark ? 2.5 : 1.5) : baseIntensity;
      
      // Smoothly interpolate current intensity to target
      materialRef.current.emissiveIntensity = THREE.MathUtils.lerp(
        materialRef.current.emissiveIntensity,
        targetIntensity,
        0.1
      );
      
      // Subtle color shift on hover
      const targetColor = hovered 
        ? new THREE.Color("#0066ff") 
        : (isDark ? new THREE.Color("#0044aa") : new THREE.Color("#002266"));
      materialRef.current.emissive.lerp(targetColor, 0.1);
    }
  });

  return (
    <group position={[0, 0, 0]} scale={2.5}>
       {/* Main Low-Poly Sphere with Interaction */}
      <Icosahedron 
        ref={meshRef} 
        args={[1, 2]}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <meshStandardMaterial
          ref={materialRef}
          color={isDark ? "#050505" : "#ffffff"}
          emissive={isDark ? "#0044aa" : "#e0e7ff"}
          emissiveIntensity={isDark ? 1.5 : 0.5}
          roughness={0.3}
          metalness={isDark ? 0.8 : 0.4}
          flatShading
        />
      </Icosahedron>
      
      {/* Wireframe Overlay */}
      <Icosahedron ref={wireframeRef} args={[1, 2]} scale={1.005}>
         <meshBasicMaterial 
           color={isDark ? "#00f3ff" : "#0066ff"} 
           wireframe 
           transparent 
           opacity={isDark ? 0.1 : 0.2} 
         />
      </Icosahedron>

      {/* Orbiting Satellites */}
      <Satellite speed={0.8} radius={1.4} color="#bc13fe" size={0.04} />
      <Satellite speed={-0.6} radius={1.7} color="#00f3ff" offset={2} size={0.03} />
      <Satellite speed={0.4} radius={2.0} color={isDark ? "#ffffff" : "#333333"} offset={4} inclination={Math.PI / 4} size={0.02} />
    </group>
  );
};

interface SatelliteProps {
  speed: number;
  radius: number;
  color: string;
  offset?: number;
  inclination?: number;
  size?: number;
}

const Satellite: React.FC<SatelliteProps> = ({ speed, radius, color, offset = 0, inclination = 0, size = 0.05 }) => {
  const ref = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (ref.current) {
      const t = state.clock.getElapsedTime() * speed + offset;
      ref.current.rotation.y = t;
      ref.current.rotation.z = Math.sin(t * 0.5) * 0.2 + inclination;
    }
  });
  return (
    <group ref={ref}>
      <mesh position={[radius, 0, 0]}>
        <sphereGeometry args={[size, 8, 8]} />
        <meshBasicMaterial color={color} toneMapped={false} />
      </mesh>
       <mesh position={[radius, 0, 0]}>
        <pointLight color={color} intensity={2} distance={1} decay={2} />
      </mesh>
    </group>
  );
}

const Rig = () => {
    const { camera, pointer } = useThree()
    useFrame(() => {
        camera.position.x = THREE.MathUtils.lerp(camera.position.x, pointer.x * 2, 0.05)
        camera.position.y = THREE.MathUtils.lerp(camera.position.y, pointer.y * 2, 0.05)
        camera.lookAt(0, 0, 0)
    })
    return null
}

const BackgroundElements = ({ isDark }: { isDark: boolean }) => {
  return (
    <>
       {/* Distant Stars */}
       <Stars radius={100} depth={50} count={isDark ? 5000 : 1000} factor={4} saturation={0} fade speed={0.5} />
       
       {/* Nebula Clusters - Floating/Breathing effect */}
       <Float speed={1} rotationIntensity={0.5} floatIntensity={0.5}>
         <Sparkles count={100} scale={15} size={6} speed={0.2} opacity={0.3} color="#bc13fe" />
       </Float>
       <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.5}>
         <Sparkles count={100} scale={12} size={6} speed={0.3} opacity={0.3} color="#00f3ff" />
       </Float>
       
       {/* Closer Dust */}
       <Sparkles count={30} scale={8} size={2} speed={0.5} opacity={isDark ? 0.6 : 0.3} color={isDark ? "#ffffff" : "#000000"} />
    </>
  )
}

const Scene3D: React.FC = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <div className="absolute inset-0 -z-10 h-full w-full">
      <Canvas camera={{ position: [0, 0, 6], fov: 45 }} gl={{ antialias: true, alpha: true }}>
        <ambientLight intensity={isDark ? 0.3 : 0.8} />
        <directionalLight position={[10, 10, 5]} intensity={1.5} color="#00f3ff" />
        <directionalLight position={[-10, -5, -5]} intensity={1} color="#bc13fe" />
        <pointLight position={[0, 0, 0]} intensity={0.5} color="#ffffff" />
        
        <BackgroundElements isDark={isDark} />

        <Globe isDark={isDark} />
        <Rig />
        
        {/* Deep atmospheric fog with subtle blue tint for immersion */}
        <fog attach="fog" args={[isDark ? '#050510' : '#f9fafb', 8, 35]} />
      </Canvas>
       <div className={`absolute inset-0 pointer-events-none bg-gradient-to-b ${
         isDark 
          ? 'from-dark-900/40 via-transparent to-dark-900' 
          : 'from-gray-50/40 via-transparent to-gray-50'
       }`} />
    </div>
  );
};

export default Scene3D;