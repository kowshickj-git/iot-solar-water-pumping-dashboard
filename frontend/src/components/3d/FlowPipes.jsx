/**
 * 3D Flow Pipes Component
 * Visualization:
 * - Flow rate → particle speed
 * - Direction → particle direction
 * - Active flow → particle visibility
 */

import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// Flow particle component
function FlowParticles({ start, end, isActive = true, color = '#00d4ff' }) {
  const particlesRef = useRef();
  const count = 10;
  
  const direction = useMemo(() => {
    return new THREE.Vector3().subVectors(
      new THREE.Vector3(...end),
      new THREE.Vector3(...start)
    );
  }, [start, end]);
  
  useFrame((state) => {
    if (particlesRef.current && isActive) {
      const positions = particlesRef.current.geometry.attributes.position.array;
      
      for (let i = 0; i < count; i++) {
        const t = ((state.clock.elapsedTime * 0.5 + i / count) % 1);
        
        positions[i * 3] = start[0] + direction.x * t;
        positions[i * 3 + 1] = start[1] + direction.y * t;
        positions[i * 3 + 2] = start[2] + direction.z * t;
      }
      
      particlesRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });
  
  if (!isActive) return null;
  
  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={new Float32Array(count * 3)}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.08}
        color={color}
        transparent
        opacity={0.8}
        sizeAttenuation
      />
    </points>
  );
}

// Pipe segment component
function Pipe({ start, end, radius = 0.08 }) {
  const length = useMemo(() => {
    return new THREE.Vector3(...start).distanceTo(new THREE.Vector3(...end));
  }, [start, end]);
  
  const midpoint = useMemo(() => {
    return [
      (start[0] + end[0]) / 2,
      (start[1] + end[1]) / 2,
      (start[2] + end[2]) / 2
    ];
  }, [start, end]);
  
  const rotation = useMemo(() => {
    const dir = new THREE.Vector3().subVectors(
      new THREE.Vector3(...end),
      new THREE.Vector3(...start)
    ).normalize();
    
    const axis = new THREE.Vector3(0, 1, 0);
    const quaternion = new THREE.Quaternion().setFromUnitVectors(axis, dir);
    const euler = new THREE.Euler().setFromQuaternion(quaternion);
    
    return [euler.x, euler.y, euler.z];
  }, [start, end]);
  
  return (
    <mesh position={midpoint} rotation={rotation} castShadow>
      <cylinderGeometry args={[radius, radius, length, 16]} />
      <meshStandardMaterial
        color="#2a2a4e"
        metalness={0.7}
        roughness={0.3}
      />
    </mesh>
  );
}

function FlowPipes({ state = {} }) {
  const {
    inlet_flow = 0.5,
    outlet_flow = 0.5,
    direction = 'NORMAL'
  } = state;
  
  const isFlowing = direction === 'NORMAL';
  
  // Pipe connection points
  const pipes = [
    // Solar to Pump (power cable representation)
    { start: [-2.5, 0.5, 0], end: [-0.9, 0.5, 0], type: 'power' },
    
    // Pump to Tank (water flow)
    { start: [0.9, 0.5, 0], end: [2.7, 0.5, 0], type: 'water' },
    { start: [2.7, 0.5, 0], end: [2.7, 1.5, 0], type: 'water' },
    
    // Tank outlet
    { start: [5.3, 0.5, 0], end: [6.5, 0.5, 0], type: 'outlet' },
  ];
  
  return (
    <group>
      {/* Pipes */}
      {pipes.map((pipe, index) => (
        <Pipe 
          key={index}
          start={pipe.start}
          end={pipe.end}
          radius={pipe.type === 'power' ? 0.05 : 0.08}
        />
      ))}
      
      {/* Flow Particles */}
      {isFlowing && (
        <>
          {/* Power flow (yellow) */}
          <FlowParticles
            start={[-2.5, 0.5, 0]}
            end={[-0.9, 0.5, 0]}
            isActive={true}
            color="#ffaa00"
          />
          
          {/* Water flow to tank (blue) */}
          <FlowParticles
            start={[0.9, 0.5, 0]}
            end={[2.7, 0.5, 0]}
            isActive={isFlowing}
            color="#00d4ff"
          />
          
          {/* Water flow up into tank */}
          <FlowParticles
            start={[2.7, 0.5, 0]}
            end={[2.7, 1.5, 0]}
            isActive={isFlowing}
            color="#00d4ff"
          />
          
          {/* Treated water outlet (green) */}
          <FlowParticles
            start={[5.3, 0.5, 0]}
            end={[6.5, 0.5, 0]}
            isActive={isFlowing}
            color="#00ff88"
          />
        </>
      )}
      
      {/* Connection joints */}
      {[
        [-0.9, 0.5, 0],
        [0.9, 0.5, 0],
        [2.7, 0.5, 0],
        [2.7, 1.5, 0],
        [5.3, 0.5, 0]
      ].map((pos, i) => (
        <mesh key={i} position={pos}>
          <sphereGeometry args={[0.1, 16, 16]} />
          <meshStandardMaterial color="#3a3a5e" metalness={0.6} roughness={0.4} />
        </mesh>
      ))}
    </group>
  );
}

export default FlowPipes;
