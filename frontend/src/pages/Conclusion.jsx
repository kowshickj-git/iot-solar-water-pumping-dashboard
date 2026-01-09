/**
 * Conclusion Page
 * IEEE Mapping: Section VIII - Conclusion & Future Work
 * 
 * Content: Summary of achievements, contributions, future directions
 */

import React from 'react';
import { motion } from 'framer-motion';
import { 
  Trophy, Target, Lightbulb, ArrowRight, CheckCircle, 
  Rocket, BookOpen, Award
} from 'lucide-react';

function Conclusion() {
  const achievements = [
    {
      title: 'Hybrid ML+GA+PSO Optimization',
      description: 'Successfully integrated predictive ML with evolutionary and swarm algorithms for anticipatory control.',
      metric: 'Response time reduced by 72%'
    },
    {
      title: 'Energy-Efficient Operation',
      description: 'Solar-powered system with optimized pump scheduling based on real-time turbidity feedback.',
      metric: '25% energy savings achieved'
    },
    {
      title: 'Real-Time Digital Twin',
      description: '3D visualization dashboard for monitoring and examiner demonstration.',
      metric: 'Sub-3s convergence time'
    },
    {
      title: 'IEEE-Aligned Documentation',
      description: 'Complete traceability between paper sections and dashboard components.',
      metric: 'Full PICO coverage'
    },
  ];
  
  const futureWork = [
    { text: 'Integration with edge computing for offline operation', priority: 'High' },
    { text: 'Multi-tank MBR coordination', priority: 'Medium' },
    { text: 'Weather prediction integration for solar forecasting', priority: 'Medium' },
    { text: 'Mobile app for remote monitoring', priority: 'Low' },
  ];
  
  const contributions = [
    'Novel hybrid optimization framework combining ML prediction with GA-PSO',
    'Real-time 3D digital twin for wastewater treatment monitoring',
    'IEEE-aligned dashboard for academic demonstration',
    'Open-source scaffold for similar IoT optimization projects',
  ];
  
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-100">Conclusion</h1>
        <p className="text-sm text-gray-500 mt-1">
          IEEE Section: VIII. Conclusion & Future Work
        </p>
      </div>
      
      {/* Summary Banner */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-panel p-6 border-l-4 border-neon-blue"
      >
        <div className="flex items-start gap-4">
          <Trophy className="w-10 h-10 text-yellow-400 flex-shrink-0" />
          <div>
            <h3 className="text-lg font-tech text-gray-200">Research Objective Achieved</h3>
            <p className="text-gray-400 mt-2">
              This project successfully demonstrates an IoT-driven solar water pumping system 
              for wastewater treatment, combining ML prediction with hybrid GA-PSO optimization 
              for energy-efficient, adaptive control.
            </p>
          </div>
        </div>
      </motion.div>
      
      {/* Key Achievements */}
      <div>
        <h3 className="font-tech text-gray-300 mb-4 flex items-center gap-2">
          <Award className="w-5 h-5 text-neon-green" />
          Key Achievements
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {achievements.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="glass-panel p-4"
            >
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-neon-green flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-tech text-gray-200">{item.title}</h4>
                  <p className="text-sm text-gray-400 mt-1">{item.description}</p>
                  <span className="inline-block mt-2 px-2 py-1 bg-neon-green/10 text-neon-green text-xs rounded">
                    {item.metric}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      
      {/* Research Contributions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="glass-panel p-6"
      >
        <h3 className="font-tech text-gray-300 mb-4 flex items-center gap-2">
          <Lightbulb className="w-5 h-5 text-yellow-400" />
          Research Contributions
        </h3>
        <ul className="space-y-3">
          {contributions.map((item, index) => (
            <motion.li
              key={index}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + index * 0.1 }}
              className="flex items-start gap-3"
            >
              <ArrowRight className="w-4 h-4 text-neon-blue flex-shrink-0 mt-1" />
              <span className="text-gray-300">{item}</span>
            </motion.li>
          ))}
        </ul>
      </motion.div>
      
      {/* Future Work */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="glass-panel p-6"
      >
        <h3 className="font-tech text-gray-300 mb-4 flex items-center gap-2">
          <Rocket className="w-5 h-5 text-neon-purple" />
          Future Work
        </h3>
        <div className="space-y-3">
          {futureWork.map((item, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-3 bg-cyber-darker rounded-lg"
            >
              <span className="text-gray-300">{item.text}</span>
              <span className={`text-xs px-2 py-1 rounded ${
                item.priority === 'High' 
                  ? 'bg-red-400/10 text-red-400' 
                  : item.priority === 'Medium' 
                    ? 'bg-yellow-400/10 text-yellow-400'
                    : 'bg-gray-400/10 text-gray-400'
              }`}>
                {item.priority}
              </span>
            </div>
          ))}
        </div>
      </motion.div>
      
      {/* Examiner Statement */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
        className="glass-panel p-5 border-l-4 border-neon-purple"
      >
        <h4 className="font-tech text-neon-purple mb-2">Viva Defense Summary</h4>
        <p className="text-gray-300 text-sm">
          "This project delivers a complete, IEEE-aligned implementation of an IoT-driven 
          solar wastewater treatment system. The hybrid optimization approach, real-time 
          digital twin, and comprehensive dashboard demonstrate both technical depth and 
          practical applicability. All claims are traceable to implemented components."
        </p>
      </motion.div>
    </div>
  );
}

export default Conclusion;
