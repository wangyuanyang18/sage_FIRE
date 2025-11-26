import React from 'react';
import { NavLink } from 'react-router-dom';
import { Calculator, PieChart, Info } from 'lucide-react';
import { useFinancial } from '../context/FinancialContext';

export const Navbar: React.FC = () => {
  const { trans } = useFinancial();

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-sage-100 pb-safe pt-2 px-6 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] z-50">
      <div className="flex justify-around items-center max-w-md mx-auto h-16">
        <NavLink
          to="/"
          className={({ isActive }) =>
            `flex flex-col items-center space-y-1 transition-colors ${
              isActive ? 'text-sage-600' : 'text-gray-400 hover:text-sage-500'
            }`
          }
        >
          <Calculator size={24} strokeWidth={2.5} />
          <span className="text-[10px] font-medium">{trans.nav.calculator}</span>
        </NavLink>
        
        <NavLink
          to="/investments"
          className={({ isActive }) =>
            `flex flex-col items-center space-y-1 transition-colors ${
              isActive ? 'text-sage-600' : 'text-gray-400 hover:text-sage-500'
            }`
          }
        >
          <PieChart size={24} strokeWidth={2.5} />
          <span className="text-[10px] font-medium">{trans.nav.investments}</span>
        </NavLink>

        <NavLink
          to="/about"
          className={({ isActive }) =>
            `flex flex-col items-center space-y-1 transition-colors ${
              isActive ? 'text-sage-600' : 'text-gray-400 hover:text-sage-500'
            }`
          }
        >
          <Info size={24} strokeWidth={2.5} />
          <span className="text-[10px] font-medium">{trans.nav.about}</span>
        </NavLink>
      </div>
    </nav>
  );
};