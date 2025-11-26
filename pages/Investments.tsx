import React, { useState } from 'react';
import { useFinancial } from '../context/FinancialContext';
import { InputSlider } from '../components/InputSlider';
import { formatCurrency, formatPercent } from '../utils/calculations';
import { Plus, Trash2, Wallet, AlertCircle } from 'lucide-react';

export const Investments: React.FC = () => {
  const { state, updateInvestmentSettings, addInvestmentTarget, removeInvestmentTarget, trans, language } = useFinancial();
  const { investments, params } = state;
  const [showAddForm, setShowAddForm] = useState(false);
  const currencyCode = language === 'zh' ? 'CNY' : 'USD';
  
  // Temporary state for new item form
  const [newItem, setNewItem] = useState({
    name: '',
    currentPrice: '',
    targetPrice: '',
    investmentAmount: '',
    expectedYears: '',
  });

  const investmentBudget = (params.monthlySavings * investments.allocationRatio) / 100;
  const safeBudget = params.monthlySavings - investmentBudget;

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newItem.name && newItem.currentPrice && newItem.targetPrice && newItem.investmentAmount) {
      addInvestmentTarget({
        name: newItem.name,
        currentPrice: parseFloat(newItem.currentPrice),
        targetPrice: parseFloat(newItem.targetPrice),
        investmentAmount: parseFloat(newItem.investmentAmount),
        expectedYears: newItem.expectedYears ? parseFloat(newItem.expectedYears) : undefined,
      });
      setNewItem({ name: '', currentPrice: '', targetPrice: '', investmentAmount: '', expectedYears: '' });
      setShowAddForm(false);
    }
  };

  return (
    <div className="pb-24 pt-6 px-4 max-w-lg mx-auto">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-sage-900 tracking-tight">{trans.investments.title}</h1>
        <p className="text-sage-500">{trans.investments.subtitle}</p>
      </header>

      {/* Allocation Control */}
      <div className="bg-white rounded-2xl p-6 border border-sage-100 shadow-sm mb-6">
        <div className="flex items-center space-x-2 mb-4">
            <Wallet className="text-sage-600" size={20} />
            <h3 className="font-semibold text-sage-900">{trans.investments.monthlyAllocation}</h3>
        </div>
        
        <div className="flex items-center justify-between mb-6 text-sm">
            <div className="text-center">
                <div className="text-sage-500 mb-1">{trans.investments.safeCash}</div>
                <div className="font-bold text-sage-800">{formatCurrency(safeBudget, currencyCode)}</div>
            </div>
            <div className="text-center">
                <div className="text-sage-500 mb-1">{trans.investments.investment}</div>
                <div className="font-bold text-sage-800">{formatCurrency(investmentBudget, currencyCode)}</div>
            </div>
        </div>

        <InputSlider
          label={trans.labels.investmentRatio}
          value={investments.allocationRatio}
          min={0}
          max={100}
          step={5}
          unit="%"
          onChange={(v) => updateInvestmentSettings({ allocationRatio: v })}
        />
      </div>

      {/* Investment Targets List */}
      <div className="space-y-4">
        <div className="flex items-center justify-between mb-2">
           <h3 className="font-semibold text-sage-900">{trans.investments.targets}</h3>
           <button 
             onClick={() => setShowAddForm(!showAddForm)}
             className="bg-sage-600 text-white p-2 rounded-full shadow-lg hover:bg-sage-700 transition-colors"
           >
             <Plus size={20} />
           </button>
        </div>

        {/* Add Form */}
        {showAddForm && (
            <form onSubmit={handleAddSubmit} className="bg-sage-50 rounded-2xl p-4 border border-sage-200 animate-in fade-in slide-in-from-top-4">
                <div className="space-y-3">
                    <input 
                        required
                        placeholder={trans.investments.addForm.namePlaceholder}
                        className="w-full p-2 rounded-lg border border-sage-200 focus:outline-none focus:ring-2 focus:ring-sage-400"
                        value={newItem.name}
                        onChange={e => setNewItem({...newItem, name: e.target.value})}
                    />
                    <div className="grid grid-cols-2 gap-3">
                        <input 
                            required type="number" step="0.01"
                            placeholder={trans.investments.addForm.currentPrice}
                            className="w-full p-2 rounded-lg border border-sage-200 focus:outline-none focus:ring-2 focus:ring-sage-400"
                            value={newItem.currentPrice}
                            onChange={e => setNewItem({...newItem, currentPrice: e.target.value})}
                        />
                        <input 
                            required type="number" step="0.01"
                            placeholder={trans.investments.addForm.targetPrice}
                            className="w-full p-2 rounded-lg border border-sage-200 focus:outline-none focus:ring-2 focus:ring-sage-400"
                            value={newItem.targetPrice}
                            onChange={e => setNewItem({...newItem, targetPrice: e.target.value})}
                        />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                        <input 
                            required type="number" step="100"
                            placeholder={trans.investments.addForm.amount}
                            className="w-full p-2 rounded-lg border border-sage-200 focus:outline-none focus:ring-2 focus:ring-sage-400"
                            value={newItem.investmentAmount}
                            onChange={e => setNewItem({...newItem, investmentAmount: e.target.value})}
                        />
                        <input 
                            type="number" step="0.5"
                            placeholder={trans.investments.addForm.expectedYears}
                            className="w-full p-2 rounded-lg border border-sage-200 focus:outline-none focus:ring-2 focus:ring-sage-400"
                            value={newItem.expectedYears}
                            onChange={e => setNewItem({...newItem, expectedYears: e.target.value})}
                        />
                    </div>
                    <div className="flex space-x-2 pt-2">
                        <button type="button" onClick={() => setShowAddForm(false)} className="flex-1 py-2 text-sage-600 font-medium">{trans.investments.addForm.cancel}</button>
                        <button type="submit" className="flex-1 py-2 bg-sage-600 text-white rounded-lg font-medium shadow-md">{trans.investments.addForm.add}</button>
                    </div>
                </div>
            </form>
        )}

        {/* List Items */}
        {investments.targets.length === 0 && !showAddForm ? (
            <div className="text-center py-10 text-sage-400">
                <AlertCircle className="mx-auto mb-2 opacity-50" size={32} />
                <p>{trans.investments.noTargets}</p>
                <p className="text-xs">{trans.investments.addHint}</p>
            </div>
        ) : (
            investments.targets.map(target => {
                const quantity = target.investmentAmount / target.currentPrice;
                const targetValue = quantity * target.targetPrice;
                const isProfitable = target.targetPrice > target.currentPrice;

                // Calculate Implied Annual Return (CAGR) if years are provided
                let cagr = null;
                if (target.expectedYears && target.expectedYears > 0 && target.currentPrice > 0 && target.targetPrice > 0) {
                   const totalReturn = target.targetPrice / target.currentPrice;
                   cagr = (Math.pow(totalReturn, 1 / target.expectedYears) - 1) * 100;
                }

                return (
                    <div key={target.id} className="bg-white rounded-xl p-4 border border-sage-100 shadow-sm flex flex-col space-y-3">
                        <div className="flex justify-between items-start">
                            <div>
                                <h4 className="font-bold text-sage-900">{target.name}</h4>
                                <div className="text-xs text-sage-500">
                                    {trans.investments.addForm.currentPrice}: {formatCurrency(target.currentPrice, currencyCode)} → {trans.investments.addForm.targetPrice}: {formatCurrency(target.targetPrice, currencyCode)}
                                </div>
                                {target.expectedYears && (
                                    <div className="text-xs text-sage-400 mt-0.5">
                                        {target.expectedYears} {trans.yearsSuffix} 
                                        {cagr !== null && (
                                            <span className="ml-2 bg-sage-50 text-sage-600 px-1.5 py-0.5 rounded text-[10px]">
                                                {trans.investments.reqReturn}: {formatPercent(cagr)}
                                            </span>
                                        )}
                                    </div>
                                )}
                            </div>
                            <button 
                                onClick={() => removeInvestmentTarget(target.id)}
                                className="text-sage-300 hover:text-red-400 transition-colors"
                            >
                                <Trash2 size={18} />
                            </button>
                        </div>
                        
                        <div className="grid grid-cols-3 gap-2 py-2 bg-sage-50 rounded-lg">
                             <div className="text-center border-r border-sage-200">
                                <div className="text-[10px] text-sage-500 uppercase">{trans.investments.headers.invest}</div>
                                <div className="text-sm font-semibold">{formatCurrency(target.investmentAmount, currencyCode)}</div>
                             </div>
                             <div className="text-center border-r border-sage-200">
                                <div className="text-[10px] text-sage-500 uppercase">{trans.investments.headers.qty}</div>
                                <div className="text-sm font-semibold">{quantity.toFixed(4)}</div>
                             </div>
                             <div className="text-center">
                                <div className="text-[10px] text-sage-500 uppercase">{trans.investments.headers.potential}</div>
                                <div className={`text-sm font-semibold ${isProfitable ? 'text-sage-600' : 'text-red-500'}`}>
                                    {formatCurrency(targetValue, currencyCode)}
                                </div>
                             </div>
                        </div>
                    </div>
                );
            })
        )}
      </div>
    </div>
  );
};