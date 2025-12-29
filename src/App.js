import React, { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Container, ProgressBar } from 'react-bootstrap';
import PersonalInfoForm from './components/PersonalInfoForm';
import JobListForm from './components/JobListForm';
import WeightAdjustment from './components/WeightAdjustment';
import ResultsDisplay from './components/ResultsDisplay';
import { calculateScores } from './utils/scoreCalculator';
import './App.css';

function App() {
  const [currentStep, setCurrentStep] = useState(1);
  const [personalInfo, setPersonalInfo] = useState(null);
  const [jobs, setJobs] = useState([]);
  const [weights, setWeights] = useState({
    income: 0.35,
    time: 0.25,
    development: 0.20,
    quality: 0.20
  });
  const [results, setResults] = useState(null);

  // 从 LocalStorage 加载数据
  useEffect(() => {
    const savedData = localStorage.getItem('jobComparatorData');
    if (savedData) {
      const data = JSON.parse(savedData);
      if (data.personalInfo) setPersonalInfo(data.personalInfo);
      if (data.jobs) setJobs(data.jobs);
      if (data.weights) setWeights(data.weights);
    }
  }, []);

  // 保存数据到 LocalStorage
  useEffect(() => {
    const dataToSave = { personalInfo, jobs, weights };
    localStorage.setItem('jobComparatorData', JSON.stringify(dataToSave));
  }, [personalInfo, jobs, weights]);

  // 计算评分
  useEffect(() => {
    if (jobs.length > 0 && personalInfo) {
      const scores = calculateScores(jobs, personalInfo, weights);
      setResults(scores);
    }
  }, [jobs, personalInfo, weights]);

  const handleNextStep = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const progress = (currentStep / 4) * 100;

  // 加载示例数据
  const loadSampleData = () => {
    const samplePersonalInfo = {
      graduationYears: '1-3',
      hasLoan: true,
      loanAmount: 5000,
      maritalStatus: 'single',
      careerStage: 'junior'
    };

    const sampleJobs = [
      {
        id: 1,
        name: '阿里巴巴-高级开发工程师',
        city: 'hangzhou',
        salaryBeforeTax: 35000,
        bonus: 4,
        benefits: 2000,
        commuteTime: 45,
        transportCost: 600,
        rent: 4000,
        livingCost: 3000,
        workHours: 50,
        overtimeFrequency: 'frequent',
        companySize: 'large',
        developmentScore: 9,
        atmosphereScore: 7
      },
      {
        id: 2,
        name: '创业公司-技术负责人',
        city: 'beijing',
        salaryBeforeTax: 42000,
        bonus: 0,
        benefits: 1000,
        commuteTime: 20,
        transportCost: 300,
        rent: 5000,
        livingCost: 3500,
        workHours: 55,
        overtimeFrequency: '996',
        companySize: 'startup',
        developmentScore: 8,
        atmosphereScore: 6
      },
      {
        id: 3,
        name: '外企-软件工程师',
        city: 'shanghai',
        salaryBeforeTax: 30000,
        bonus: 3,
        benefits: 3000,
        commuteTime: 30,
        transportCost: 400,
        rent: 4500,
        livingCost: 3200,
        workHours: 40,
        overtimeFrequency: 'none',
        companySize: 'large',
        developmentScore: 7,
        atmosphereScore: 9
      }
    ];

    setPersonalInfo(samplePersonalInfo);
    setJobs(sampleJobs);
    setCurrentStep(4);
  };

  return (
    <div className="App">
      <header className="app-header">
        <Container>
          <h1 className="text-center mb-4">🎯 工作幸福对比器</h1>
          <p className="text-center text-muted">科学决策，选择最适合你的工作机会</p>
          {currentStep === 1 && (
            <div className="text-center mt-3">
              <button 
                className="btn btn-outline-light btn-sm"
                onClick={loadSampleData}
              >
                📝 加载示例数据快速体验
              </button>
            </div>
          )}
        </Container>
      </header>

      <Container className="main-content">
        <ProgressBar 
          now={progress} 
          label={`步骤 ${currentStep}/4`}
          className="mb-4"
          variant="success"
        />

        {currentStep === 1 && (
          <PersonalInfoForm
            personalInfo={personalInfo}
            onSave={(data) => {
              setPersonalInfo(data);
              handleNextStep();
            }}
          />
        )}

        {currentStep === 2 && (
          <JobListForm
            jobs={jobs}
            onSave={(jobsData) => {
              setJobs(jobsData);
              handleNextStep();
            }}
            onBack={handlePrevStep}
          />
        )}

        {currentStep === 3 && (
          <WeightAdjustment
            weights={weights}
            personalInfo={personalInfo}
            onSave={(weightsData) => {
              setWeights(weightsData);
              handleNextStep();
            }}
            onBack={handlePrevStep}
          />
        )}

        {currentStep === 4 && (
          <ResultsDisplay
            jobs={jobs}
            results={results}
            weights={weights}
            onBack={handlePrevStep}
            onReset={() => {
              setCurrentStep(1);
              setPersonalInfo(null);
              setJobs([]);
              setResults(null);
              localStorage.removeItem('jobComparatorData');
            }}
          />
        )}
      </Container>

      <footer className="app-footer text-center mt-5 py-3">
        <p className="text-muted">© 2025 工作幸福对比器 | 帮助你做出更好的职业决策</p>
      </footer>
    </div>
  );
}

export default App;