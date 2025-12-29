import React, { useState, useEffect } from 'react';
import { Form, Button, Card, Alert, Row, Col } from 'react-bootstrap';

function WeightAdjustment({ weights, personalInfo, onSave, onBack }) {
  const [customWeights, setCustomWeights] = useState(weights);
  const [useAutoWeights, setUseAutoWeights] = useState(true);

  // 根据个人信息自动调整权重
  useEffect(() => {
    if (useAutoWeights && personalInfo) {
      const autoWeights = calculateAutoWeights(personalInfo);
      setCustomWeights(autoWeights);
    }
  }, [useAutoWeights, personalInfo]);

  function calculateAutoWeights(info) {
    let income = 0.35;
    let time = 0.25;
    let development = 0.20;
    let quality = 0.20;

    // 有贷款 -> 提高收入权重
    if (info.hasLoan) {
      income += 0.15;
      time -= 0.05;
      development -= 0.05;
      quality -= 0.05;
    }

    // 已婚有孩 -> 提高时间和生活质量权重
    if (info.maritalStatus === 'married-kids') {
      time += 0.10;
      quality += 0.10;
      income -= 0.10;
      development -= 0.10;
    } else if (info.maritalStatus === 'married') {
      time += 0.05;
      quality += 0.05;
      development -= 0.05;
      income -= 0.05;
    }

    // 应届生/实习生 -> 提高发展权重
    if (info.graduationYears === '0-1' || info.careerStage === 'intern') {
      development += 0.15;
      income -= 0.10;
      time -= 0.05;
    }

    // 工作3年以上 -> 平衡各项
    if (info.graduationYears === '3-5' || info.graduationYears === '5+') {
      // 保持相对平衡
      const avg = (income + time + development + quality) / 4;
      income = (income + avg) / 2;
      time = (time + avg) / 2;
      development = (development + avg) / 2;
      quality = (quality + avg) / 2;
    }

    // 归一化确保总和为1
    const total = income + time + development + quality;
    return {
      income: income / total,
      time: time / total,
      development: development / total,
      quality: quality / total
    };
  }

  const handleWeightChange = (dimension, value) => {
    setUseAutoWeights(false);
    const newValue = parseFloat(value);
    const others = ['income', 'time', 'development', 'quality'].filter(d => d !== dimension);
    const remaining = 1 - newValue;
    const currentOthersTotal = others.reduce((sum, d) => sum + customWeights[d], 0);
    
    const newWeights = { ...customWeights, [dimension]: newValue };
    
    // 按比例分配剩余权重
    if (currentOthersTotal > 0) {
      others.forEach(d => {
        newWeights[d] = (customWeights[d] / currentOthersTotal) * remaining;
      });
    } else {
      const equalShare = remaining / others.length;
      others.forEach(d => {
        newWeights[d] = equalShare;
      });
    }
    
    setCustomWeights(newWeights);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(customWeights);
  };

  const weightLabels = {
    income: '💰 实际收入',
    time: '⏰ 时间自由',
    development: '📈 职业发展',
    quality: '🌟 生活质量'
  };

  const weightDescriptions = {
    income: '税后工资 - 各项成本支出',
    time: '工作时长、通勤时间的影响',
    development: '公司前景、个人成长空间',
    quality: '工作氛围、加班频率等'
  };

  return (
    <div className="form-section">
      <Card className="border-0 shadow-sm">
        <Card.Body>
          <h3 className="mb-4">⚖️ 步骤 3: 调整评分权重（可选）</h3>
          <p className="text-muted mb-4">我们已根据您的个人情况推荐了权重配置，您也可以自定义调整</p>

          <Form onSubmit={handleSubmit}>
            <Form.Check
              type="switch"
              id="auto-weights-switch"
              label="使用智能推荐权重"
              checked={useAutoWeights}
              onChange={(e) => setUseAutoWeights(e.target.checked)}
              className="mb-4"
            />

            {useAutoWeights && (
              <Alert variant="info">
                <strong>💡 智能推荐说明：</strong>
                <ul className="mb-0 mt-2">
                  {personalInfo?.hasLoan && <li>检测到您有贷款，已提高"实际收入"权重</li>}
                  {personalInfo?.maritalStatus === 'married-kids' && <li>检测到您已婚有孩，已提高"时间自由"和"生活质量"权重</li>}
                  {personalInfo?.maritalStatus === 'married' && <li>检测到您已婚，已适当提高"时间自由"权重</li>}
                  {(personalInfo?.graduationYears === '0-1' || personalInfo?.careerStage === 'intern') && 
                    <li>检测到您是应届生/实习生，已提高"职业发展"权重</li>}
                </ul>
              </Alert>
            )}

            <div className="weight-slider">
              {Object.keys(customWeights).map(dimension => (
                <div key={dimension} className="mb-4">
                  <div className="weight-label">
                    <span>{weightLabels[dimension]}</span>
                    <span className="text-primary fw-bold">
                      {(customWeights[dimension] * 100).toFixed(0)}%
                    </span>
                  </div>
                  <Form.Range
                    value={customWeights[dimension]}
                    onChange={(e) => handleWeightChange(dimension, e.target.value)}
                    min="0"
                    max="1"
                    step="0.01"
                    disabled={useAutoWeights}
                  />
                  <Form.Text className="text-muted">
                    {weightDescriptions[dimension]}
                  </Form.Text>
                </div>
              ))}
            </div>

            <Alert variant="secondary" className="mt-4">
              <Row>
                <Col md={3} className="text-center">
                  <div className="fw-bold">💰 实际收入</div>
                  <div className="text-primary fs-4">{(customWeights.income * 100).toFixed(0)}%</div>
                </Col>
                <Col md={3} className="text-center">
                  <div className="fw-bold">⏰ 时间自由</div>
                  <div className="text-primary fs-4">{(customWeights.time * 100).toFixed(0)}%</div>
                </Col>
                <Col md={3} className="text-center">
                  <div className="fw-bold">📈 职业发展</div>
                  <div className="text-primary fs-4">{(customWeights.development * 100).toFixed(0)}%</div>
                </Col>
                <Col md={3} className="text-center">
                  <div className="fw-bold">🌟 生活质量</div>
                  <div className="text-primary fs-4">{(customWeights.quality * 100).toFixed(0)}%</div>
                </Col>
              </Row>
            </Alert>

            <div className="d-flex justify-content-between mt-4">
              <Button variant="secondary" onClick={onBack} size="lg">
                ← 上一步
              </Button>
              <Button variant="primary" type="submit" size="lg">
                查看结果 →
              </Button>
            </div>
          </Form>
        </Card.Body>
      </Card>
    </div>
  );
}

export default WeightAdjustment;
