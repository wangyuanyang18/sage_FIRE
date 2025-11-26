import { FinancialParams, InvestmentSettings } from './types';

export const DEFAULT_PARAMS: FinancialParams = {
  monthlyExpense: 5000,
  annualReturnRate: 5.0,
  inflationRate: 2.5,
  currentAge: 30,
  currentSavings: 100000,
  monthlySavings: 3000,
};

export const DEFAULT_INVESTMENTS: InvestmentSettings = {
  allocationRatio: 50,
  targets: [],
};

export const MAX_AGE_PROJECTION = 90;

export const TRANSLATIONS = {
  en: {
    appName: "Sage FIRE",
    subtitle: "Plan your path to financial freedom",
    target: "Target",
    neededForRetirement: "Needed for retirement",
    timeLeft: "Time Left",
    yearsSuffix: "Years",
    retireAtAge: "Retire at age",
    projection: "Projection",
    realRate: "Real Rate",
    adjustParameters: "Adjust Parameters",
    currency: "USD",
    inflationNote: "Average inflation in China (10y) is ~2.0%",
    labels: {
      monthlyExpense: "Target Monthly Expense",
      monthlyExpenseDesc: "How much do you need per month?",
      monthlySavings: "Monthly Savings",
      monthlySavingsDesc: "How much can you save now?",
      currentSavings: "Current Savings",
      annualReturn: "Annual Return",
      inflationRate: "Inflation Rate",
      currentAge: "Current Age",
      investmentRatio: "Investment Ratio"
    },
    nav: {
      calculator: "Calculator",
      investments: "Portfolio",
      about: "About"
    },
    investments: {
      title: "Portfolio",
      subtitle: "Allocation & Targets",
      monthlyAllocation: "Monthly Allocation",
      safeCash: "Safe/Cash",
      investment: "Investment",
      targets: "Targets",
      noTargets: "No investment targets yet.",
      addHint: "Add specific assets you plan to buy.",
      addForm: {
        namePlaceholder: "Asset Name (e.g. SPY ETF)",
        currentPrice: "Current Price",
        targetPrice: "Target Price",
        expectedYears: "Years to Target",
        amount: "Investment Amount",
        cancel: "Cancel",
        add: "Add Target"
      },
      headers: {
        invest: "Invest",
        qty: "Qty",
        potential: "Potential"
      },
      reqReturn: "Req. Return"
    },
    about: {
      title: "About",
      desc: "This application helps you plan for Financial Independence and Retire Early (FIRE). It is based on the popular \"4% Rule\" and adjusted for inflation to give you a realistic view of your financial future.",
      features: "Features",
      f1: "Real-time compound interest calculation",
      f2: "Inflation-adjusted returns",
      f3: "Investment portfolio planning",
      f4: "Private local storage (no data leaves your device)"
    },
    start: "Start",
    never: "Never",
    na: "N/A"
  },
  zh: {
    appName: "躺平计算器",
    subtitle: "规划您的财务自由之路",
    target: "目标金额",
    neededForRetirement: "退休所需资金",
    timeLeft: "剩余时间",
    yearsSuffix: "年",
    retireAtAge: "退休年龄",
    projection: "资产推演",
    realRate: "实际收益率",
    adjustParameters: "参数调整",
    currency: "CNY",
    inflationNote: "中国近十年平均通胀率约为 2.0%",
    labels: {
      monthlyExpense: "目标月生活费",
      monthlyExpenseDesc: "退休后每月需要多少钱？",
      monthlySavings: "每月储蓄",
      monthlySavingsDesc: "现在每月能存多少钱？",
      currentSavings: "当前存款",
      annualReturn: "年化收益率",
      inflationRate: "通货膨胀率",
      currentAge: "当前年龄",
      investmentRatio: "风险投资比例"
    },
    nav: {
      calculator: "计算器",
      investments: "投资组合",
      about: "关于"
    },
    investments: {
      title: "投资组合",
      subtitle: "资产配置与目标",
      monthlyAllocation: "每月分配",
      safeCash: "稳健/现金",
      investment: "风险投资",
      targets: "投资标的",
      noTargets: "暂无投资标的",
      addHint: "添加您计划购买的具体资产",
      addForm: {
        namePlaceholder: "资产名称 (如：沪深300)",
        currentPrice: "当前价格",
        targetPrice: "目标价格",
        expectedYears: "预计年限",
        amount: "投资金额",
        cancel: "取消",
        add: "添加"
      },
      headers: {
        invest: "投入",
        qty: "数量",
        potential: "潜在价值"
      },
      reqReturn: "要求回报"
    },
    about: {
      title: "关于",
      desc: "躺平计算器帮助您规划财务自由和提前退休（FIRE）。基于流行的“4%法则”并根据通货膨胀进行调整，为您提供真实的财务未来视图。",
      features: "功能特点",
      f1: "实时复利计算",
      f2: "通胀调整后的真实收益率",
      f3: "投资组合规划与管理",
      f4: "本地隐私存储（数据不上传）"
    },
    start: "起始",
    never: "无法达成",
    na: "--"
  }
};