/**
 * 工作幸福度评分计算引擎
 */

import { calculateNetSalary } from './cityTaxConfig';

// 数字转换辅助函数：将字符串或空值转换为数字
function toNumber(value) {
  if (value === '' || value === null || value === undefined) return 0;
  const num = parseFloat(value);
  return isNaN(num) ? 0 : num;
}

// 归一化函数：将值映射到0-10分
function normalize(value, min, max) {
  if (max === min) return 5;
  const normalized = ((value - min) / (max - min)) * 10;
  return Math.max(0, Math.min(10, normalized));
}

/**
 * 计算实际收入得分
 */
function calculateIncomeScore(job, allJobs, personalInfo) {
  // 使用城市税率配置计算税后月薪
  const salaryBeforeTax = toNumber(job.salaryBeforeTax);
  const city = job.city || 'other';
  
  // 如果没有提供税前工资，使用税后工资（向后兼容）
  let monthlySalary = toNumber(job.salary);
  let taxDetails = null;
  
  if (salaryBeforeTax > 0) {
    // 使用精确的税率计算
    taxDetails = calculateNetSalary(salaryBeforeTax, city);
    monthlySalary = taxDetails.netSalary;
  }
  
  // 年总收入 = 月薪 * 12 + 年终奖 + 补贴 * 12
  const bonus = toNumber(job.bonus);
  const benefits = toNumber(job.benefits);
  const annualIncome = monthlySalary * 12 + monthlySalary * bonus + benefits * 12;
  
  // 年总成本 = (交通费 + 房租 + 生活成本) * 12 + 贷款 * 12
  const loanAmount = personalInfo?.hasLoan ? toNumber(personalInfo.loanAmount) : 0;
  const transportCost = toNumber(job.transportCost);
  const rent = toNumber(job.rent);
  const livingCost = toNumber(job.livingCost);
  const annualCost = (transportCost + rent + livingCost + loanAmount) * 12;
  
  // 实际可支配收入
  const netIncome = annualIncome - annualCost;
  
  // 找出所有工作的收入范围
  const allNetIncomes = allJobs.map(j => {
    const beforeTax = toNumber(j.salaryBeforeTax);
    const jobCity = j.city || 'other';
    let salary = toNumber(j.salary);
    
    if (beforeTax > 0) {
      const details = calculateNetSalary(beforeTax, jobCity);
      salary = details.netSalary;
    }
    
    const income = salary * 12 + salary * toNumber(j.bonus) + toNumber(j.benefits) * 12;
    const cost = (toNumber(j.transportCost) + toNumber(j.rent) + toNumber(j.livingCost) + loanAmount) * 12;
    return income - cost;
  });
  
  const minIncome = Math.min(...allNetIncomes);
  const maxIncome = Math.max(...allNetIncomes);
  
  return {
    score: normalize(netIncome, minIncome, maxIncome),
    value: netIncome,
    details: {
      annualIncome,
      annualCost,
      netIncome,
      monthlySalary,
      taxDetails // 包含详细的税务信息
    }
  };
}

/**
 * 计算时间自由度得分
 */
function calculateTimeScore(job, allJobs) {
  // 每周总时间 168 小时
  const weeklyHours = 168;
  
  // 工作时间
  const workHours = toNumber(job.workHours) || 40; // 默认40小时
  
  // 通勤时间（每周往返）
  const commuteTime = toNumber(job.commuteTime);
  const commuteHours = (commuteTime * 2 * 5) / 60; // 每周5天，单程转小时
  
  // 加班影响系数
  const overtimeMultiplier = {
    'none': 1.0,
    'occasional': 1.1,
    'frequent': 1.3,
    '996': 1.7
  };
  
  const adjustedWorkHours = workHours * (overtimeMultiplier[job.overtimeFrequency] || 1.0);
  
  // 自由时间 = 总时间 - 工作时间 - 通勤时间 - 睡眠时间(56小时/周)
  const freeTime = weeklyHours - adjustedWorkHours - commuteHours - 56;
  
  // 找出所有工作的自由时间范围
  const allFreeTimes = allJobs.map(j => {
    const wh = toNumber(j.workHours) || 40;
    const ct = toNumber(j.commuteTime);
    const ch = (ct * 2 * 5) / 60;
    const mult = overtimeMultiplier[j.overtimeFrequency] || 1.0;
    return weeklyHours - (wh * mult) - ch - 56;
  });
  
  const minFreeTime = Math.min(...allFreeTimes);
  const maxFreeTime = Math.max(...allFreeTimes);
  
  return {
    score: normalize(freeTime, minFreeTime, maxFreeTime),
    value: freeTime,
    details: {
      workHours: adjustedWorkHours,
      commuteHours,
      freeTime
    }
  };
}

