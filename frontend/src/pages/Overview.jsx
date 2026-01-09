/**
 * Overview Page
 * IEEE Mapping: Abstract + Introduction
 * 
 * Content: Project summary, problem → solution → outcome
 */

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Droplets, 
  Sun, 
  Cpu, 
  TrendingUp,
  Zap,
  Activity
} from 'lucide-react';
import DigitalTwinScene from '../components/3d/DigitalTwinScene';

// KPI Card Component
function KPICard({ icon: Icon, label, value, unit, status, trend }) {
  const statusColors = {
    excellent: 'text-neon-green border-neon-green/30 bg-neon-green/10',
    good: 'text-neon-blue border-neon-blue/30 bg-neon-blue/10',
    warning: 'text-yellow-400 border-yellow-400/30 bg-yellow-400/10',
  };
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`glass-panel p-4 ${statusColors[status]}`}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs text-gray-400 uppercase tracking-wider">{label}</p>
          <p className="text-2xl font-bold font-tech mt-1">
            {value}<span className="text-sm ml-1">{unit}</span>
          </p>
        </div>
        <Icon className="w-6 h-6 opacity-60" />
      </div>
      {trend && (
        <div className="mt-2 text-xs flex items-center gap-1">
          <TrendingUp className="w-3 h-3" />
          <span>{trend}</span>
        </div>
      )}
    </motion.div>
  );
}

function Overview() {
  const [systemState, setSystemState] = useState(null);
  
  // Simulated data (would come from API)
  useEffect(() => {
    setSystemState({
      solar_panel: { power_output: 120, efficiency: 18 },
      pump: { is_running: true, speed: 0.7 },
      mbr_tank: { water_level: 0.65, turbidity: 35 },
      flow_path: { direction: 'NORMAL' }
    });
  }, []);
  
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-100">Project Overview</h1>
        <p className="text-sm text-gray-500 mt-1">
          IEEE Section: Abstract • System Summary
        </p>
      </div>
      
      {/* Problem → Solution → Outcome */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-panel p-5 border-l-4 border-red-500/50"
        >
          <h3 className="font-tech text-red-400 uppercase text-sm tracking-wider">Problem</h3>
          <p className="text-gray-300 mt-2 text-sm">
            Low wastewater treatment efficiency under fixed-parameter MBR operation 
            with high energy consumption and inconsistent output quality.
          </p>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-panel p-5 border-l-4 border-neon-blue/50"
        >
          <h3 className="font-tech text-neon-blue uppercase text-sm tracking-wider">Solution</h3>
          <p className="text-gray-300 mt-2 text-sm">
            ML-guided GA-PSO hybrid optimization with solar power integration 
            and real-time IoT monitoring for adaptive control.
          </p>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-panel p-5 border-l-4 border-neon-green/50"
        >
          <h3 className="font-tech text-neon-green uppercase text-sm tracking-wider">Outcome</h3>
          <p className="text-gray-300 mt-2 text-sm">
            89% turbidity reduction, 39% energy savings, stable autonomous 
            operation with real-time digital twin visualization.
          </p>
        </motion.div>
      </div>
      
      {/* KPI Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <KPICard
          icon={Droplets}
          label="Turbidity Reduction"
          value="89.7"
          unit="%"
          status="excellent"
          trend="+12.3% vs baseline"
        />
        <KPICard
          icon={Zap}
          label="Energy Savings"
          value="39.2"
          unit="%"
          status="excellent"
          trend="vs fixed-param"
        />
        <KPICard
          icon={Activity}
          label="System Uptime"
          value="98.5"
          unit="%"
          status="excellent"
          trend="+5.2% improvement"
        />
        <KPICard
          icon={Sun}
          label="Solar Efficiency"
          value="18.5"
          unit="%"
          status="good"
        />
      </div>
      
      {/* 3D Digital Twin Preview */}
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.4 }}
        className="glass-panel p-4"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-tech text-gray-200">Digital Twin Preview</h3>
          <span className="text-xs text-neon-green flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-neon-green animate-pulse"></span>
            LIVE
          </span>
        </div>
        <div className="h-[400px] rounded-lg overflow-hidden">
          <DigitalTwinScene systemState={systemState} />
        </div>
      </motion.div>
      
      {/* Novelty Points */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="glass-panel p-5"
      >
        <h3 className="font-tech text-gray-200 mb-4">Key Innovations</h3>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {[
            { icon: Sun, label: 'Solar-Powered' },
            { icon: Cpu, label: 'ML Prediction' },
            { icon: Activity, label: 'GA-PSO Hybrid' },
            { icon: Droplets, label: 'IoT Monitoring' },
            { icon: TrendingUp, label: 'Digital Twin' },
          ].map((item, index) => (
            <div 
              key={index}
              className="flex flex-col items-center p-3 rounded-lg bg-cyber-darker/50 border border-cyber-border"
            >
              <item.icon className="w-6 h-6 text-neon-blue mb-2" />
              <span className="text-xs text-gray-400 text-center">{item.label}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

export default Overview;
