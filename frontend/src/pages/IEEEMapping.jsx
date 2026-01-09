/**
 * IEEE Mapping Page
 * 
 * Content: Complete traceability matrix showing IEEE section to dashboard mapping
 * Purpose: Examiner-ready reference for academic defense
 */

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  FileText, Link2, CheckCircle, ChevronRight, 
  BookOpen, Code, Eye
} from 'lucide-react';
import { Link } from 'react-router-dom';

function IEEEMapping() {
  const [expandedSection, setExpandedSection] = useState(null);
  
  const mappings = [
    {
      ieee: 'I. Introduction',
      pages: ['Overview'],
      routes: ['/overview'],
      apis: ['/api/system/status'],
      description: 'Problem context, research motivation, and solution overview',
      pico: 'P - Problem'
    },
    {
      ieee: 'II. Literature Review',
      pages: ['Problem'],
      routes: ['/problem'],
      apis: [],
      description: 'Existing gaps in solar-powered wastewater treatment systems',
      pico: 'P - Problem'
    },
    {
      ieee: 'III. System Architecture',
      pages: ['Architecture'],
      routes: ['/architecture'],
      apis: ['/api/system/architecture'],
      description: 'Hardware and software components of the IoT system',
      pico: 'I - Intervention'
    },
    {
      ieee: 'IV. Proposed Method',
      pages: ['Methodology', 'Algorithms'],
      routes: ['/methodology', '/algorithms'],
      apis: ['/api/optimization/ga', '/api/optimization/pso', '/api/optimization/ml-predict'],
      description: 'ML prediction layer, GA exploration, PSO refinement',
      pico: 'I - Intervention'
    },
    {
      ieee: 'V. Implementation',
      pages: ['Digital Twin'],
      routes: ['/digital-twin'],
      apis: ['/api/digital-twin/state'],
      description: '3D real-time visualization of system operation',
      pico: 'I - Intervention'
    },
    {
      ieee: 'VI. Statistical Analysis',
      pages: ['Comparison'],
      routes: ['/comparison'],
      apis: ['/api/metrics/comparison'],
      description: 'Baseline vs optimized with p-values',
      pico: 'C - Comparison'
    },
    {
      ieee: 'VII. Results',
      pages: ['Results'],
      routes: ['/results'],
      apis: ['/api/metrics/current', '/api/metrics/history'],
      description: 'KPIs, performance metrics, visualizations',
      pico: 'O - Outcome'
    },
    {
      ieee: 'VIII. Conclusion',
      pages: ['Conclusion'],
      routes: ['/conclusion'],
      apis: [],
      description: 'Summary of achievements and future work',
      pico: 'O - Outcome'
    },
  ];
  
  const picoColors = {
    'P - Problem': 'text-red-400 bg-red-400/10',
    'I - Intervention': 'text-neon-blue bg-neon-blue/10',
    'C - Comparison': 'text-yellow-400 bg-yellow-400/10',
    'O - Outcome': 'text-neon-green bg-neon-green/10',
  };
  
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-100">IEEE Traceability Matrix</h1>
        <p className="text-sm text-gray-500 mt-1">
          Complete mapping between IEEE paper sections and dashboard components
        </p>
      </div>
      
      {/* Legend */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-panel p-4"
      >
        <h3 className="text-sm font-tech text-gray-400 mb-3">PICO Framework Legend</h3>
        <div className="flex flex-wrap gap-3">
          {Object.entries(picoColors).map(([label, classes]) => (
            <span key={label} className={`px-3 py-1 rounded-full text-xs ${classes}`}>
              {label}
            </span>
          ))}
        </div>
      </motion.div>
      
      {/* Mapping Table */}
      <div className="space-y-3">
        {mappings.map((mapping, index) => (
          <motion.div
            key={mapping.ieee}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
            className="glass-panel overflow-hidden"
          >
            {/* Header Row */}
            <div 
              onClick={() => setExpandedSection(expandedSection === index ? null : index)}
              className="p-4 flex items-center justify-between cursor-pointer hover:bg-white/5 transition-colors"
            >
              <div className="flex items-center gap-4">
                <FileText className="w-5 h-5 text-neon-blue" />
                <div>
                  <h4 className="font-tech text-gray-200">{mapping.ieee}</h4>
                  <p className="text-xs text-gray-500">{mapping.description}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className={`px-2 py-1 rounded text-xs ${picoColors[mapping.pico]}`}>
                  {mapping.pico}
                </span>
                <ChevronRight className={`w-4 h-4 text-gray-500 transition-transform ${
                  expandedSection === index ? 'rotate-90' : ''
                }`} />
              </div>
            </div>
            
            {/* Expanded Details */}
            {expandedSection === index && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                className="border-t border-gray-700/50 p-4 bg-cyber-darker"
              >
                <div className="grid grid-cols-3 gap-4">
                  {/* Pages */}
                  <div>
                    <div className="flex items-center gap-2 text-sm text-gray-400 mb-2">
                      <Eye className="w-4 h-4" />
                      Dashboard Pages
                    </div>
                    <div className="space-y-1">
                      {mapping.pages.map((page, i) => (
                        <Link
                          key={page}
                          to={mapping.routes[i]}
                          className="flex items-center gap-2 text-neon-blue hover:underline text-sm"
                        >
                          <Link2 className="w-3 h-3" />
                          {page}
                        </Link>
                      ))}
                    </div>
                  </div>
                  
                  {/* Routes */}
                  <div>
                    <div className="flex items-center gap-2 text-sm text-gray-400 mb-2">
                      <BookOpen className="w-4 h-4" />
                      Frontend Routes
                    </div>
                    <div className="space-y-1">
                      {mapping.routes.map(route => (
                        <code key={route} className="block text-xs text-gray-300 bg-cyber-dark px-2 py-1 rounded">
                          {route}
                        </code>
                      ))}
                    </div>
                  </div>
                  
                  {/* APIs */}
                  <div>
                    <div className="flex items-center gap-2 text-sm text-gray-400 mb-2">
                      <Code className="w-4 h-4" />
                      Backend APIs
                    </div>
                    <div className="space-y-1">
                      {mapping.apis.length > 0 ? mapping.apis.map(api => (
                        <code key={api} className="block text-xs text-neon-green bg-cyber-dark px-2 py-1 rounded">
                          {api}
                        </code>
                      )) : (
                        <span className="text-xs text-gray-500">No API endpoints</span>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </motion.div>
        ))}
      </div>
      
      {/* Examiner Note */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="glass-panel p-5 border-l-4 border-neon-purple"
      >
        <h4 className="font-tech text-neon-purple mb-2">Examiner Defense Note</h4>
        <p className="text-gray-300 text-sm">
          This traceability matrix demonstrates complete alignment between the IEEE paper 
          structure and the implemented dashboard. Every claim in the paper can be traced 
          to a corresponding visualization, API endpoint, or interactive component.
        </p>
      </motion.div>
    </div>
  );
}

export default IEEEMapping;
