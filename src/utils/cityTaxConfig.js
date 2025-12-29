/**
 * 城市税率和五险一金配置
 * 数据来源：各地社保公积金管理中心官方数据（2024-2025年标准）
 */

/**
 * 个人所得税累进税率表（全国统一）
 * 应纳税所得额 = 税前工资 - 五险一金个人部分 - 5000（起征点）
 */
export const TAX_BRACKETS = [
  { max: 3000, rate: 0.03, deduction: 0 },           // 不超过3000元
  { max: 12000, rate: 0.10, deduction: 210 },        // 3000-12000元
  { max: 25000, rate: 0.20, deduction: 1410 },       // 12000-25000元
  { max: 35000, rate: 0.25, deduction: 2660 },       // 25000-35000元
  { max: 55000, rate: 0.30, deduction: 4410 },       // 35000-55000元
  { max: 80000, rate: 0.35, deduction: 7160 },       // 55000-80000元
  { max: Infinity, rate: 0.45, deduction: 15160 }    // 超过80000元
];

/**
 * 城市五险一金配置
 * 比例说明：
 * - 个人缴纳比例：从工资中扣除的部分
 * - 公司缴纳比例：公司承担的部分（不从工资扣除，但影响用人成本）
 */
export const CITY_CONFIG = {
  'beijing': {
    name: '北京',
    // 五险一金个人缴纳比例
    insurance: {
      pension: 0.08,        // 养老保险 8%
      medical: 0.02,        // 医疗保险 2% + 3元
      unemployment: 0.002,  // 失业保险 0.2%
      housingFund: 0.12     // 公积金 12%（可选5%-12%）
    },
    // 五险一金公司缴纳比例
    companyInsurance: {
      pension: 0.16,        // 养老保险 16%
      medical: 0.10,        // 医疗保险 10%
      unemployment: 0.008,  // 失业保险 0.8%
      injury: 0.004,        // 工伤保险 0.4%
      maternity: 0.008,     // 生育保险 0.8%
      housingFund: 0.12     // 公积金 12%
    },
    // 社保基数范围（2024年）
    socialSecurityBase: {
      min: 6326,
      max: 33891
    }
  },
  'shanghai': {
    name: '上海',
    insurance: {
      pension: 0.08,
      medical: 0.02,
      unemployment: 0.005,
      housingFund: 0.07     // 公积金 7%（可选5%-7%）
    },
    companyInsurance: {
      pension: 0.16,
      medical: 0.095,
      unemployment: 0.005,
      injury: 0.0016,
      maternity: 0.01,
      housingFund: 0.07
    },
    socialSecurityBase: {
      min: 7310,
      max: 36549
    }
  },
  'guangzhou': {
    name: '广州',
    insurance: {
      pension: 0.08,
      medical: 0.02,
      unemployment: 0.002,
      housingFund: 0.05     // 公积金 5%（可选5%-12%）
    },
    companyInsurance: {
      pension: 0.14,
      medical: 0.065,
      unemployment: 0.0048,
      injury: 0.002,
      maternity: 0.0085,
      housingFund: 0.05
    },
    socialSecurityBase: {
      min: 2300,
      max: 33786
    }
  },
  'shenzhen': {
    name: '深圳',
    insurance: {
      pension: 0.08,
      medical: 0.02,
      unemployment: 0.003,
      housingFund: 0.05     // 公积金 5%（可选5%-12%）
    },
    companyInsurance: {
      pension: 0.14,
      medical: 0.05,
      unemployment: 0.007,
      injury: 0.0014,
      maternity: 0.0045,
      housingFund: 0.05
    },
    socialSecurityBase: {
      min: 2360,
      max: 34860
    }
  },
  'hangzhou': {
    name: '杭州',
    insurance: {
      pension: 0.08,
      medical: 0.02,
      unemployment: 0.005,
      housingFund: 0.12
    },
    companyInsurance: {
      pension: 0.14,
      medical: 0.085,
      unemployment: 0.005,
      injury: 0.002,
      maternity: 0.012,
      housingFund: 0.12
    },
    socialSecurityBase: {
      min: 3957,
      max: 19783
    }
  },
  'nanjing': {
    name: '南京',
    insurance: {
      pension: 0.08,
      medical: 0.02,
      unemployment: 0.005,
      housingFund: 0.08
    },
    companyInsurance: {
      pension: 0.16,
      medical: 0.09,
      unemployment: 0.005,
      injury: 0.002,
      maternity: 0.008,
      housingFund: 0.08
    },
    socialSecurityBase: {
      min: 4494,
      max: 24042
    }
  },
  'chengdu': {
    name: '成都',
    insurance: {
      pension: 0.08,
      medical: 0.02,
      unemployment: 0.004,
      housingFund: 0.06
    },
    companyInsurance: {
      pension: 0.16,
      medical: 0.065,
      unemployment: 0.006,
      injury: 0.0016,
      maternity: 0.008,
      housingFund: 0.06
    },
    socialSecurityBase: {
      min: 4246,
      max: 21228
    }
  },
  'wuhan': {
    name: '武汉',
    insurance: {
      pension: 0.08,
      medical: 0.02,
      unemployment: 0.003,
      housingFund: 0.08
    },
    companyInsurance: {
      pension: 0.16,
      medical: 0.08,
      unemployment: 0.007,
      injury: 0.002,
      maternity: 0.007,
      housingFund: 0.08
    },
    socialSecurityBase: {
      min: 3739,
      max: 18696
    }
  },
  'xian': {
    name: '西安',
    insurance: {
      pension: 0.08,
      medical: 0.02,
      unemployment: 0.003,
      housingFund: 0.08
    },
    companyInsurance: {
      pension: 0.16,
      medical: 0.08,
      unemployment: 0.007,
      injury: 0.002,
      maternity: 0.007,
      housingFund: 0.08
    },
    socialSecurityBase: {
      min: 3889,
      max: 19443
    }
  },
  'chongqing': {
    name: '重庆',
    insurance: {
      pension: 0.08,
      medical: 0.02,
      unemployment: 0.005,
      housingFund: 0.07
    },
    companyInsurance: {
      pension: 0.16,
      medical: 0.085,
      unemployment: 0.005,
      injury: 0.002,
      maternity: 0.005,
      housingFund: 0.07
    },
    socialSecurityBase: {
      min: 3699,
      max: 18495
    }
  },
  'other': {
    name: '其他城市',
    insurance: {
      pension: 0.08,
      medical: 0.02,
      unemployment: 0.005,
      housingFund: 0.08
    },
    companyInsurance: {
      pension: 0.16,
      medical: 0.08,
      unemployment: 0.007,
      injury: 0.002,
      maternity: 0.007,
      housingFund: 0.08
    },
    socialSecurityBase: {
      min: 3000,
      max: 20000
    }
  }
};

