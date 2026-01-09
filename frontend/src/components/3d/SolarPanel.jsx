/**
 * 3D Solar Panel Component
 * Visualization:
 * - Power output → glow intensity
 * - Efficiency → panel brightness
 */

import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function SolarPanel({ position = [0, 0, 0], state = {} }) {
  const panelRef = useRef();
  const glowRef = useRef();
  
  // Default state values
  const {
    power_output = 100,
    efficiency = 18,
    angle = 30
  } = state;
  
  // Calculate glow intensity based on power output (0-200W range)
  const glowIntensity = Math.min(power_output / 200, 1);
  
  // Animation
  useFrame((state) => {
    if (glowRef.current) {
      // Subtle pulsing effect
      const pulse = Math.sin(state.clock.elapsedTime * 2) * 0.1 + 0.9;
      glowRef.current.material.opacity = glowIntensity * 0.5 * pulse;
    }
  });
  
  return (
    <group position={position}>
      {/* Panel Frame */}
      <mesh position={[0, 1.5, 0]} rotation={[-Math.PI / 6, 0, 0]} castShadow>
        <boxGeometry args={[2.5, 0.1, 1.5]} />
        <meshStandardMaterial color="#1a1a2e" metalness={0.8} roughness={0.2} />
      </mesh>
      
      {/* Solar Cells */}
      <mesh 
        ref={panelRef}
        position={[0, 1.55, 0]} 
        rotation={[-Math.PI / 6, 0, 0]}
        castShadow
      >
        <boxGeometry args={[2.4, 0.05, 1.4]} />
        <meshStandardMaterial 
          color="#0a2463"
          metalness={0.9}
          roughness={0.1}
          emissive="#0066ff"
          emissiveIntensity={glowIntensity * 0.3}
        />
      </mesh>
      
      {/* Energy Glow Effect */}
      <mesh 
        ref={glowRef}
        position={[0, 1.6, 0]} 
        rotation={[-Math.PI / 6, 0, 0]}
      >
        <planeGeometry args={[2.6, 1.6]} />
        <meshBasicMaterial 
          color="#00d4ff"
          transparent
          opacity={glowIntensity * 0.3}
          side={THREE.DoubleSide}
        />
      </mesh>
      
      {/* Support Stand */}
      <mesh position={[0, 0.7, 0.3]} castShadow>
        <boxGeometry args={[0.1, 1.4, 0.1]} />
        <meshStandardMaterial color="#2a2a4e" metalness={0.7} roughness={0.3} />
      </mesh>
      
      {/* Base */}
      <mesh position={[0, 0.05, 0]} receiveShadow>
        <cylinderGeometry args={[0.4, 0.5, 0.1, 16]} />
        <meshStandardMaterial color="#1a1a2e" metalness={0.5} roughness={0.5} />
      </mesh>
      
      {/* Label */}
      <group position={[0, 2.5, 0]}>
        {/* Info would be rendered via HTML overlay in actual implementation */}
      </group>
    </group>
  );
}

export default SolarPanel;
