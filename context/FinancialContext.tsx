import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { AppState, FinancialContextType, FinancialParams, InvestmentSettings, InvestmentTarget, Language } from '../types';
import { DEFAULT_PARAMS, DEFAULT_INVESTMENTS, TRANSLATIONS } from '../constants';
import { calculateFireMetrics } from '../utils/calculations';

const FinancialContext = createContext<FinancialContextType | undefined>(undefined);

const STORAGE_KEY = 'sage_fire_calculator_v1';

export const FinancialProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AppState>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        // Ensure legacy state has language
        if (!parsed.language) parsed.language = 'zh'; 
        return parsed;
      }
    } catch (e) {
      console.error('Failed to load state', e);
    }
    return {
      params: DEFAULT_PARAMS,
      investments: DEFAULT_INVESTMENTS,
      language: 'zh', // Default to Chinese as per prompt context
    };
  });

  // Persist state
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const updateParams = (newParams: Partial<FinancialParams>) => {
    setState((prev) => ({
      ...prev,
      params: { ...prev.params, ...newParams },
    }));
  };

  const updateInvestmentSettings = (newSettings: Partial<InvestmentSettings>) => {
    setState((prev) => ({
      ...prev,
      investments: { ...prev.investments, ...newSettings },
    }));
  };

  const addInvestmentTarget = (target: Omit<InvestmentTarget, 'id'>) => {
    const newTarget: InvestmentTarget = {
      ...target,
      id: crypto.randomUUID(),
    };
    setState((prev) => ({
      ...prev,
      investments: {
        ...prev.investments,
        targets: [...prev.investments.targets, newTarget],
      },
    }));
  };

  const removeInvestmentTarget = (id: string) => {
    setState((prev) => ({
      ...prev,
      investments: {
        ...prev.investments,
        targets: prev.investments.targets.filter((t) => t.id !== id),
      },
    }));
  };

  const toggleLanguage = () => {
    setState(prev => ({
        ...prev,
        language: prev.language === 'en' ? 'zh' : 'en'
    }));
  };

  const trans = TRANSLATIONS[state.language];

  // Pass translated labels to calculator for the chart and result strings
  const results = useMemo(() => calculateFireMetrics(state.params, {
      never: trans.never,
      na: trans.na,
      start: trans.start
  }), [state.params, state.language]);

  const value = {
    state,
    language: state.language,
    toggleLanguage,
    trans,
    updateParams,
    updateInvestmentSettings,
    addInvestmentTarget,
    removeInvestmentTarget,
    results,
  };

  return <FinancialContext.Provider value={value}>{children}</FinancialContext.Provider>;
};

export const useFinancial = () => {
  const context = useContext(FinancialContext);
  if (!context) {
    throw new Error('useFinancial must be used within a FinancialProvider');
  }
  return context;
};