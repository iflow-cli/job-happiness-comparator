import React, { useState } from 'react';
import { Form, Button, Row, Col, Card } from 'react-bootstrap';

function PersonalInfoForm({ personalInfo, onSave }) {
  const [formData, setFormData] = useState(personalInfo || {
    graduationYears: '0-1',
    hasLoan: false,
    loanAmount: 0,
    maritalStatus: 'single',
    careerStage: 'intern'
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <div className="form-section">
      <Card className="border-0 shadow-sm">
        <Card.Body>
          <h3 className="mb-4">📋 步骤 1: 个人基本信息</h3>
          <p className="text-muted mb-4">请填写您的基本情况，这将帮助我们为您提供更准确的推荐</p>

          <Form onSubmit={handleSubmit}>
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>毕业年限</Form.Label>
                  <Form.Select
                    name="graduationYears"
                    value={formData.graduationYears}
                    onChange={handleChange}
                    required
                  >
                    <option value="0-1">应届生/1年内</option>
                    <option value="1-3">1-3年</option>
                    <option value="3-5">3-5年</option>
                    <option value="5+">5年以上</option>
                  </Form.Select>
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>职业阶段</Form.Label>
                  <Form.Select
                    name="careerStage"
                    value={formData.careerStage}
                    onChange={handleChange}
                    required
                  >
                    <option value="intern">实习生</option>
                    <option value="junior">初级员工</option>
                    <option value="mid">中级员工</option>
                    <option value="senior">高级员工</option>
                    <option value="manager">管理层</option>
                  </Form.Select>
                </Form.Group>
              </Col>
            </Row>

            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>婚姻状况</Form.Label>
                  <Form.Select
                    name="maritalStatus"
                    value={formData.maritalStatus}
                    onChange={handleChange}
                    required
                  >
                    <option value="single">单身</option>
                    <option value="married">已婚</option>
                    <option value="married-kids">已婚有孩</option>
                  </Form.Select>
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Check
                    type="checkbox"
                    name="hasLoan"
                    label="是否有贷款（房贷/车贷等）"
                    checked={formData.hasLoan}
                    onChange={handleChange}
                    className="mt-4"
                  />
                </Form.Group>
              </Col>
            </Row>

            {formData.hasLoan && (
              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>每月贷款金额（元）</Form.Label>
                    <Form.Control
                      type="number"
                      name="loanAmount"
                      value={formData.loanAmount}
                      onChange={handleChange}
                      placeholder="例如: 5000"
                      min="0"
                    />
                  </Form.Group>
                </Col>
              </Row>
            )}

            <div className="d-flex justify-content-end mt-4">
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

export default PersonalInfoForm;