/**
 * 计算职业发展得分
 */
function calculateDevelopmentScore(job, allJobs, personalInfo) {
  // 基础发展分（用户主观评分）
  let baseScore = job.developmentScore;
  
  // 公司规模加成
  const companySizeBonus = {
    'startup': 0.5,   // 创业公司风险高但成长快
    'small': 0.3,
    'medium': 0.2,
    'large': 0.4      // 大公司平台好
  };
  
  baseScore += companySizeBonus[job.companySize] || 0;
  
  // 职业阶段调整
  if (personalInfo) {
    // 应届生/实习生更看重学习机会
    if (personalInfo.graduationYears === '0-1' || personalInfo.careerStage === 'intern') {
      if (job.companySize === 'large') {
        baseScore += 0.5; // 大公司对新人更有吸引力
      }
    }
    
    // 资深员工更看重平台和资源
    if (personalInfo.graduationYears === '5+' || personalInfo.careerStage === 'senior') {
      if (job.companySize === 'startup') {
        baseScore -= 0.3; // 创业公司对资深员工吸引力降低
      }
    }
  }
  
  // 归一化到0-10
  const allScores = allJobs.map(j => {
    let score = j.developmentScore + (companySizeBonus[j.companySize] || 0);
    return score;
  });
  
  const minScore = Math.min(...allScores);
  const maxScore = Math.max(...allScores);
  
  return {
    score: normalize(baseScore, minScore, maxScore),
    value: baseScore,
    details: {
      baseScore: job.developmentScore,
      companySize: job.companySize,
      adjustedScore: baseScore
    }
  };
}

/**
 * 计算生活质量得分
 */
function calculateQualityScore(job, allJobs) {
  // 工作氛围基础分
  let qualityScore = toNumber(job.atmosphereScore) || 5;
  
  // 通勤时间影响（通勤越短，生活质量越高）
  const commuteImpact = {
    0: 2.0,      // 不需要通勤（远程）
    15: 1.5,     // 15分钟内
    30: 1.0,     // 30分钟
    45: 0.5,     // 45分钟
    60: 0,       // 1小时
    90: -0.5,    // 1.5小时
    120: -1.0    // 2小时
  };
  
  // 找到最接近的通勤时间档位
  const commuteTime = toNumber(job.commuteTime);
  const commuteKeys = Object.keys(commuteImpact).map(Number).sort((a, b) => a - b);
  let closestKey = commuteKeys[0];
  for (let key of commuteKeys) {
    if (commuteTime >= key) {
      closestKey = key;
    }
  }
  qualityScore += commuteImpact[closestKey];
  
  // 加班频率影响
  const overtimeImpact = {
    'none': 1.5,
    'occasional': 0.5,
    'frequent': -0.5,
    '996': -2.0
  };
  qualityScore += overtimeImpact[job.overtimeFrequency] || 0;
  
  // 归一化
  const allScores = allJobs.map(j => {
    let score = toNumber(j.atmosphereScore) || 5;
    const ct = toNumber(j.commuteTime);
    let ck = commuteKeys[0];
    for (let key of commuteKeys) {
      if (ct >= key) ck = key;
    }
    score += commuteImpact[ck];
    score += overtimeImpact[j.overtimeFrequency] || 0;
    return score;
  });
  
  const minScore = Math.min(...allScores);
  const maxScore = Math.max(...allScores);
  
  return {
    score: normalize(qualityScore, minScore, maxScore),
    value: qualityScore,
    details: {
      atmosphereScore: job.atmosphereScore,
      commuteImpact: commuteImpact[closestKey],
      overtimeImpact: overtimeImpact[job.overtimeFrequency],
      totalScore: qualityScore
    }
  };
}

