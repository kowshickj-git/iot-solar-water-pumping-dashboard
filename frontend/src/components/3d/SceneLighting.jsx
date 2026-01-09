/**
 * Scene Lighting Component
 * Futuristic industrial lighting setup
 */

import React from 'react';

function SceneLighting() {
  return (
    <>
      {/* Ambient Light - Dark base */}
      <ambientLight intensity={0.2} color="#1a1a2e" />
      
      {/* Main Directional Light */}
      <directionalLight
        position={[10, 15, 10]}
        intensity={0.8}
        color="#ffffff"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-far={50}
        shadow-camera-left={-10}
        shadow-camera-right={10}
        shadow-camera-top={10}
        shadow-camera-bottom={-10}
      />
      
      {/* Accent Lights - Neon effect */}
      <pointLight
        position={[-4, 3, 2]}
        intensity={0.5}
        color="#00d4ff"
        distance={10}
      />
      
      <pointLight
        position={[4, 3, -2]}
        intensity={0.5}
        color="#00ff88"
        distance={10}
      />
      
      <pointLight
        position={[0, 4, 0]}
        intensity={0.3}
        color="#8b5cf6"
        distance={8}
      />
      
      {/* Fill Light */}
      <hemisphereLight
        skyColor="#1a1a3e"
        groundColor="#0a0a1a"
        intensity={0.3}
      />
    </>
  );
}

export default SceneLighting;
