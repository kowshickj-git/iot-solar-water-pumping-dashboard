/**
 * 3D MBR Tank Component
 * Visualization:
 * - Turbidity → water color (clear blue to murky brown)
 * - Water level → fill height
 * - Aeration → bubble particles
 */

import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// Bubble particle component
function Bubbles({ count = 20, intensity = 0.5 }) {
  const meshRef = useRef();
  
  // Generate random bubble positions
  const particles = useMemo(() => {
    const temp = [];
    for (let i = 0; i < count; i++) {
      temp.push({
        x: (Math.random() - 0.5) * 1.6,
        z: (Math.random() - 0.5) * 1.6,
        speed: 0.5 + Math.random() * 0.5,
        offset: Math.random() * Math.PI * 2
      });
    }
    return temp;
  }, [count]);
  
  useFrame((state) => {
    if (meshRef.current) {
      const positions = meshRef.current.geometry.attributes.position.array;
      
      particles.forEach((particle, i) => {
        const y = ((state.clock.elapsedTime * particle.speed + particle.offset) % 2) * intensity;
        positions[i * 3] = particle.x;
        positions[i * 3 + 1] = y;
        positions[i * 3 + 2] = particle.z;
      });
      
      meshRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });
  
  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={new Float32Array(count * 3)}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        color="#ffffff"
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  );
}

function MBRTank({ position = [0, 0, 0], state = {} }) {
  const waterRef = useRef();
  
  // Default state values
  const {
    water_level = 0.6,
    turbidity = 50,
    turbidity_color = [0.3, 0.5, 0.8],
    aeration_intensity = 0.5
  } = state;
  
  // Calculate water color from turbidity
  const waterColor = useMemo(() => {
    const t = Math.min(turbidity / 200, 1);
    return new THREE.Color(
      0.2 + t * 0.5,  // R increases with turbidity
      0.6 - t * 0.4,  // G decreases
      0.9 - t * 0.6   // B decreases
    );
  }, [turbidity]);
  
  // Water opacity based on turbidity
  const waterOpacity = 0.7 - (turbidity / 200) * 0.3;
  
  // Animation
  useFrame((state) => {
    if (waterRef.current) {
      // Subtle wave effect
      waterRef.current.position.y = 0.1 + water_level * 1.8 + Math.sin(state.clock.elapsedTime) * 0.02;
    }
  });
  
  return (
    <group position={position}>
      {/* Tank Walls (transparent) */}
      <mesh position={[0, 1, 0]} castShadow>
        <boxGeometry args={[2, 2, 2]} />
        <meshPhysicalMaterial
          color="#1a1a3e"
          metalness={0.1}
          roughness={0.1}
          transparent
          opacity={0.3}
          side={THREE.DoubleSide}
        />
      </mesh>
      
      {/* Tank Frame */}
      {/* Vertical edges */}
      {[[-1, -1], [-1, 1], [1, -1], [1, 1]].map(([x, z], i) => (
        <mesh key={i} position={[x, 1, z]} castShadow>
          <boxGeometry args={[0.08, 2.1, 0.08]} />
          <meshStandardMaterial color="#2a2a4e" metalness={0.7} roughness={0.3} />
        </mesh>
      ))}
      
      {/* Water Volume */}
      <mesh 
        ref={waterRef}
        position={[0, 0.1 + water_level * 0.9, 0]}
      >
        <boxGeometry args={[1.9, water_level * 1.8, 1.9]} />
        <meshPhysicalMaterial
          color={waterColor}
          transparent
          opacity={waterOpacity}
          transmission={0.3}
          roughness={0.1}
        />
      </mesh>
      
      {/* Aeration Bubbles */}
      <group position={[0, 0.2, 0]}>
        <Bubbles count={Math.floor(aeration_intensity * 30)} intensity={water_level} />
      </group>
      
      {/* Membrane Module (inside tank) */}
      <mesh position={[0, 1, 0]}>
        <boxGeometry args={[0.8, 1.5, 0.1]} />
        <meshStandardMaterial
          color="#3a3a5e"
          metalness={0.5}
          roughness={0.5}
          transparent
          opacity={0.8}
        />
      </mesh>
      
      {/* Base */}
      <mesh position={[0, -0.05, 0]} receiveShadow>
        <boxGeometry args={[2.2, 0.1, 2.2]} />
        <meshStandardMaterial color="#12122a" metalness={0.5} roughness={0.5} />
      </mesh>
      
      {/* Inlet Pipe */}
      <mesh position={[-1.3, 1.5, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.1, 0.1, 0.6, 16]} />
        <meshStandardMaterial color="#2a2a4e" metalness={0.6} roughness={0.4} />
      </mesh>
      
      {/* Outlet Pipe */}
      <mesh position={[1.3, 0.5, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.1, 0.1, 0.6, 16]} />
        <meshStandardMaterial color="#2a2a4e" metalness={0.6} roughness={0.4} />
      </mesh>
      
      {/* Status Indicator Light */}
      <mesh position={[1.05, 2.1, 1.05]}>
        <sphereGeometry args={[0.08, 16, 16]} />
        <meshBasicMaterial 
          color={turbidity < 30 ? '#00ff88' : turbidity < 80 ? '#ffaa00' : '#ff4444'}
        />
      </mesh>
    </group>
  );
}

export default MBRTank;
