/**
 * Digital Twin Page
 * IEEE Mapping: Section V - Implementation
 * 
 * Content: Full-screen 3D digital twin visualization
 */

import React, { useState, Suspense } from 'react';
import { motion } from 'framer-motion';
import { 
  Maximize2, Minimize2, Settings, Play, Pause, 
  RotateCcw, Eye, Layers
} from 'lucide-react';
import DigitalTwinScene from '../components/3d/DigitalTwinScene';

function DigitalTwin() {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isSimulating, setIsSimulating] = useState(true);
  const [showControls, setShowControls] = useState(true);
  
  // Mock system state (connect to backend in production)
  const [systemState, setSystemState] = useState({
    solarIrradiance: 850,
    turbidity: 4.2,
    pumpSpeed: 75,
    flowRate: 2.8,
    waterLevel: 65,
  });
  
  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };
  
  return (
    <div className={`${isFullscreen ? 'fixed inset-0 z-50' : 'space-y-4'}`}>
      {/* Header - Hidden in fullscreen */}
      {!isFullscreen && (
        <div>
          <h1 className="text-2xl font-bold text-gray-100">3D Digital Twin</h1>
          <p className="text-sm text-gray-500 mt-1">
            IEEE Section: V. Implementation • Real-Time System Visualization
          </p>
        </div>
      )}
      
      {/* 3D Scene Container */}
      <div className={`relative ${isFullscreen ? 'h-full' : 'h-[600px]'} glass-panel overflow-hidden`}>
        {/* Control Bar */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: showControls ? 1 : 0.3, y: 0 }}
          className="absolute top-4 left-4 right-4 z-10 flex items-center justify-between"
        >
          {/* Left Controls */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsSimulating(!isSimulating)}
              className={`p-2 rounded-lg transition-all ${
                isSimulating 
                  ? 'bg-neon-green/20 text-neon-green' 
                  : 'bg-gray-700 text-gray-400'
              }`}
            >
              {isSimulating ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            </button>
            <button
              onClick={() => setSystemState({ ...systemState, turbidity: 12 })}
              className="p-2 bg-gray-700 text-gray-400 rounded-lg hover:bg-gray-600"
              title="Simulate high turbidity"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
            <span className={`ml-2 px-2 py-1 rounded text-xs ${
              isSimulating ? 'bg-neon-green/20 text-neon-green' : 'bg-gray-700 text-gray-400'
            }`}>
              {isSimulating ? 'SIMULATING' : 'PAUSED'}
            </span>
          </div>
          
          {/* Right Controls */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowControls(!showControls)}
              className="p-2 bg-gray-700 text-gray-400 rounded-lg hover:bg-gray-600"
            >
              <Eye className="w-4 h-4" />
            </button>
            <button
              onClick={toggleFullscreen}
              className="p-2 bg-gray-700 text-gray-400 rounded-lg hover:bg-gray-600"
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
          </div>
        </motion.div>
        
        {/* 3D Canvas */}
        <Suspense fallback={
          <div className="h-full flex items-center justify-center">
            <div className="text-neon-blue animate-pulse">Loading 3D Scene...</div>
          </div>
        }>
          <DigitalTwinScene systemState={systemState} />
        </Suspense>
        
        {/* Status Panel */}
        {showControls && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="absolute bottom-4 right-4 glass-panel p-4 min-w-[200px]"
          >
            <h4 className="font-tech text-gray-400 text-xs mb-3">SYSTEM STATUS</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">Solar</span>
                <span className="text-yellow-400">{systemState.solarIrradiance} W/m²</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Turbidity</span>
                <span className={systemState.turbidity < 5 ? 'text-neon-green' : 'text-red-400'}>
                  {systemState.turbidity} NTU
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Pump Speed</span>
                <span className="text-neon-blue">{systemState.pumpSpeed}%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Flow Rate</span>
                <span className="text-neon-purple">{systemState.flowRate} L/s</span>
              </div>
            </div>
          </motion.div>
        )}
        
        {/* Legend */}
        {showControls && (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="absolute bottom-4 left-4 glass-panel p-4"
          >
            <h4 className="font-tech text-gray-400 text-xs mb-3">COMPONENTS</h4>
            <div className="space-y-2 text-xs">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-yellow-400 rounded"></div>
                <span className="text-gray-400">Solar Panel</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-neon-blue rounded"></div>
                <span className="text-gray-400">Pump Motor</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-cyan-400 rounded"></div>
                <span className="text-gray-400">MBR Tank</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-neon-green rounded"></div>
                <span className="text-gray-400">Flow Pipes</span>
              </div>
            </div>
          </motion.div>
        )}
      </div>
      
      {/* Info Panel - Hidden in fullscreen */}
      {!isFullscreen && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-panel p-5 border-l-4 border-neon-purple"
        >
          <h4 className="font-tech text-neon-purple mb-2">3D Digital Twin Features</h4>
          <ul className="text-gray-300 text-sm space-y-1">
            <li>• <strong>Solar Panel:</strong> Glows based on irradiance level</li>
            <li>• <strong>Pump Motor:</strong> Rotation speed reflects pump duty cycle</li>
            <li>• <strong>MBR Tank:</strong> Water color changes with turbidity (blue=clean, brown=dirty)</li>
            <li>• <strong>Flow Pipes:</strong> Animated particles show water movement</li>
            <li>• <strong>Controls:</strong> Orbit, zoom, and pan with mouse/touch</li>
          </ul>
        </motion.div>
      )}
    </div>
  );
}

export default DigitalTwin;
