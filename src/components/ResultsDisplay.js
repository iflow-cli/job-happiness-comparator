import React from 'react';
import { Card, Button, Row, Col, Badge, Table, Alert } from 'react-bootstrap';
import { Radar, Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title
} from 'chart.js';
import { generateRecommendation } from '../utils/scoreCalculator';

// 注册 Chart.js 组件
ChartJS.register(
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title
);

function ResultsDisplay({ jobs, results, weights, onBack, onReset }) {
  if (!results || results.length === 0) {
    return (
      <Alert variant="warning">
        <Alert.Heading>暂无数据</Alert.Heading>
        <p>请先添加工作机会并完成评分设置。</p>
        <Button variant="primary" onClick={onBack}>返回</Button>
      </Alert>
    );
  }

  const topResult = results[0];
  const recommendations = generateRecommendation(topResult, weights, null);

  // 准备雷达图数据
  const radarData = {
    labels: ['实际收入', '时间自由', '职业发展', '生活质量'],
    datasets: results.map((result, index) => ({
      label: result.job.name,
      data: [
        result.scores.income.score,
        result.scores.time.score,
        result.scores.development.score,
        result.scores.quality.score
      ],
      backgroundColor: index === 0 
        ? 'rgba(102, 126, 234, 0.2)' 
        : `rgba(${120 + index * 30}, ${100 + index * 20}, ${200 - index * 30}, 0.2)`,
      borderColor: index === 0 
        ? 'rgba(102, 126, 234, 1)' 
        : `rgba(${120 + index * 30}, ${100 + index * 20}, ${200 - index * 30}, 1)`,
      borderWidth: 2,
      pointBackgroundColor: index === 0 
        ? 'rgba(102, 126, 234, 1)' 
        : `rgba(${120 + index * 30}, ${100 + index * 20}, ${200 - index * 30}, 1)`
    }))
  };

  const radarOptions = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      r: {
        beginAtZero: true,
        max: 10,
        ticks: {
          stepSize: 2
        }
      }
    },
    plugins: {
      legend: {
        position: 'bottom'
      },
      title: {
        display: true,
        text: '多维度对比雷达图',
        font: {
          size: 16
        }
      }
    }
  };

  // 准备柱状图数据（总分对比）
  const barData = {
    labels: results.map(r => r.job.name),
    datasets: [{
      label: '综合得分',
      data: results.map(r => r.scores.total),
      backgroundColor: results.map((r, i) => 
        i === 0 ? 'rgba(102, 126, 234, 0.8)' : 'rgba(200, 200, 200, 0.6)'
      ),
      borderColor: results.map((r, i) => 
        i === 0 ? 'rgba(102, 126, 234, 1)' : 'rgba(150, 150, 150, 1)'
      ),
      borderWidth: 2
    }]
  };

  const barOptions = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      y: {
        beginAtZero: true,
        max: 10
      }
    },
    plugins: {
      legend: {
        display: false
      },
      title: {
        display: true,
        text: '综合得分对比',
        font: {
          size: 16
        }
      }
    }
  };

  return (
    <div className="form-section">
      <h3 className="mb-4">🎉 步骤 4: 对比结果</h3>

      {/* 推荐卡片 */}
      <Card className="border-0 shadow-lg mb-4 job-card winner">
        <Card.Body>
          <div className="d-flex justify-content-between align-items-center mb-3">
            <div>
              <h4 className="mb-0">
                🏆 推荐选择：{topResult.job.name}
              </h4>
              <Badge bg="success" className="mt-2">第 {topResult.rank} 名</Badge>
            </div>
            <div className="score-badge">
              {topResult.scores.total.toFixed(1)}/10
            </div>
          </div>

          <Alert variant="success" className="mb-3">
            <strong>推荐理由：</strong>
            <ul className="mb-0 mt-2">
              {recommendations.map((reason, index) => (
                <li key={index}>{reason}</li>
              ))}
            </ul>
          </Alert>

          <Row className="text-center">
            <Col xs={6} md={3}>
              <div className="fw-bold text-muted">实际收入</div>
              <div className="text-success fs-5">{topResult.scores.income.score.toFixed(1)}/10</div>
              <small className="text-muted">
                {(topResult.scores.income.details.netIncome / 10000).toFixed(1)}万/年
              </small>
            </Col>
            <Col xs={6} md={3}>
              <div className="fw-bold text-muted">时间自由</div>
              <div className="text-primary fs-5">{topResult.scores.time.score.toFixed(1)}/10</div>
              <small className="text-muted">
                {topResult.scores.time.details.freeTime.toFixed(0)}小时/周
              </small>
            </Col>
            <Col xs={6} md={3}>
              <div className="fw-bold text-muted">职业发展</div>
              <div className="text-warning fs-5">{topResult.scores.development.score.toFixed(1)}/10</div>
              <small className="text-muted">
                {topResult.job.developmentScore}/10分
              </small>
            </Col>
            <Col xs={6} md={3}>
              <div className="fw-bold text-muted">生活质量</div>
              <div className="text-info fs-5">{topResult.scores.quality.score.toFixed(1)}/10</div>
              <small className="text-muted">
                {topResult.job.atmosphereScore}/10分
              </small>
            </Col>
          </Row>
        </Card.Body>
      </Card>

      {/* 图表展示 */}
      <Row className="mb-4">
        <Col md={6}>
          <Card className="border-0 shadow-sm h-100">
            <Card.Body>
              <div className="chart-container">
                <Radar data={radarData} options={radarOptions} />
              </div>
            </Card.Body>
          </Card>
        </Col>
        <Col md={6}>
          <Card className="border-0 shadow-sm h-100">
            <Card.Body>
              <div className="chart-container">
                <Bar data={barData} options={barOptions} />
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* 详细对比表格 */}
      <Card className="border-0 shadow-sm mb-4">
        <Card.Body>
          <h5 className="mb-3">📊 详细对比表</h5>
          <div className="table-responsive">
            <Table striped bordered hover>
              <thead>
                <tr>
                  <th>排名</th>
                  <th>工作名称</th>
                  <th>综合得分</th>
                  <th>实际收入</th>
                  <th>时间自由</th>
                  <th>职业发展</th>
                  <th>生活质量</th>
                </tr>
              </thead>
              <tbody>
                {results.map((result) => (
                  <tr key={result.job.id} className={result.rank === 1 ? 'table-success' : ''}>
                    <td>
                      <Badge bg={result.rank === 1 ? 'success' : 'secondary'}>
                        {result.rank}
                      </Badge>
                    </td>
                    <td><strong>{result.job.name}</strong></td>
                    <td><strong>{result.scores.total.toFixed(2)}</strong></td>
                    <td>{result.scores.income.score.toFixed(2)}</td>
                    <td>{result.scores.time.score.toFixed(2)}</td>
                    <td>{result.scores.development.score.toFixed(2)}</td>
                    <td>{result.scores.quality.score.toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </div>
        </Card.Body>
      </Card>

      {/* 详细数据展开 */}
      <Card className="border-0 shadow-sm mb-4">
        <Card.Body>
          <h5 className="mb-3">💡 详细数据分析</h5>
          {results.map((result, index) => (
            <div key={result.job.id} className="mb-3">
              <h6 className="text-primary">
                {index + 1}. {result.job.name}
              </h6>
              <Row>
                <Col md={6}>
                  <small className="text-muted">
                    <strong>收入分析：</strong><br/>
                    年总收入: {(result.scores.income.details.annualIncome / 10000).toFixed(1)}万<br/>
                    年总成本: {(result.scores.income.details.annualCost / 10000).toFixed(1)}万<br/>
                    净收入: {(result.scores.income.details.netIncome / 10000).toFixed(1)}万
                  </small>
                </Col>
                <Col md={6}>
                  <small className="text-muted">
                    <strong>时间分析：</strong><br/>
                    工作时长: {result.scores.time.details.workHours.toFixed(1)}小时/周<br/>
                    通勤时间: {result.scores.time.details.commuteHours.toFixed(1)}小时/周<br/>
                    自由时间: {result.scores.time.details.freeTime.toFixed(1)}小时/周
                  </small>
                </Col>
              </Row>
            </div>
          ))}
        </Card.Body>
      </Card>

      {/* 操作按钮 */}
      <div className="d-flex justify-content-between mt-4">
        <Button variant="secondary" onClick={onBack} size="lg">
          ← 调整权重
        </Button>
        <Button variant="danger" onClick={onReset} size="lg">
          🔄 重新开始
        </Button>
      </div>
    </div>
  );
}

export default ResultsDisplay;
