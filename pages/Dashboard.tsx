import React from 'react';
import { useFinancial } from '../context/FinancialContext';
import { InputSlider } from '../components/InputSlider';
import { formatCurrency, formatPercent } from '../utils/calculations';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { TrendingUp, Clock, Target, Languages } from 'lucide-react';

export const Dashboard: React.FC = () => {
  const { state, updateParams, results, trans, toggleLanguage, language } = useFinancial();
  const { params } = state;
  const currencyCode = language === 'zh' ? 'CNY' : 'USD';

  return (
    <div className="pb-24 pt-6 px-4 max-w-lg mx-auto">
      <header className="mb-8 flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold text-sage-900 tracking-tight">{trans.appName}</h1>
          <p className="text-sage-500 text-sm mt-1">{trans.subtitle}</p>
        </div>
        <button 
          onClick={toggleLanguage}
          className="p-2 rounded-full bg-sage-50 text-sage-600 hover:bg-sage-100 transition-colors"
          aria-label="Switch Language"
        >
          <Languages size={20} />
          <span className="sr-only">Switch Language</span>
        </button>
      </header>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 gap-4 mb-8">
        <div className="bg-gradient-to-br from-sage-600 to-sage-700 rounded-2xl p-5 text-white shadow-lg shadow-sage-200">
          <div className="flex items-center space-x-2 opacity-90 mb-2">
            <Target size={16} />
            <span className="text-xs font-medium uppercase tracking-wider">{trans.target}</span>
          </div>
          <div className="text-xl font-bold">{formatCurrency(results.fireNumber, currencyCode)}</div>
          <div className="text-xs opacity-75 mt-1">{trans.neededForRetirement}</div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-sage-100 shadow-sm">
          <div className="flex items-center space-x-2 text-sage-600 mb-2">
            <Clock size={16} />
            <span className="text-xs font-bold uppercase tracking-wider">{trans.timeLeft}</span>
          </div>
          <div className="text-xl font-bold text-sage-900">
            {typeof results.yearsToFire === 'number' 
              ? `${results.yearsToFire} ${trans.yearsSuffix}` 
              : results.yearsToFire}
          </div>
          <div className="text-xs text-sage-500 mt-1">
             {trans.retireAtAge} <span className="font-semibold text-sage-700">{results.retirementAge}</span>
          </div>
        </div>
      </div>

      {/* Chart Section */}
      <div className="bg-white rounded-2xl p-4 border border-sage-100 shadow-sm mb-8">
        <div className="flex items-center justify-between mb-4">
           <h3 className="font-semibold text-sage-900">{trans.projection}</h3>
           <div className="text-xs font-medium text-sage-500 bg-sage-50 px-2 py-1 rounded-md">
             {trans.realRate}: {formatPercent(results.realReturnRate)}
           </div>
        </div>
        <div className="h-48 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={results.chartData}>
              <defs>
                <linearGradient id="colorSavings" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#568564" stopOpacity={0.2}/>
                  <stop offset="95%" stopColor="#568564" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e3ebe5" />
              <XAxis 
                dataKey="age" 
                axisLine={false} 
                tickLine={false} 
                tick={{fontSize: 10, fill: '#76a183'}} 
                interval="preserveStartEnd"
              />
              <YAxis hide />
              <Tooltip 
                formatter={(value: number) => [formatCurrency(value, currencyCode), 'Savings']}
                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}
                labelStyle={{ color: '#568564' }}
              />
              <Area 
                type="monotone" 
                dataKey="savings" 
                stroke="#568564" 
                strokeWidth={2}
                fillOpacity={1} 
                fill="url(#colorSavings)" 
              />
              <Area 
                type="monotone" 
                dataKey="target" 
                stroke="#9dbfa6" 
                strokeDasharray="4 4" 
                fill="none" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Controls Section */}
      <div className="bg-white rounded-2xl p-6 border border-sage-100 shadow-sm">
        <h3 className="font-semibold text-sage-900 mb-6 flex items-center">
            <TrendingUp size={18} className="mr-2 text-sage-600"/>
            {trans.adjustParameters}
        </h3>
        
        <InputSlider
          label={trans.labels.monthlyExpense}
          description={trans.labels.monthlyExpenseDesc}
          value={params.monthlyExpense}
          min={1000}
          max={50000}
          step={100}
          unit={currencyCode}
          onChange={(v) => updateParams({ monthlyExpense: v })}
        />

        <InputSlider
          label={trans.labels.monthlySavings}
          description={trans.labels.monthlySavingsDesc}
          value={params.monthlySavings}
          min={0}
          max={50000}
          step={100}
          unit={currencyCode}
          onChange={(v) => updateParams({ monthlySavings: v })}
        />

        <InputSlider
          label={trans.labels.currentSavings}
          value={params.currentSavings}
          min={0}
          max={5000000}
          step={1000}
          unit={currencyCode}
          onChange={(v) => updateParams({ currentSavings: v })}
        />

        <div className="h-px bg-sage-100 my-6"></div>

        <InputSlider
          label={trans.labels.annualReturn}
          value={params.annualReturnRate}
          min={1}
          max={15}
          step={0.1}
          unit="%"
          onChange={(v) => updateParams({ annualReturnRate: v })}
        />

        <InputSlider
          label={trans.labels.inflationRate}
          value={params.inflationRate}
          min={0}
          max={10}
          step={0.1}
          unit="%"
          onChange={(v) => updateParams({ inflationRate: v })}
          description={trans.inflationNote}
        />

        <InputSlider
          label={trans.labels.currentAge}
          value={params.currentAge}
          min={18}
          max={80}
          step={1}
          onChange={(v) => updateParams({ currentAge: v })}
        />
      </div>
    </div>
  );
};