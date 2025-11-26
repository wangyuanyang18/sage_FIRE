import React from 'react';
import { useFinancial } from '../context/FinancialContext';

export const About: React.FC = () => {
  const { trans } = useFinancial();

  return (
    <div className="pb-24 pt-6 px-4 max-w-lg mx-auto">
       <header className="mb-8">
        <h1 className="text-3xl font-bold text-sage-900 tracking-tight">{trans.about.title}</h1>
      </header>
      <div className="bg-white rounded-2xl p-6 border border-sage-100 shadow-sm prose prose-sage">
        <h3 className="text-lg font-bold text-sage-800">{trans.appName}</h3>
        <p className="text-sage-600 text-sm leading-relaxed mb-4">
            {trans.about.desc}
        </p>
        <h4 className="font-semibold text-sage-800 mt-4">{trans.about.features}</h4>
        <ul className="list-disc list-inside text-sm text-sage-600 space-y-1 mb-4">
            <li>{trans.about.f1}</li>
            <li>{trans.about.f2}</li>
            <li>{trans.about.f3}</li>
            <li>{trans.about.f4}</li>
        </ul>
        <div className="mt-8 pt-4 border-t border-sage-100 text-center">
            <p className="text-xs text-sage-400">Version 1.0.1 • React • Tailwind</p>
        </div>
      </div>
    </div>
  );
};