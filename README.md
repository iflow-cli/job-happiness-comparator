# 🎯 工作幸福对比器

一个帮助你在多个工作机会中做出科学决策的 Web 应用。

## ✨ 功能特性

- 📋 **个人信息评估**：根据毕业年限、贷款、婚姻等因素智能调整权重
- 💼 **工作机会对比**：支持添加 2-5 个工作机会，全方位录入信息
- ⚖️ **智能权重系统**：自动推荐权重配置，也可自定义调整
- 📊 **可视化展示**：雷达图、柱状图直观对比，详细数据分析
- 🏆 **智能推荐**：综合评分并生成推荐理由
- 💾 **数据持久化**：自动保存到浏览器，刷新不丢失

## 🚀 在线体验

访问：[https://YOUR_GITHUB_USERNAME.github.io/job-happiness-comparator](https://YOUR_GITHUB_USERNAME.github.io/job-happiness-comparator)

## 📦 本地运行

### 前置要求

- Node.js 14+ 
- npm 或 yarn

### 安装步骤

```bash
# 克隆项目
git clone https://github.com/YOUR_GITHUB_USERNAME/job-happiness-comparator.git

# 进入项目目录
cd job-happiness-comparator

# 安装依赖
npm install

# 启动开发服务器
npm start
```

访问 http://localhost:3000 即可使用。

## 🌐 部署到 GitHub Pages

### 步骤 1：修改配置

编辑 `package.json`，将 `homepage` 字段改为你的 GitHub Pages 地址：

```json
"homepage": "https://你的GitHub用户名.github.io/job-happiness-comparator"
```

### 步骤 2：创建 GitHub 仓库

1. 在 GitHub 上创建一个新仓库，命名为 `job-happiness-comparator`
2. **不要**初始化 README、.gitignore 或 license

### 步骤 3：推送代码到 GitHub

```bash
# 初始化 git（如果还没有）
git init

# 添加所有文件
git add .

# 提交
git commit -m "Initial commit: Job Happiness Comparator"

# 添加远程仓库（替换为你的 GitHub 用户名）
git remote add origin https://github.com/YOUR_GITHUB_USERNAME/job-happiness-comparator.git

# 推送到 GitHub
git branch -M main
git push -u origin main
```

### 步骤 4：部署到 GitHub Pages

```bash
# 构建并部署
npm run deploy
```

等待几分钟后，访问 `https://你的GitHub用户名.github.io/job-happiness-comparator` 即可看到部署好的应用！

### 步骤 5：启用 GitHub Pages（如果需要）

1. 进入 GitHub 仓库的 Settings
2. 找到 Pages 选项
3. Source 选择 `gh-pages` 分支
4. 点击 Save

## 📱 使用说明

### 步骤 1：填写个人信息
- 选择毕业年限、职业阶段
- 填写婚姻状况
- 如有贷款，填写每月贷款金额

### 步骤 2：添加工作机会
- 至少添加 2 个工作机会
- 填写详细信息：
  - 薪资待遇（税后月薪、年终奖、补贴）
  - 成本支出（通勤时间、交通费、房租、生活成本）
  - 工作环境（工作时长、加班频率）
  - 主观评分（发展前景、工作氛围）

### 步骤 3：调整权重（可选）
- 系统会根据你的个人情况智能推荐权重
- 也可以手动调整四大维度的权重：
  - 💰 实际收入
  - ⏰ 时间自由
  - 📈 职业发展
  - 🌟 生活质量

### 步骤 4：查看结果
- 查看推荐的最佳工作选择
- 通过雷达图和柱状图对比所有工作
- 查看详细的数据分析和推荐理由

## 🧮 评分算法

### 实际收入得分
```
年总收入 = 月薪 × 12 + 月薪 × 年终奖月数 + 补贴 × 12
年总成本 = (交通费 + 房租 + 生活成本 + 贷款) × 12
实际收入 = 年总收入 - 年总成本
```

### 时间自由度得分
```
自由时间 = 168小时/周 - 工作时长 × 加班系数 - 通勤时间 × 10 - 睡眠时间(56小时)
```

### 职业发展得分
- 基于用户主观评分
- 考虑公司规模加成
- 根据职业阶段调整

### 生活质量得分
- 工作氛围基础分
- 通勤时间影响
- 加班频率影响

## 🛠️ 技术栈

- **前端框架**：React 19
- **UI 组件**：React Bootstrap + Bootstrap 5
- **图表库**：Chart.js + react-chartjs-2
- **构建工具**：Create React App
- **部署**：GitHub Pages

## 📄 开源协议

MIT License

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📧 联系方式

如有问题或建议，欢迎通过 GitHub Issues 联系。

---

⭐ 如果这个项目对你有帮助，欢迎给个 Star！