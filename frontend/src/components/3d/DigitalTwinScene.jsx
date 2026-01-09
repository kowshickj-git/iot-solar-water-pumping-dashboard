/**
 * 3D Digital Twin Scene
 * Main Three.js scene container using React Three Fiber
 * 
 * Components:
 * - Solar Panel
 * - Pump Motor
 * - MBR Tank
 * - Flow Paths
 */

import React, { Suspense, useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { 
  OrbitControls, 
  PerspectiveCamera, 
  Environment,
  Grid,
  Stars
} from '@react-three/drei';

// 3D Components
import SolarPanel from './SolarPanel';
import PumpMotor from './PumpMotor';
import MBRTank from './MBRTank';
import FlowPipes from './FlowPipes';
import SceneLighting from './SceneLighting';

// Loading fallback
function LoadingFallback() {
  return (
    <mesh>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="#00d4ff" wireframe />
    </mesh>
  );
}

// Scene content
function SceneContent({ systemState }) {
  return (
    <>
      {/* Lighting */}
      <SceneLighting />
      
      {/* Environment */}
      <Stars radius={100} depth={50} count={1000} factor={4} fade />
      
      {/* Ground Grid */}
      <Grid 
        args={[20, 20]} 
        position={[0, -0.01, 0]}
        cellSize={1}
        cellThickness={0.5}
        cellColor="#1a1a3e"
        sectionSize={5}
        sectionThickness={1}
        sectionColor="#2a2a4e"
        fadeDistance={30}
        fadeStrength={1}
      />
      
      {/* System Components */}
      <group position={[0, 0, 0]}>
        {/* Solar Panel - Left side */}
        <SolarPanel 
          position={[-4, 0, 0]} 
          state={systemState?.solar_panel}
        />
        
        {/* Pump Motor - Center */}
        <PumpMotor 
          position={[0, 0, 0]} 
          state={systemState?.pump}
        />
        
        {/* MBR Tank - Right side */}
        <MBRTank 
          position={[4, 0, 0]} 
          state={systemState?.mbr_tank}
        />
        
        {/* Flow Pipes connecting components */}
        <FlowPipes 
          state={systemState?.flow_path}
        />
      </group>
    </>
  );
}

// Main Scene Component
function DigitalTwinScene({ systemState = {} }) {
  return (
    <div className="w-full h-full scene-container">
      <Canvas shadows dpr={[1, 2]}>
        {/* Camera */}
        <PerspectiveCamera 
          makeDefault 
          position={[10, 8, 10]} 
          fov={50}
        />
        
        {/* Controls */}
        <OrbitControls 
          enablePan={true}
          enableZoom={true}
          enableRotate={true}
          minDistance={5}
          maxDistance={30}
          maxPolarAngle={Math.PI / 2.1}
        />
        
        {/* Scene Content */}
        <Suspense fallback={<LoadingFallback />}>
          <SceneContent systemState={systemState} />
        </Suspense>
      </Canvas>
    </div>
  );
}

export default DigitalTwinScene;
