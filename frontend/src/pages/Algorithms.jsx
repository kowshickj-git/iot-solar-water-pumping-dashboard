/**
 * Algorithms Page
 * IEEE Mapping: Proposed Method - ML + GA + PSO
 * 
 * Content: Algorithm explanation, pipeline visualization
 */

import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Dna, Atom, ArrowDown, ChevronRight } from 'lucide-react';

function Algorithms() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-100">Algorithm Intelligence</h1>
        <p className="text-sm text-gray-500 mt-1">
          IEEE Section: Proposed Method • ML + GA + PSO Pipeline
        </p>
      </div>
      
      {/* Pipeline Summary */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-panel p-6"
      >
        <h3 className="font-tech text-gray-300 mb-4">Intelligence Pipeline</h3>
        <div className="text-center p-4 bg-cyber-darker rounded-lg font-mono">
          <span className="text-neon-blue">ML Predicts</span>
          <span className="text-gray-500"> → </span>
          <span className="text-neon-green">GA Explores</span>
          <span className="text-gray-500"> → </span>
          <span className="text-yellow-400">PSO Refines</span>
          <span className="text-gray-500"> → </span>
          <span className="text-neon-purple">Controller Acts</span>
        </div>
      </motion.div>
      
      {/* Algorithm Cards */}
      <div className="space-y-4">
        {/* ML Layer */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-panel p-6 border-l-4 border-neon-blue"
        >
          <div className="flex items-start gap-4">
            <div className="p-3 bg-neon-blue/10 rounded-lg">
              <Brain className="w-8 h-8 text-neon-blue" />
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-tech text-neon-blue">Machine Learning Layer</h3>
              <p className="text-gray-400 mt-2">Enables anticipatory control through short-term prediction.</p>
              
              <div className="grid grid-cols-2 gap-4 mt-4">
                <div>
                  <h5 className="text-sm text-gray-300 mb-2">Purpose</h5>
                  <ul className="text-sm text-gray-400 space-y-1">
                    <li>• Predict turbidity trends</li>
                    <li>• Forecast energy demand</li>
                    <li>• Enable proactive control</li>
                  </ul>
                </div>
                <div>
                  <h5 className="text-sm text-gray-300 mb-2">3D Visualization</h5>
                  <ul className="text-sm text-gray-400 space-y-1">
                    <li>• Prediction horizon overlay</li>
                    <li>• Future-state glow</li>
                    <li>• Confidence gradient</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
        
        <div className="flex justify-center">
          <ArrowDown className="w-6 h-6 text-gray-500" />
        </div>
        
        {/* GA Layer */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-panel p-6 border-l-4 border-neon-green"
        >
          <div className="flex items-start gap-4">
            <div className="p-3 bg-neon-green/10 rounded-lg">
              <Dna className="w-8 h-8 text-neon-green" />
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-tech text-neon-green">Genetic Algorithm (GA)</h3>
              <p className="text-gray-400 mt-2">Global exploration to avoid local minima.</p>
              
              <div className="grid grid-cols-2 gap-4 mt-4">
                <div>
                  <h5 className="text-sm text-gray-300 mb-2">Operations</h5>
                  <ul className="text-sm text-gray-400 space-y-1">
                    <li>• Population initialization</li>
                    <li>• Fitness evaluation</li>
                    <li>• Selection & crossover</li>
                    <li>• Mutation with elitism</li>
                  </ul>
                </div>
                <div>
                  <h5 className="text-sm text-gray-300 mb-2">3D Visualization</h5>
                  <ul className="text-sm text-gray-400 space-y-1">
                    <li>• Multiple solution paths</li>
                    <li>• Exploration animation</li>
                    <li>• Gradual convergence</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
        
        <div className="flex justify-center">
          <ArrowDown className="w-6 h-6 text-gray-500" />
        </div>
        
        {/* PSO Layer */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-panel p-6 border-l-4 border-yellow-400"
        >
          <div className="flex items-start gap-4">
            <div className="p-3 bg-yellow-400/10 rounded-lg">
              <Atom className="w-8 h-8 text-yellow-400" />
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-tech text-yellow-400">Particle Swarm Optimization (PSO)</h3>
              <p className="text-gray-400 mt-2">Fine-tuned convergence after GA exploration.</p>
              
              <div className="grid grid-cols-2 gap-4 mt-4">
                <div>
                  <h5 className="text-sm text-gray-300 mb-2">Operations</h5>
                  <ul className="text-sm text-gray-400 space-y-1">
                    <li>• Velocity update</li>
                    <li>• Position optimization</li>
                    <li>• Personal best tracking</li>
                    <li>• Global best convergence</li>
                  </ul>
                </div>
                <div>
                  <h5 className="text-sm text-gray-300 mb-2">3D Visualization</h5>
                  <ul className="text-sm text-gray-400 space-y-1">
                    <li>• Flow vectors aligning</li>
                    <li>• Motion smoothing</li>
                    <li>• Energy pulse reduction</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
      
      {/* Examiner Defense */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="glass-panel p-5 border-l-4 border-neon-purple"
      >
        <h4 className="font-tech text-neon-purple mb-2">Examiner Defense Statement</h4>
        <p className="text-gray-300 text-sm">
          "The hybrid approach combines global exploration (GA) with local refinement (PSO), 
          guided by ML prediction for anticipatory control. GA avoids local minima while PSO 
          ensures stable real-time convergence."
        </p>
      </motion.div>
    </div>
  );
}

export default Algorithms;
