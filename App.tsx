import React from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { FinancialProvider } from './context/FinancialContext';
import { Navbar } from './components/Navbar';
import { Dashboard } from './pages/Dashboard';
import { Investments } from './pages/Investments';
import { About } from './pages/About';

const App: React.FC = () => {
  return (
    <FinancialProvider>
      <HashRouter>
        <div className="min-h-screen bg-sage-50 text-sage-900 font-sans selection:bg-sage-200">
          <main>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/investments" element={<Investments />} />
              <Route path="/about" element={<About />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <Navbar />
        </div>
      </HashRouter>
    </FinancialProvider>
  );
};

export default App;
