/**
 * Main Layout Component
 * Futuristic dashboard shell with navigation
 */

import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  AlertTriangle, 
  Boxes, 
  GitBranch, 
  Cpu, 
  BarChart3, 
  Scale, 
  FileText, 
  CheckCircle,
  Box
} from 'lucide-react';

// Navigation items mapped to IEEE sections
const navItems = [
  { path: '/overview', label: 'Overview', icon: LayoutDashboard, ieee: 'Abstract' },
  { path: '/problem', label: 'Problem', icon: AlertTriangle, ieee: 'Introduction' },
  { path: '/architecture', label: 'Architecture', icon: Boxes, ieee: 'Proposed Method' },
  { path: '/methodology', label: 'Methodology', icon: GitBranch, ieee: 'Working' },
  { path: '/algorithms', label: 'Algorithms', icon: Cpu, ieee: 'ML + GA-PSO' },
  { path: '/results', label: 'Results', icon: BarChart3, ieee: 'Results' },
  { path: '/comparison', label: 'Comparison', icon: Scale, ieee: 'Analysis' },
  { path: '/ieee-mapping', label: 'IEEE Map', icon: FileText, ieee: 'Traceability' },
  { path: '/conclusion', label: 'Conclusion', icon: CheckCircle, ieee: 'Conclusion' },
];

function MainLayout({ children }) {
  const location = useLocation();
  const isDigitalTwin = location.pathname === '/digital-twin';

  // Full screen layout for digital twin
  if (isDigitalTwin) {
    return <div className="w-screen h-screen bg-cyber-darker">{children}</div>;
  }

  return (
    <div className="min-h-screen bg-cyber-dark flex">
      {/* Sidebar Navigation */}
      <aside className="w-64 bg-cyber-darker border-r border-cyber-border flex flex-col">
        {/* Logo */}
        <div className="p-6 border-b border-cyber-border">
          <h1 className="text-xl font-bold text-neon-blue font-tech tracking-wider">
            SOLAR WWT
          </h1>
          <p className="text-xs text-gray-500 mt-1">Digital Twin Dashboard</p>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group
                ${isActive 
                  ? 'bg-neon-blue/10 text-neon-blue border border-neon-blue/30' 
                  : 'text-gray-400 hover:bg-cyber-panel hover:text-gray-200'
                }`
              }
            >
              <item.icon className="w-5 h-5" />
              <div className="flex-1">
                <span className="block text-sm font-medium">{item.label}</span>
                <span className="block text-xs text-gray-500 group-hover:text-gray-400">
                  {item.ieee}
                </span>
              </div>
            </NavLink>
          ))}
        </nav>

        {/* Digital Twin Button */}
        <div className="p-4 border-t border-cyber-border">
          <NavLink
            to="/digital-twin"
            className="flex items-center justify-center gap-2 w-full px-4 py-3 
                       bg-neon-green/10 border border-neon-green/30 rounded-lg
                       text-neon-green hover:bg-neon-green/20 transition-all duration-200"
          >
            <Box className="w-5 h-5" />
            <span className="font-tech uppercase tracking-wider">3D Twin</span>
          </NavLink>
        </div>

        {/* System Status */}
        <div className="p-4 border-t border-cyber-border">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-neon-green animate-pulse"></div>
            <span className="text-xs text-gray-500">System Operational</span>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Top Header Bar */}
        <header className="h-16 bg-cyber-darker/50 border-b border-cyber-border flex items-center justify-between px-6">
          <div>
            <h2 className="text-lg font-tech text-gray-200">
              IoT Driven Solar Water Pumping System
            </h2>
            <p className="text-xs text-gray-500">
              Effective Wastewater Treatment & Management
            </p>
          </div>
          
          <div className="flex items-center gap-4">
            {/* Status Indicators */}
            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-cyber-panel border border-cyber-border">
              <div className="w-2 h-2 rounded-full bg-neon-green"></div>
              <span className="text-xs text-gray-400">OPTIMIZED</span>
            </div>
            <div className="text-xs text-gray-500 mono-text">
              {new Date().toLocaleTimeString()}
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {children}
        </div>
      </main>
    </div>
  );
}

export default MainLayout;