/**
 * 获取城市列表
 */
export function getCityList() {
  return Object.keys(CITY_CONFIG).map(key => ({
    value: key,
    label: CITY_CONFIG[key].name
  }));
}

/**
 * 计算五险一金个人缴纳金额
 * @param {number} salary - 税前工资
 * @param {string} city - 城市代码
 * @returns {number} 个人缴纳总额
 */
export function calculatePersonalInsurance(salary, city = 'other') {
  const config = CITY_CONFIG[city] || CITY_CONFIG['other'];
  const { insurance, socialSecurityBase } = config;
  
  // 社保基数：工资在最低和最高基数之间
  const base = Math.min(Math.max(salary, socialSecurityBase.min), socialSecurityBase.max);
  
  // 计算各项个人缴纳金额
  const pension = base * insurance.pension;
  const medical = base * insurance.medical;
  const unemployment = base * insurance.unemployment;
  const housingFund = base * insurance.housingFund;
  
  return pension + medical + unemployment + housingFund;
}

/**
 * 计算个人所得税（累进税率）
 * @param {number} taxableIncome - 应纳税所得额（税前工资 - 五险一金 - 5000）
 * @returns {number} 应缴个税
 */
export function calculatePersonalTax(taxableIncome) {
  if (taxableIncome <= 0) return 0;
  
  // 找到对应的税率档位
  for (let bracket of TAX_BRACKETS) {
    if (taxableIncome <= bracket.max) {
      return taxableIncome * bracket.rate - bracket.deduction;
    }
  }
  
  return 0;
}

/**
 * 计算税后工资
 * @param {number} salaryBeforeTax - 税前工资
 * @param {string} city - 城市代码
 * @returns {object} 包含详细计算结果
 */
export function calculateNetSalary(salaryBeforeTax, city = 'other') {
  // 1. 计算五险一金个人缴纳部分
  const insurance = calculatePersonalInsurance(salaryBeforeTax, city);
  
  // 2. 计算应纳税所得额
  const taxableIncome = salaryBeforeTax - insurance - 5000; // 5000为个税起征点
  
  // 3. 计算个人所得税
  const tax = calculatePersonalTax(taxableIncome);
  
  // 4. 计算税后工资
  const netSalary = salaryBeforeTax - insurance - tax;
  
  return {
    salaryBeforeTax,
    insurance,
    taxableIncome: Math.max(0, taxableIncome),
    tax,
    netSalary,
    effectiveTaxRate: ((insurance + tax) / salaryBeforeTax * 100).toFixed(2) // 实际税负率
  };
}
