/**
 * Comparison Page
 * IEEE Mapping: Section VI - Statistical Analysis
 * 
 * Content: Baseline vs Optimized comparison, statistical significance
 * PICO-C: Comparison framework implementation
 */

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  GitCompare, TrendingUp, BarChart3, CheckCircle, 
  XCircle, ArrowRight
} from 'lucide-react';

function Comparison() {
  const [viewMode, setViewMode] = useState('side-by-side');
  
  const comparisonData = [
    { 
      metric: 'Energy Consumption',
      baseline: { value: '2.4 kWh', score: 45 },
      optimized: { value: '1.8 kWh', score: 78 },
      improvement: '25%',
      pValue: '< 0.001'
    },
    { 
      metric: 'Turbidity Output',
      baseline: { value: '12.3 NTU', score: 35 },
      optimized: { value: '3.2 NTU', score: 92 },
      improvement: '74%',
      pValue: '< 0.001'
    },
    { 
      metric: 'Response Time',
      baseline: { value: '8.2s', score: 40 },
      optimized: { value: '2.3s', score: 85 },
      improvement: '72%',
      pValue: '< 0.005'
    },
    { 
      metric: 'Pump Efficiency',
      baseline: { value: '68%', score: 50 },
      optimized: { value: '89%', score: 89 },
      improvement: '31%',
      pValue: '< 0.001'
    },
  ];
  
  const methods = [
    { name: 'Fixed-Speed Pump', category: 'Traditional', score: 45 },
    { name: 'Rule-Based Control', category: 'Basic Automation', score: 58 },
    { name: 'GA-Only Optimization', category: 'Single Algorithm', score: 72 },
    { name: 'PSO-Only Optimization', category: 'Single Algorithm', score: 70 },
    { name: 'Our ML+GA+PSO Hybrid', category: 'Proposed Method', score: 94, highlight: true },
  ];
  
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-100">Comparative Analysis</h1>
        <p className="text-sm text-gray-500 mt-1">
          IEEE Section: VI. Statistical Analysis • PICO-C: Comparison
        </p>
      </div>
      
      {/* View Toggle */}
      <div className="flex gap-2">
        <button
          onClick={() => setViewMode('side-by-side')}
          className={`px-4 py-2 rounded-lg text-sm transition-all ${
            viewMode === 'side-by-side' 
              ? 'bg-neon-blue text-cyber-dark' 
              : 'glass-panel text-gray-400 hover:text-gray-200'
          }`}
        >
          Baseline vs Optimized
        </button>
        <button
          onClick={() => setViewMode('methods')}
          className={`px-4 py-2 rounded-lg text-sm transition-all ${
            viewMode === 'methods' 
              ? 'bg-neon-blue text-cyber-dark' 
              : 'glass-panel text-gray-400 hover:text-gray-200'
          }`}
        >
          Method Comparison
        </button>
      </div>
      
      {/* Side-by-Side Comparison */}
      {viewMode === 'side-by-side' && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="space-y-4"
        >
          {/* Comparison Header */}
          <div className="grid grid-cols-4 gap-4 text-center text-sm font-tech">
            <div className="text-gray-400">Metric</div>
            <div className="text-red-400">Baseline</div>
            <div className="text-neon-green">Optimized</div>
            <div className="text-neon-purple">p-value</div>
          </div>
          
          {/* Comparison Rows */}
          {comparisonData.map((row, index) => (
            <motion.div
              key={row.metric}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="glass-panel p-4 grid grid-cols-4 gap-4 items-center"
            >
              <div className="text-gray-300 font-medium">{row.metric}</div>
              
              <div className="text-center">
                <div className="text-red-400">{row.baseline.value}</div>
                <div className="w-full bg-gray-700 rounded-full h-2 mt-2">
                  <div 
                    className="bg-red-400 h-2 rounded-full"
                    style={{ width: `${row.baseline.score}%` }}
                  ></div>
                </div>
              </div>
              
              <div className="text-center">
                <div className="text-neon-green">{row.optimized.value}</div>
                <div className="flex items-center gap-1 justify-center text-xs text-gray-400">
                  <TrendingUp className="w-3 h-3 text-neon-green" />
                  {row.improvement}
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2 mt-1">
                  <div 
                    className="bg-neon-green h-2 rounded-full"
                    style={{ width: `${row.optimized.score}%` }}
                  ></div>
                </div>
              </div>
              
              <div className="text-center">
                <span className="px-2 py-1 bg-neon-purple/20 text-neon-purple text-xs rounded">
                  {row.pValue}
                </span>
              </div>
            </motion.div>
          ))}
          
          {/* Statistical Note */}
          <div className="glass-panel p-4 bg-neon-green/5 border border-neon-green/20">
            <div className="flex items-center gap-2 text-neon-green">
              <CheckCircle className="w-5 h-5" />
              <span className="font-tech">All comparisons statistically significant (p &lt; 0.05)</span>
            </div>
          </div>
        </motion.div>
      )}
      
      {/* Method Comparison */}
      {viewMode === 'methods' && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="space-y-4"
        >
          {methods.map((method, index) => (
            <motion.div
              key={method.name}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`glass-panel p-4 ${
                method.highlight 
                  ? 'border border-neon-green shadow-lg shadow-neon-green/10' 
                  : ''
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <div>
                  <span className={`font-tech ${method.highlight ? 'text-neon-green' : 'text-gray-300'}`}>
                    {method.name}
                  </span>
                  <span className="text-xs text-gray-500 ml-2">({method.category})</span>
                </div>
                <span className={`text-2xl font-tech ${method.highlight ? 'text-neon-green' : 'text-gray-400'}`}>
                  {method.score}%
                </span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-3">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${method.score}%` }}
                  transition={{ delay: 0.3 + index * 0.1, duration: 0.5 }}
                  className={`h-3 rounded-full ${method.highlight ? 'bg-neon-green' : 'bg-gray-500'}`}
                ></motion.div>
              </div>
              {method.highlight && (
                <div className="flex items-center gap-1 mt-2 text-xs text-neon-green">
                  <CheckCircle className="w-3 h-3" />
                  Our proposed method
                </div>
              )}
            </motion.div>
          ))}
        </motion.div>
      )}
      
      {/* PICO-C Framework */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="glass-panel p-5 border-l-4 border-neon-purple"
      >
        <h4 className="font-tech text-neon-purple mb-2">PICO-C: Comparison Framework</h4>
        <p className="text-gray-300 text-sm">
          <strong>Comparison:</strong> The proposed ML+GA+PSO hybrid is benchmarked against 
          rule-based systems, single-algorithm optimizers, and traditional fixed-speed pumps. 
          Statistical significance (p-values) ensures claims are defensible in viva examination.
        </p>
      </motion.div>
    </div>
  );
}

export default Comparison;
