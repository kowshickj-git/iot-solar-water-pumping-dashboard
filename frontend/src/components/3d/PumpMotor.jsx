/**
 * 3D Pump Motor Component
 * Visualization:
 * - Running state → rotation animation
 * - Speed → rotation rate
 * - Power → glow intensity
 */

import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';

function PumpMotor({ position = [0, 0, 0], state = {} }) {
  const rotorRef = useRef();
  const glowRingRef = useRef();
  
  // Default state values
  const {
    is_running = false,
    speed = 0,
    power_consumption = 50
  } = state;
  
  // Animation
  useFrame((frameState, delta) => {
    if (rotorRef.current && is_running) {
      // Rotate based on speed (0-1 normalized)
      rotorRef.current.rotation.y += delta * speed * 5;
    }
    
    if (glowRingRef.current) {
      // Pulse effect when running
      const pulse = is_running 
        ? Math.sin(frameState.clock.elapsedTime * 4) * 0.2 + 0.8 
        : 0.3;
      glowRingRef.current.material.opacity = pulse * 0.5;
    }
  });
  
  // Status color
  const statusColor = is_running ? '#00ff88' : '#ff4444';
  
  return (
    <group position={position}>
      {/* Motor Housing */}
      <mesh position={[0, 0.5, 0]} castShadow>
        <cylinderGeometry args={[0.5, 0.5, 1, 32]} />
        <meshStandardMaterial 
          color="#1a1a3e"
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>
      
      {/* Rotor / Impeller */}
      <group ref={rotorRef} position={[0, 1.1, 0]}>
        {/* Center hub */}
        <mesh castShadow>
          <cylinderGeometry args={[0.15, 0.15, 0.2, 16]} />
          <meshStandardMaterial color="#00d4ff" metalness={0.9} roughness={0.1} />
        </mesh>
        
        {/* Blades */}
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <mesh 
            key={i} 
            position={[0, 0, 0]} 
            rotation={[0, (i * Math.PI) / 3, 0]}
            castShadow
          >
            <boxGeometry args={[0.4, 0.05, 0.08]} />
            <meshStandardMaterial 
              color="#2a2a4e"
              metalness={0.7}
              roughness={0.3}
            />
          </mesh>
        ))}
      </group>
      
      {/* Status Ring */}
      <mesh 
        ref={glowRingRef}
        position={[0, 0.5, 0]} 
        rotation={[Math.PI / 2, 0, 0]}
      >
        <torusGeometry args={[0.55, 0.05, 16, 32]} />
        <meshBasicMaterial 
          color={statusColor}
          transparent
          opacity={0.5}
        />
      </mesh>
      
      {/* Base Plate */}
      <mesh position={[0, 0.05, 0]} receiveShadow>
        <boxGeometry args={[1.2, 0.1, 1.2]} />
        <meshStandardMaterial color="#12122a" metalness={0.5} roughness={0.5} />
      </mesh>
      
      {/* Inlet Pipe Connection */}
      <mesh position={[-0.7, 0.5, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.1, 0.1, 0.4, 16]} />
        <meshStandardMaterial color="#2a2a4e" metalness={0.6} roughness={0.4} />
      </mesh>
      
      {/* Outlet Pipe Connection */}
      <mesh position={[0.7, 0.5, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.1, 0.1, 0.4, 16]} />
        <meshStandardMaterial color="#2a2a4e" metalness={0.6} roughness={0.4} />
      </mesh>
    </group>
  );
}

export default PumpMotor;
