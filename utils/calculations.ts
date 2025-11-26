import { FinancialParams, FireResult } from '../types';
import { MAX_AGE_PROJECTION } from '../constants';

export const calculateFireMetrics = (params: FinancialParams, labels: { never: string; na: string; start: string }): FireResult => {
  const {
    monthlyExpense,
    annualReturnRate,
    inflationRate,
    currentAge,
    currentSavings,
    monthlySavings,
  } = params;

  // 1. Calculate Real Return Rate
  const realReturnRate = annualReturnRate - inflationRate;
  const realReturnRateDecimal = realReturnRate / 100;
  
  // 2. FIRE Target
  let fireNumber = 0;
  if (realReturnRateDecimal <= 0) {
    fireNumber = monthlyExpense * 12 * 100; 
  } else {
    fireNumber = (monthlyExpense * 12) / realReturnRateDecimal;
  }

  // 3. Projection Loop
  const monthlyReturnRate = realReturnRateDecimal / 12;
  let currentBalance = currentSavings;
  let monthsPassed = 0;
  const chartData = [];
  let reachedFire = false;

  // Add initial point
  chartData.push({
    name: labels.start,
    age: currentAge,
    savings: Math.round(currentBalance),
    target: Math.round(fireNumber),
  });

  const maxMonths = (MAX_AGE_PROJECTION - currentAge) * 12;

  while (monthsPassed < maxMonths) {
    currentBalance += monthlySavings;
    if (monthlyReturnRate !== 0) {
        currentBalance += currentBalance * monthlyReturnRate;
    }

    monthsPassed++;

    if (monthsPassed % 12 === 0) {
      const year = monthsPassed / 12;
      chartData.push({
        name: `+${year}`,
        age: currentAge + year,
        savings: Math.round(currentBalance),
        target: Math.round(fireNumber),
      });
    }

    if (!reachedFire && currentBalance >= fireNumber) {
      reachedFire = true;
    }
  }

  let yearsToFire: number | string = labels.never;
  let retirementAge: number | string = labels.na;

  if (reachedFire) {
    // Find the first data point that exceeds target for simplicity
    const successPoint = chartData.find(d => d.savings >= d.target && d.name !== labels.start);
    if (successPoint) {
        retirementAge = successPoint.age;
        yearsToFire = successPoint.age - currentAge;
    } else if (currentSavings >= fireNumber) {
        yearsToFire = 0;
        retirementAge = currentAge;
    }
  }

  return {
    fireNumber,
    yearsToFire,
    retirementAge,
    realReturnRate,
    chartData,
  };
};

export const formatCurrency = (amount: number, currency: 'CNY' | 'USD' = 'CNY'): string => {
  const locale = currency === 'CNY' ? 'zh-CN' : 'en-US';
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: currency,
    currencyDisplay: 'narrowSymbol', 
    maximumFractionDigits: 0,
  }).format(amount);
};

export const formatPercent = (val: number): string => {
  return `${val.toFixed(1)}%`;
};