/**
 * 主计算函数：为所有工作计算综合得分
 */
export function calculateScores(jobs, personalInfo, weights) {
  const results = jobs.map(job => {
    // 计算各维度得分
    const incomeResult = calculateIncomeScore(job, jobs, personalInfo);
    const timeResult = calculateTimeScore(job, jobs);
    const developmentResult = calculateDevelopmentScore(job, jobs, personalInfo);
    const qualityResult = calculateQualityScore(job, jobs);
    
    // 计算加权总分
    const totalScore = 
      incomeResult.score * weights.income +
      timeResult.score * weights.time +
      developmentResult.score * weights.development +
      qualityResult.score * weights.quality;
    
    return {
      job,
      scores: {
        income: incomeResult,
        time: timeResult,
        development: developmentResult,
        quality: qualityResult,
        total: totalScore
      }
    };
  });
  
  // 按总分排序
  results.sort((a, b) => b.scores.total - a.scores.total);
  
  // 添加排名
  results.forEach((result, index) => {
    result.rank = index + 1;
  });
  
  return results;
}

/**
 * 生成推荐理由
 */
export function generateRecommendation(topResult, weights, personalInfo) {
  const job = topResult.job;
  const scores = topResult.scores;
  
  let reasons = [];
  
  // 找出得分最高的维度
  const dimensions = [
    { name: '实际收入', key: 'income', score: scores.income.score },
    { name: '时间自由', key: 'time', score: scores.time.score },
    { name: '职业发展', key: 'development', score: scores.development.score },
    { name: '生活质量', key: 'quality', score: scores.quality.score }
  ];
  
  dimensions.sort((a, b) => b.score - a.score);
  
  // 收入优势
  if (scores.income.score >= 8) {
    reasons.push(`💰 实际可支配收入高达 ${(scores.income.details.netIncome / 10000).toFixed(1)} 万元/年`);
  }
  
  // 时间优势
  if (scores.time.score >= 8) {
    reasons.push(`⏰ 每周拥有 ${scores.time.details.freeTime.toFixed(1)} 小时自由时间，工作生活平衡良好`);
  }
  
  // 发展优势
  if (scores.development.score >= 8) {
    reasons.push(`📈 发展前景优秀（${job.developmentScore}/10分），适合长期职业规划`);
  }
  
  // 生活质量优势
  if (scores.quality.score >= 8) {
    if (job.commuteTime <= 30) {
      reasons.push(`🚇 通勤时间仅 ${job.commuteTime} 分钟，节省大量时间`);
    }
    if (job.overtimeFrequency === 'none') {
      reasons.push(`🌟 基本不加班，工作氛围良好（${job.atmosphereScore}/10分）`);
    }
  }
  
  // 根据个人情况补充理由
  if (personalInfo) {
    if (personalInfo.hasLoan && scores.income.score >= 7) {
      reasons.push(`💳 考虑到您的贷款压力，这份工作的收入优势明显`);
    }
    
    if (personalInfo.maritalStatus === 'married-kids' && scores.time.score >= 7) {
      reasons.push(`👨‍👩‍👧 考虑到家庭因素，这份工作能给您更多陪伴家人的时间`);
    }
    
    if ((personalInfo.graduationYears === '0-1' || personalInfo.careerStage === 'intern') 
        && scores.development.score >= 7) {
      reasons.push(`🎓 作为职场新人，这份工作提供了优秀的成长平台`);
    }
  }
  
  // 如果理由不足，添加通用理由
  if (reasons.length < 2) {
    reasons.push(`⭐ 综合评分 ${scores.total.toFixed(1)}/10，在所有选项中表现最佳`);
    reasons.push(`📊 在您最看重的 ${dimensions[0].name} 方面得分 ${dimensions[0].score.toFixed(1)}/10`);
  }
  
  return reasons;
}
