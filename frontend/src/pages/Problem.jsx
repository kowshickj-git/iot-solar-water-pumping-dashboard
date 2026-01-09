/**
 * Problem Page
 * IEEE Mapping: Introduction
 * 
 * Content: Problem statement, motivation, existing limitations
 */

import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, XCircle, CheckCircle, ArrowRight } from 'lucide-react';

function Problem() {
  const existingProblems = [
    {
      title: 'Fixed-Parameter Operation',
      description: 'Traditional MBR systems operate with static parameters that cannot adapt to varying influent conditions.',
      impact: 'Inefficient treatment, inconsistent output quality'
    },
    {
      title: 'High Energy Consumption',
      description: 'Grid-dependent systems with constant power draw regardless of actual treatment requirements.',
      impact: '30-40% energy wastage during low-load periods'
    },
    {
      title: 'No Predictive Intelligence',
      description: 'Reactive control systems that respond after quality degradation occurs.',
      impact: 'Delayed response, quality fluctuations'
    },
    {
      title: 'Manual Monitoring Required',
      description: 'Lack of real-time IoT integration requires frequent manual intervention.',
      impact: 'High operational costs, human error risk'
    }
  ];
  
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-100">Problem & Motivation</h1>
        <p className="text-sm text-gray-500 mt-1">
          IEEE Section: I. Introduction • Why This Project Exists
        </p>
      </div>
      
      {/* Main Problem Statement */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-panel p-6 border-l-4 border-red-500"
      >
        <div className="flex items-start gap-4">
          <AlertTriangle className="w-8 h-8 text-red-500 flex-shrink-0" />
          <div>
            <h2 className="text-xl font-tech text-red-400">Core Problem</h2>
            <p className="text-gray-300 mt-2">
              Conventional wastewater treatment systems using Membrane Bioreactors (MBR) 
              operate with <span className="text-white font-semibold">fixed parameters</span> that 
              cannot adapt to varying influent conditions, leading to 
              <span className="text-red-400"> inefficient treatment</span>, 
              <span className="text-red-400"> excessive energy consumption</span>, and 
              <span className="text-red-400"> inconsistent output quality</span>.
            </p>
          </div>
        </div>
      </motion.div>
      
      {/* Existing Problems Grid */}
      <div>
        <h3 className="font-tech text-gray-300 mb-4 flex items-center gap-2">
          <XCircle className="w-5 h-5 text-red-500" />
          Limitations of Existing Systems
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {existingProblems.map((problem, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="glass-panel p-4 hover:border-red-500/30 transition-colors"
            >
              <h4 className="font-tech text-gray-200">{problem.title}</h4>
              <p className="text-sm text-gray-400 mt-2">{problem.description}</p>
              <div className="mt-3 pt-3 border-t border-cyber-border">
                <span className="text-xs text-red-400">Impact: {problem.impact}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      
      {/* Gap Analysis */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="glass-panel p-6"
      >
        <h3 className="font-tech text-gray-300 mb-4">Research Gap</h3>
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Current State */}
          <div className="flex-1 text-center p-4 bg-red-500/10 rounded-lg border border-red-500/30">
            <XCircle className="w-8 h-8 text-red-500 mx-auto mb-2" />
            <h4 className="font-tech text-red-400">Current Systems</h4>
            <ul className="text-sm text-gray-400 mt-2 space-y-1">
              <li>❌ No solar integration</li>
              <li>❌ No ML prediction</li>
              <li>❌ No meta-heuristic optimization</li>
              <li>❌ No digital twin visualization</li>
            </ul>
          </div>
          
          {/* Arrow */}
          <ArrowRight className="w-8 h-8 text-neon-blue hidden md:block" />
          
          {/* Proposed Solution */}
          <div className="flex-1 text-center p-4 bg-neon-green/10 rounded-lg border border-neon-green/30">
            <CheckCircle className="w-8 h-8 text-neon-green mx-auto mb-2" />
            <h4 className="font-tech text-neon-green">Proposed System</h4>
            <ul className="text-sm text-gray-400 mt-2 space-y-1">
              <li>✅ Solar-powered operation</li>
              <li>✅ ML-based prediction</li>
              <li>✅ GA-PSO hybrid optimization</li>
              <li>✅ 3D Digital Twin dashboard</li>
            </ul>
          </div>
        </div>
      </motion.div>
      
      {/* PICO - Problem */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="glass-panel p-5 border-l-4 border-neon-purple"
      >
        <div className="flex items-center gap-2 mb-3">
          <span className="px-2 py-1 bg-neon-purple/20 text-neon-purple text-xs rounded font-tech">
            PICO FRAMEWORK
          </span>
          <span className="text-xs text-gray-500">P = Problem</span>
        </div>
        <p className="text-gray-300 text-sm">
          <span className="text-white font-semibold">Measurable representation:</span> High variance 
          in influent turbidity, static control parameters, energy consumption spikes, 
          and treatment instability metrics quantify the problem computationally.
        </p>
      </motion.div>
    </div>
  );
}

export default Problem;
