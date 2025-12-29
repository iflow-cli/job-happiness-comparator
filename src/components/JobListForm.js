import React, { useState } from 'react';
import { Form, Button, Row, Col, Card, Badge, Alert } from 'react-bootstrap';
import { getCityList } from '../utils/cityTaxConfig';

function JobListForm({ jobs, onSave, onBack }) {
  const [jobList, setJobList] = useState(jobs.length > 0 ? jobs : [createEmptyJob()]);
  const [currentJobIndex, setCurrentJobIndex] = useState(0);
  const cityList = getCityList();

  function createEmptyJob() {
    return {
      id: Date.now(),
      name: '',
      city: 'beijing',
      salaryBeforeTax: '',
      insuranceRatio: '',
      salary: '',
      bonus: '',
      benefits: '',
      commuteTime: '',
      transportCost: '',
      rent: '',
      livingCost: '',
      workHours: 40,
      overtimeFrequency: 'none',
      companySize: 'medium',
      developmentScore: 5,
      atmosphereScore: 5
    };
  }

  const handleJobChange = (field, value) => {
    const updatedJobs = [...jobList];
    updatedJobs[currentJobIndex] = {
      ...updatedJobs[currentJobIndex],
      [field]: value
    };
    setJobList(updatedJobs);
  };

  const addJob = () => {
    if (jobList.length < 5) {
      setJobList([...jobList, createEmptyJob()]);
      setCurrentJobIndex(jobList.length);
    }
  };

  const removeJob = (index) => {
    if (jobList.length > 1) {
      const updatedJobs = jobList.filter((_, i) => i !== index);
      setJobList(updatedJobs);
      if (currentJobIndex >= updatedJobs.length) {
        setCurrentJobIndex(updatedJobs.length - 1);
      }
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validJobs = jobList.filter(job => job.name.trim() !== '');
    if (validJobs.length >= 2) {
      onSave(validJobs);
    } else {
      alert('请至少添加两个工作机会进行对比！');
    }
  };

  const currentJob = jobList[currentJobIndex];

  return (
    <div className="form-section">
      <Card className="border-0 shadow-sm">
        <Card.Body>
          <h3 className="mb-4">💼 步骤 2: 添加工作机会</h3>
          <p className="text-muted mb-4">请添加至少 2 个工作机会进行对比（最多 5 个）</p>

          {/* 工作标签页 */}
          <div className="mb-4 d-flex flex-wrap gap-2">
            {jobList.map((job, index) => (
              <Badge
                key={job.id}
                bg={currentJobIndex === index ? 'primary' : 'secondary'}
                style={{ cursor: 'pointer', padding: '10px 15px', fontSize: '0.9rem' }}
                onClick={() => setCurrentJobIndex(index)}
              >
                {job.name || `工作 ${index + 1}`}
                {jobList.length > 1 && (
                  <span
                    className="ms-2"
                    onClick={(e) => {
                      e.stopPropagation();
                      removeJob(index);
                    }}
                    style={{ cursor: 'pointer' }}
                  >
                    ×
                  </span>
                )}
              </Badge>
            ))}
            {jobList.length < 5 && (
              <Badge
                bg="success"
                style={{ cursor: 'pointer', padding: '10px 15px', fontSize: '0.9rem' }}
                onClick={addJob}
              >
                + 添加工作
              </Badge>
            )}
          </div>

          <Form onSubmit={handleSubmit}>
            <Alert variant="info">
              <strong>正在编辑：{currentJob.name || `工作 ${currentJobIndex + 1}`}</strong>
            </Alert>

            {/* 基本信息 */}
            <h5 className="mt-4 mb-3">基本信息</h5>
            <Row>
              <Col md={4}>
                <Form.Group className="mb-3">
                  <Form.Label>工作名称 *</Form.Label>
                  <Form.Control
                    type="text"
                    value={currentJob.name}
                    onChange={(e) => handleJobChange('name', e.target.value)}
                    placeholder="例如: 阿里巴巴-高级开发工程师"
                    required
                  />
                </Form.Group>
              </Col>
              <Col md={4}>
                <Form.Group className="mb-3">
                  <Form.Label>工作城市 *</Form.Label>
                  <Form.Select
                    value={currentJob.city}
                    onChange={(e) => handleJobChange('city', e.target.value)}
                  >
                    {cityList.map(city => (
                      <option key={city.value} value={city.value}>
                        {city.label}
                      </option>
                    ))}
                  </Form.Select>
                  <Form.Text className="text-muted">不同城市的税率和社保标准不同</Form.Text>
                </Form.Group>
              </Col>
              <Col md={4}>
                <Form.Group className="mb-3">
                  <Form.Label>公司规模</Form.Label>
                  <Form.Select
                    value={currentJob.companySize}
                    onChange={(e) => handleJobChange('companySize', e.target.value)}
                  >
                    <option value="startup">创业公司（少于50人）</option>
                    <option value="small">小型公司（50-200人）</option>
                    <option value="medium">中型公司（200-1000人）</option>
                    <option value="large">大型公司（1000人以上）</option>
                  </Form.Select>
                </Form.Group>
              </Col>
            </Row>

            {/* 薪资待遇 */}
            <h5 className="mt-4 mb-3">💰 薪资待遇</h5>
            <Row>
              <Col md={4}>
                <Form.Group className="mb-3">
                  <Form.Label>税前月薪（元）*</Form.Label>
                  <Form.Control
                    type="number"
                    value={currentJob.salaryBeforeTax}
                    onChange={(e) => handleJobChange('salaryBeforeTax', e.target.value)}
                    placeholder="20000"
                    min="0"
                    required
                  />
                  <Form.Text className="text-muted">系统将根据所选城市自动计算五险一金和个税</Form.Text>
                </Form.Group>
              </Col>
              <Col md={4}>
                <Form.Group className="mb-3">
                  <Form.Label>年终奖（月数）</Form.Label>
                  <Form.Control
                    type="number"
                    value={currentJob.bonus}
                    onChange={(e) => handleJobChange('bonus', e.target.value)}
                    placeholder="3"
                    min="0"
                    step="0.5"
                  />
                </Form.Group>
              </Col>
              <Col md={4}>
                <Form.Group className="mb-3">
                  <Form.Label>其他补贴（元/月）</Form.Label>
                  <Form.Control
                    type="number"
                    value={currentJob.benefits}
                    onChange={(e) => handleJobChange('benefits', e.target.value)}
                    placeholder="1000"
                    min="0"
                  />
                  <Form.Text className="text-muted">餐补、交通补贴等</Form.Text>
                </Form.Group>
              </Col>
            </Row>

            {/* 成本支出 */}
            <h5 className="mt-4 mb-3">💸 成本支出</h5>
            <Row>
              <Col md={3}>
                <Form.Group className="mb-3">
                  <Form.Label>通勤时间（分钟/单程）</Form.Label>
                  <Form.Control
                    type="number"
                    value={currentJob.commuteTime}
                    onChange={(e) => handleJobChange('commuteTime', e.target.value)}
                    placeholder="30"
                    min="0"
                  />
                </Form.Group>
              </Col>
              <Col md={3}>
                <Form.Group className="mb-3">
                  <Form.Label>交通费（元/月）</Form.Label>
                  <Form.Control
                    type="number"
                    value={currentJob.transportCost}
                    onChange={(e) => handleJobChange('transportCost', e.target.value)}
                    placeholder="500"
                    min="0"
                  />
                </Form.Group>
              </Col>
              <Col md={3}>
                <Form.Group className="mb-3">
                  <Form.Label>房租（元/月）</Form.Label>
                  <Form.Control
                    type="number"
                    value={currentJob.rent}
                    onChange={(e) => handleJobChange('rent', e.target.value)}
                    placeholder="3000"
                    min="0"
                  />
                </Form.Group>
              </Col>
              <Col md={3}>
                <Form.Group className="mb-3">
                  <Form.Label>生活成本（元/月）</Form.Label>
                  <Form.Control
                    type="number"
                    value={currentJob.livingCost}
                    onChange={(e) => handleJobChange('livingCost', e.target.value)}
                    placeholder="2000"
                    min="0"
                  />
                  <Form.Text className="text-muted">吃喝玩乐等</Form.Text>
                </Form.Group>
              </Col>
            </Row>

            {/* 工作环境 */}
            <h5 className="mt-4 mb-3">⏰ 工作环境</h5>
            <Row>
              <Col md={4}>
                <Form.Group className="mb-3">
                  <Form.Label>工作时长（小时/周）</Form.Label>
                  <Form.Control
                    type="number"
                    value={currentJob.workHours}
                    onChange={(e) => handleJobChange('workHours', parseFloat(e.target.value) || 40)}
                    placeholder="40"
                    min="0"
                  />
                </Form.Group>
              </Col>
              <Col md={4}>
                <Form.Group className="mb-3">
                  <Form.Label>加班频率</Form.Label>
                  <Form.Select
                    value={currentJob.overtimeFrequency}
                    onChange={(e) => handleJobChange('overtimeFrequency', e.target.value)}
                  >
                    <option value="none">基本不加班</option>
                    <option value="occasional">偶尔加班</option>
                    <option value="frequent">经常加班</option>
                    <option value="996">996工作制</option>
                  </Form.Select>
                </Form.Group>
              </Col>
            </Row>

            {/* 主观评分 */}
            <h5 className="mt-4 mb-3">📊 主观评分（1-10分）</h5>
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>发展前景: {currentJob.developmentScore} 分</Form.Label>
                  <Form.Range
                    value={currentJob.developmentScore}
                    onChange={(e) => handleJobChange('developmentScore', parseInt(e.target.value))}
                    min="1"
                    max="10"
                  />
                  <Form.Text className="text-muted">公司前景、个人成长空间</Form.Text>
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>工作氛围: {currentJob.atmosphereScore} 分</Form.Label>
                  <Form.Range
                    value={currentJob.atmosphereScore}
                    onChange={(e) => handleJobChange('atmosphereScore', parseInt(e.target.value))}
                    min="1"
                    max="10"
                  />
                  <Form.Text className="text-muted">团队氛围、企业文化</Form.Text>
                </Form.Group>
              </Col>
            </Row>

            <div className="d-flex justify-content-between mt-4">
              <Button variant="secondary" onClick={onBack} size="lg">
                ← 上一步
              </Button>
              <Button variant="primary" type="submit" size="lg">
                下一步 →
              </Button>
            </div>
          </Form>
        </Card.Body>
      </Card>
    </div>
  );
}

export default JobListForm;
