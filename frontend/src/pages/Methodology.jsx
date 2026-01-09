/**
 * Methodology Page
 * IEEE Mapping: IV. Working Principle
 * 
 * Content: Step-by-step process, closed-loop control
 */

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Radio, 
  Filter, 
  Brain, 
  Dna, 
  Atom,
  Settings,
  PlayCircle,
  RefreshCw,
  ChevronRight
} from 'lucide-react';

const methodologySteps = [
  {
    step: 1,
    name: 'Data Acquisition',
    icon: Radio,
    color: 'text-purple-400',
    description: 'Sensors collect real-time water quality and system parameters.',
    ieee: 'Working - Sensing',
    details: ['Turbidity measurement', 'Water level detection', 'Voltage/current monitoring', 'Flow rate sensing']
  },
  {
    step: 2,
    name: 'Signal Preprocessing',
    icon: Filter,
    color: 'text-blue-400',
    description: 'Noise filtering, normalization, and feature extraction.',
    ieee: 'Working - Signal Conditioning',
    details: ['Moving average filter', 'Min-max normalization', 'Anomaly detection', 'Feature engineering']
  },
  {
    step: 3,
    name: 'ML Prediction',
    icon: Brain,
    color: 'text-cyan-400',
    description: 'Predict short-term turbidity and energy demand.',
    ieee: 'Proposed Method - ML Layer',
    details: ['Turbidity trend prediction', 'Energy demand forecast', '5-minute horizon', 'Confidence estimation']
  },
  {
    step: 4,
    name: 'GA Optimization',
    icon: Dna,
    color: 'text-green-400',
    description: 'Explore solution space for optimal control parameters.',
    ieee: 'Proposed Method - GA',
    details: ['Population initialization', 'Fitness evaluation', 'Selection & crossover', 'Mutation & elitism']
  },
  {
    step: 5,
    name: 'PSO Refinement',
    icon: Atom,
    color: 'text-yellow-400',
    description: 'Fine-tune parameters for stable convergence.',
    ieee: 'Proposed Method - PSO',
    details: ['Swarm initialization', 'Velocity update', 'Position optimization', 'Global best tracking']
  },
  {
    step: 6,
    name: 'Control Decision',
    icon: Settings,
    color: 'text-orange-400',
    description: 'Generate pump speed, aeration, and flow control signals.',
    ieee: 'Working - Control Logic',
    details: ['Pump ON/OFF decision', 'Speed modulation', 'Aeration control', 'Safety constraints']
  },
  {
    step: 7,
    name: 'Actuation',
    icon: PlayCircle,
    color: 'text-red-400',
    description: 'Execute control commands on pump and aeration system.',
    ieee: 'Working - Actuation',
    details: ['PWM signal generation', 'Motor drive control', 'Valve actuation', 'Real-time response']
  },
  {
    step: 8,
    name: 'Feedback Loop',
    icon: RefreshCw,
    color: 'text-neon-green',
    description: 'Continuous monitoring and closed-loop adaptation.',
    ieee: 'Working - Closed Loop',
    details: ['State verification', 'Error calculation', 'Adaptive correction', 'Cycle repeat']
  }
];

function Methodology() {
  const [activeStep, setActiveStep] = useState(1);
  
  const currentStep = methodologySteps.find(s => s.step === activeStep);
  
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-100">Methodology</h1>
        <p className="text-sm text-gray-500 mt-1">
          IEEE Section: IV. Working Principle • Step-by-Step Process
        </p>
      </div>
      
      {/* Process Flow */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-panel p-6"
      >
        <h3 className="font-tech text-gray-300 mb-6">Processing Pipeline</h3>
        
        {/* Step Navigation */}
        <div className="flex flex-wrap gap-2 mb-6">
          {methodologySteps.map((step) => (
            <button
              key={step.step}
              onClick={() => setActiveStep(step.step)}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all
                         ${activeStep === step.step 
                           ? 'bg-neon-blue/20 border border-neon-blue/50 text-neon-blue' 
                           : 'bg-cyber-darker border border-cyber-border text-gray-400 hover:text-gray-200'}`}
            >
              <step.icon className="w-4 h-4" />
              <span className="text-sm">{step.step}</span>
            </button>
          ))}
        </div>
        
        {/* Active Step Detail */}
        {currentStep && (
          <motion.div
            key={currentStep.step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col md:flex-row gap-6"
          >
            {/* Step Info */}
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-4">
                <div className={`p-3 rounded-lg bg-cyber-darker ${currentStep.color}`}>
                  <currentStep.icon className="w-8 h-8" />
                </div>
                <div>
                  <span className="text-xs text-gray-500">Step {currentStep.step}</span>
                  <h4 className="text-xl font-tech text-gray-200">{currentStep.name}</h4>
                </div>
              </div>
              
              <p className="text-gray-400">{currentStep.description}</p>
              
              <div className="mt-4 p-3 bg-cyber-darker rounded-lg">
                <span className="text-xs text-neon-purple">IEEE Section: </span>
                <span className="text-sm text-gray-300">{currentStep.ieee}</span>
              </div>
            </div>
            
            {/* Step Details */}
            <div className="flex-1">
              <h5 className="text-sm text-gray-400 mb-3">Key Operations:</h5>
              <ul className="space-y-2">
                {currentStep.details.map((detail, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-2 text-gray-300"
                  >
                    <ChevronRight className="w-4 h-4 text-neon-blue" />
                    {detail}
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </motion.div>
      
      {/* Control Equation */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="glass-panel p-6"
      >
        <h3 className="font-tech text-gray-300 mb-4">Control Equation</h3>
        
        <div className="bg-cyber-darker p-4 rounded-lg font-mono text-center">
          <span className="text-neon-blue">u(t)</span>
          <span className="text-gray-400"> = </span>
          <span className="text-yellow-400">K<sub>p</sub></span>
          <span className="text-gray-400"> × </span>
          <span className="text-gray-300">e(t)</span>
          <span className="text-gray-400"> + </span>
          <span className="text-yellow-400">K<sub>i</sub></span>
          <span className="text-gray-400"> × </span>
          <span className="text-gray-300">∫e(t)dt</span>
          <span className="text-gray-400"> + </span>
          <span className="text-neon-green">K<sub>opt</sub></span>
          <span className="text-gray-400"> × </span>
          <span className="text-neon-green">Δ<sub>GA-PSO</sub></span>
        </div>
        
        <p className="text-sm text-gray-500 mt-4 text-center">
          Where K<sub>opt</sub> × Δ<sub>GA-PSO</sub> represents the optimization correction term
        </p>
      </motion.div>
      
      {/* Closed Loop Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="glass-panel p-4 border-l-4 border-neon-green"
      >
        <div className="flex items-center gap-3">
          <RefreshCw className="w-6 h-6 text-neon-green animate-spin" style={{ animationDuration: '3s' }} />
          <div>
            <h4 className="font-tech text-neon-green">Closed-Loop Control</h4>
            <p className="text-sm text-gray-400">
              The system operates in continuous feedback mode, ensuring adaptive response to changing conditions.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default Methodology;
