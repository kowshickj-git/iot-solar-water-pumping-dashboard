/**
 * Results Page
 * IEEE Mapping: Section VII - Results
 * 
 * Content: KPI analytics, performance metrics, visualizations
 */

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Activity, TrendingUp, TrendingDown, Zap, Droplets, 
  CheckCircle, Target, Award
} from 'lucide-react';

function Results() {
  const [selectedMetric, setSelectedMetric] = useState('efficiency');
  
  // Sample KPI data (placeholder)
  const kpis = [
    { 
      id: 'efficiency', 
      label: 'System Efficiency', 
      value: '94.2%', 
      trend: '+12.3%',
      icon: Zap, 
      color: 'neon-blue',
      baseline: '81.9%'
    },
    { 
      id: 'turbidity', 
      label: 'Turbidity Reduction', 
      value: '89.7%', 
      trend: '+15.2%',
      icon: Droplets, 
      color: 'neon-green',
      baseline: '74.5%'
    },
    { 
      id: 'energy', 
      label: 'Energy Savings', 
      value: '23.4%', 
      trend: '+8.7%',
      icon: TrendingDown, 
      color: 'yellow-400',
      baseline: '14.7%'
    },
    { 
      id: 'convergence', 
      label: 'Convergence Time', 
      value: '2.3s', 
      trend: '-41%',
      icon: Target, 
      color: 'neon-purple',
      baseline: '3.9s'
    },
  ];
  
  const achievements = [
    { label: 'Maintained turbidity < 5 NTU threshold', status: 'achieved' },
    { label: 'Energy optimization > 20% improvement', status: 'achieved' },
    { label: 'Real-time convergence < 3 seconds', status: 'achieved' },
    { label: 'System uptime > 99.5%', status: 'achieved' },
  ];
  
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-100">Results & Analytics</h1>
        <p className="text-sm text-gray-500 mt-1">
          IEEE Section: VII. Results • PICO-O: Outcome Validation
        </p>
      </div>
      
      {/* KPI Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi, index) => (
          <motion.div
            key={kpi.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            onClick={() => setSelectedMetric(kpi.id)}
            className={`glass-panel p-4 cursor-pointer transition-all ${
              selectedMetric === kpi.id 
                ? `border border-${kpi.color} shadow-lg shadow-${kpi.color}/20` 
                : 'hover:border-gray-600'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <kpi.icon className={`w-5 h-5 text-${kpi.color}`} />
              <span className="text-xs text-neon-green">{kpi.trend}</span>
            </div>
            <div className={`text-2xl font-tech text-${kpi.color}`}>{kpi.value}</div>
            <div className="text-xs text-gray-400 mt-1">{kpi.label}</div>
            <div className="text-xs text-gray-500 mt-1">Baseline: {kpi.baseline}</div>
          </motion.div>
        ))}
      </div>
      
      {/* Chart Placeholder */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="glass-panel p-6"
      >
        <h3 className="font-tech text-gray-300 mb-4">Performance Timeline</h3>
        <div className="h-64 flex items-center justify-center border border-dashed border-gray-700 rounded-lg">
          <div className="text-center text-gray-500">
            <Activity className="w-12 h-12 mx-auto mb-2 opacity-50" />
            <p>Time-series chart placeholder</p>
            <p className="text-xs mt-1">Connect to backend for live data via /api/metrics/history</p>
          </div>
        </div>
        <div className="flex gap-4 mt-4 text-xs text-gray-500">
          <span className="flex items-center gap-1">
            <div className="w-3 h-3 rounded bg-neon-blue"></div> Efficiency
          </span>
          <span className="flex items-center gap-1">
            <div className="w-3 h-3 rounded bg-neon-green"></div> Turbidity
          </span>
          <span className="flex items-center gap-1">
            <div className="w-3 h-3 rounded bg-yellow-400"></div> Energy
          </span>
        </div>
      </motion.div>
      
      {/* Achievement Checklist */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="glass-panel p-6"
      >
        <div className="flex items-center gap-2 mb-4">
          <Award className="w-5 h-5 text-yellow-400" />
          <h3 className="font-tech text-gray-300">Research Objectives Achieved</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {achievements.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 + index * 0.1 }}
              className="flex items-center gap-3 p-3 bg-cyber-darker rounded-lg"
            >
              <CheckCircle className="w-5 h-5 text-neon-green flex-shrink-0" />
              <span className="text-sm text-gray-300">{item.label}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>
      
      {/* IEEE Mapping */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="glass-panel p-5 border-l-4 border-neon-purple"
      >
        <h4 className="font-tech text-neon-purple mb-2">PICO-O Framework</h4>
        <p className="text-gray-300 text-sm">
          <strong>Outcome:</strong> Quantifiable improvements demonstrating the intervention's effectiveness. 
          The KPIs above directly map to IEEE Section VII tables and figures, enabling 
          examiners to trace claims to measurable data.
        </p>
      </motion.div>
    </div>
  );
}

export default Results;
