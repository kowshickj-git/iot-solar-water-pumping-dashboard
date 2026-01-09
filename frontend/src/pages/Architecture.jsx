/**
 * Architecture Page
 * IEEE Mapping: III. Proposed Method
 * 
 * Content: System architecture, component diagram, data flow
 */

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Sun, 
  Cpu, 
  Droplets, 
  Radio, 
  Server,
  ArrowRight,
  Zap
} from 'lucide-react';

const components = [
  {
    id: 'solar',
    name: 'Solar Panel Array',
    type: 'POWER_SOURCE',
    icon: Sun,
    color: 'text-yellow-400',
    bgColor: 'bg-yellow-400/10',
    borderColor: 'border-yellow-400/30',
    specs: {
      capacity: '200W',
      voltage: '24V DC',
      efficiency: '18-20%'
    },
    description: 'Photovoltaic panels for renewable energy generation with MPPT optimization.'
  },
  {
    id: 'controller',
    name: 'Intelligence Controller',
    type: 'PROCESSING',
    icon: Cpu,
    color: 'text-neon-blue',
    bgColor: 'bg-neon-blue/10',
    borderColor: 'border-neon-blue/30',
    specs: {
      platform: 'Python/FastAPI',
      algorithms: 'ML + GA + PSO'
    },
    description: 'Central processing unit running ML prediction and GA-PSO optimization algorithms.'
  },
  {
    id: 'pump',
    name: 'DC Water Pump',
    type: 'ACTUATOR',
    icon: Zap,
    color: 'text-neon-green',
    bgColor: 'bg-neon-green/10',
    borderColor: 'border-neon-green/30',
    specs: {
      power: '100W',
      flowRate: '50 L/min max',
      head: '10m'
    },
    description: 'Variable speed DC pump for controlled water circulation through the MBR system.'
  },
  {
    id: 'mbr',
    name: 'MBR Treatment Tank',
    type: 'TREATMENT',
    icon: Droplets,
    color: 'text-cyan-400',
    bgColor: 'bg-cyan-400/10',
    borderColor: 'border-cyan-400/30',
    specs: {
      capacity: '500L',
      membrane: 'Hollow fiber',
      poreSize: '0.1 micron'
    },
    description: 'Membrane Bioreactor for biological wastewater treatment with ultrafiltration.'
  },
  {
    id: 'sensors',
    name: 'IoT Sensor Network',
    type: 'SENSING',
    icon: Radio,
    color: 'text-purple-400',
    bgColor: 'bg-purple-400/10',
    borderColor: 'border-purple-400/30',
    specs: {
      sensors: 'Turbidity, Level, pH, Flow',
      protocol: 'MQTT/HTTP',
      rate: '1 sample/sec'
    },
    description: 'Multi-parameter sensor array for real-time water quality and system monitoring.'
  },
  {
    id: 'cloud',
    name: 'Digital Twin Backend',
    type: 'DATA',
    icon: Server,
    color: 'text-pink-400',
    bgColor: 'bg-pink-400/10',
    borderColor: 'border-pink-400/30',
    specs: {
      api: 'REST/JSON',
      visualization: '3D WebGL'
    },
    description: 'Backend service providing real-time data for 3D digital twin visualization.'
  }
];

function Architecture() {
  const [selectedComponent, setSelectedComponent] = useState(null);
  
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-100">System Architecture</h1>
        <p className="text-sm text-gray-500 mt-1">
          IEEE Section: III. Proposed Method • Component Diagram
        </p>
      </div>
      
      {/* Architecture Flow */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-panel p-6"
      >
        <h3 className="font-tech text-gray-300 mb-6">System Data Flow</h3>
        
        <div className="flex flex-wrap items-center justify-center gap-2 md:gap-4">
          {['Solar', 'Controller', 'Pump', 'MBR', 'Sensors', 'Cloud'].map((item, index) => (
            <React.Fragment key={item}>
              <div className="px-4 py-2 bg-cyber-darker rounded-lg border border-cyber-border text-center">
                <span className="text-sm text-gray-300">{item}</span>
              </div>
              {index < 5 && (
                <ArrowRight className="w-4 h-4 text-neon-blue hidden md:block" />
              )}
            </React.Fragment>
          ))}
        </div>
        
        <div className="mt-4 text-center text-xs text-gray-500">
          Power Flow + Data Flow + Control Flow
        </div>
      </motion.div>
      
      {/* Component Grid */}
      <div>
        <h3 className="font-tech text-gray-300 mb-4">System Components</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {components.map((component, index) => (
            <motion.div
              key={component.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => setSelectedComponent(component)}
              className={`glass-panel p-4 cursor-pointer transition-all hover:scale-[1.02] 
                         ${selectedComponent?.id === component.id ? component.borderColor : ''}`}
            >
              <div className="flex items-start gap-3">
                <div className={`p-2 rounded-lg ${component.bgColor}`}>
                  <component.icon className={`w-6 h-6 ${component.color}`} />
                </div>
                <div className="flex-1">
                  <h4 className="font-tech text-gray-200">{component.name}</h4>
                  <span className={`text-xs ${component.color}`}>{component.type}</span>
                </div>
              </div>
              
              <p className="text-sm text-gray-400 mt-3">{component.description}</p>
              
              <div className="mt-3 pt-3 border-t border-cyber-border">
                <div className="grid grid-cols-2 gap-2 text-xs">
                  {Object.entries(component.specs).slice(0, 2).map(([key, value]) => (
                    <div key={key}>
                      <span className="text-gray-500">{key}: </span>
                      <span className="text-gray-300">{value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      
      {/* Selected Component Details */}
      {selectedComponent && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className={`glass-panel p-6 border-l-4 ${selectedComponent.borderColor}`}
        >
          <div className="flex items-center gap-3 mb-4">
            <selectedComponent.icon className={`w-8 h-8 ${selectedComponent.color}`} />
            <div>
              <h3 className="font-tech text-gray-200 text-lg">{selectedComponent.name}</h3>
              <span className={`text-sm ${selectedComponent.color}`}>{selectedComponent.type}</span>
            </div>
          </div>
          
          <p className="text-gray-400">{selectedComponent.description}</p>
          
          <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4">
            {Object.entries(selectedComponent.specs).map(([key, value]) => (
              <div key={key} className="bg-cyber-darker p-3 rounded-lg">
                <span className="text-xs text-gray-500 uppercase">{key}</span>
                <p className="text-gray-200 mt-1">{value}</p>
              </div>
            ))}
          </div>
        </motion.div>
      )}
      
      {/* IEEE Alignment Note */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="glass-panel p-4 border-l-4 border-neon-purple"
      >
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 bg-neon-purple/20 text-neon-purple text-xs rounded font-tech">
            IEEE TRACEABILITY
          </span>
        </div>
        <p className="text-sm text-gray-400 mt-2">
          This architecture directly maps to <strong className="text-gray-200">Section III: Proposed Method</strong> and 
          <strong className="text-gray-200"> Section V: Hardware Description</strong> of the IEEE paper. 
          Each component is justified in the paper's system design.
        </p>
      </motion.div>
    </div>
  );
}

export default Architecture;
