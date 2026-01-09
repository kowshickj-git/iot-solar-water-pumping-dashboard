/**
 * IoT Solar Wastewater Treatment Dashboard
 * Main Application Component
 * 
 * IEEE-Aligned | 3D Futuristic | Digital Twin
 */

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Layout
import MainLayout from './components/layout/MainLayout';

// Pages (IEEE-aligned routes)
import Overview from './pages/Overview';
import Problem from './pages/Problem';
import Architecture from './pages/Architecture';
import Methodology from './pages/Methodology';
import Algorithms from './pages/Algorithms';
import Results from './pages/Results';
import Comparison from './pages/Comparison';
import IEEEMapping from './pages/IEEEMapping';
import Conclusion from './pages/Conclusion';
import DigitalTwin from './pages/DigitalTwin';

function App() {
  return (
    <Router>
      <MainLayout>
        <Routes>
          {/* IEEE Paper → Dashboard Route Mapping */}
          <Route path="/" element={<Overview />} />
          <Route path="/overview" element={<Overview />} />
          <Route path="/problem" element={<Problem />} />
          <Route path="/architecture" element={<Architecture />} />
          <Route path="/methodology" element={<Methodology />} />
          <Route path="/algorithms" element={<Algorithms />} />
          <Route path="/results" element={<Results />} />
          <Route path="/comparison" element={<Comparison />} />
          <Route path="/ieee-mapping" element={<IEEEMapping />} />
          <Route path="/conclusion" element={<Conclusion />} />
          
          {/* 3D Digital Twin (Full Screen) */}
          <Route path="/digital-twin" element={<DigitalTwin />} />
        </Routes>
      </MainLayout>
    </Router>
  );
}

export default App;
