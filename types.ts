export type Language = 'en' | 'zh';

export interface FinancialParams {
  monthlyExpense: number;
  annualReturnRate: number;
  inflationRate: number;
  currentAge: number;
  currentSavings: number;
  monthlySavings: number;
}

export interface InvestmentTarget {
  id: string;
  name: string;
  currentPrice: number;
  targetPrice: number;
  investmentAmount: number;
  expectedYears?: number; // Optional to support legacy data
}

export interface InvestmentSettings {
  allocationRatio: number; // 0 to 100
  targets: InvestmentTarget[];
}

export interface FireResult {
  fireNumber: number;
  yearsToFire: number | string;
  retirementAge: number | string;
  realReturnRate: number;
  chartData: Array<{ name: string; age: number; savings: number; target: number }>;
}

export interface AppState {
  params: FinancialParams;
  investments: InvestmentSettings;
  language: Language;
}

export interface FinancialContextType {
  state: AppState;
  language: Language;
  updateParams: (params: Partial<FinancialParams>) => void;
  updateInvestmentSettings: (settings: Partial<InvestmentSettings>) => void;
  addInvestmentTarget: (target: Omit<InvestmentTarget, 'id'>) => void;
  removeInvestmentTarget: (id: string) => void;
  results: FireResult;
  toggleLanguage: () => void;
  trans: any;
}