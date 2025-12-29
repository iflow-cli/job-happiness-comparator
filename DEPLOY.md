# 🚀 快速部署指南

## 📝 部署前准备

### 1. 修改 package.json 中的 homepage

打开 `package.json`，找到这一行：

```json
"homepage": "https://YOUR_GITHUB_USERNAME.github.io/job-happiness-comparator",
```

将 `YOUR_GITHUB_USERNAME` 替换为你的 GitHub 用户名，例如：

```json
"homepage": "https://zhangsan.github.io/job-happiness-comparator",
```

## 🌐 部署步骤

### 方法一：完整部署（推荐首次使用）

#### 步骤 1：在 GitHub 创建仓库

1. 登录 GitHub
2. 点击右上角 `+` → `New repository`
3. 仓库名称填写：`job-happiness-comparator`
4. 选择 `Public`（公开）
5. **不要勾选** "Add a README file"
6. 点击 `Create repository`

#### 步骤 2：初始化本地仓库并推送

在项目目录下打开命令行，执行：

```bash
# 初始化 Git（如果还没有）
git init

# 添加所有文件
git add .

# 提交
git commit -m "Initial commit: Job Happiness Comparator"

# 添加远程仓库（替换为你的用户名）
git remote add origin https://github.com/YOUR_GITHUB_USERNAME/job-happiness-comparator.git

# 推送到 GitHub
git branch -M main
git push -u origin main
```

#### 步骤 3：部署到 GitHub Pages

```bash
npm run deploy
```

#### 步骤 4：访问你的应用

等待 1-2 分钟后，访问：
```
https://YOUR_GITHUB_USERNAME.github.io/job-happiness-comparator
```

### 方法二：更新部署（已创建仓库）

如果你已经完成了首次部署，后续更新只需：

```bash
# 1. 提交你的更改
git add .
git commit -m "Update: 描述你的更改"

# 2. 推送到 GitHub
git push

# 3. 重新部署
npm run deploy
```

## ⚠️ 常见问题

### 问题 1：git 命令不存在

**解决方案**：需要先安装 Git
- 下载地址：https://git-scm.com/downloads
- 安装后重启命令行

### 问题 2：npm run deploy 失败

**可能原因**：
1. 没有修改 package.json 中的 homepage
2. Git 仓库还没有创建或推送

**解决方案**：
1. 确认 package.json 中的 homepage 已修改
2. 确认已执行 `git push` 推送代码到 GitHub

### 问题 3：页面显示 404

**可能原因**：GitHub Pages 还没有生效

**解决方案**：
1. 等待 2-5 分钟
2. 检查 GitHub 仓库 Settings → Pages，确认 Source 是 `gh-pages` 分支
3. 清除浏览器缓存后重试

### 问题 4：页面显示但样式错乱

**可能原因**：homepage 配置不正确

**解决方案**：
1. 检查 package.json 中的 homepage 是否正确
2. 重新执行 `npm run build` 和 `npm run deploy`

## 🔧 手动配置 GitHub Pages

如果自动部署后页面无法访问，可以手动配置：

1. 进入你的 GitHub 仓库
2. 点击 `Settings` → `Pages`
3. Source 选择 `gh-pages` 分支
4. 文件夹选择 `/ (root)`
5. 点击 `Save`
6. 等待几分钟后访问你的链接

## 📱 分享你的应用

部署成功后，你可以：

1. 在 GitHub 仓库的 `About` 中添加网站链接
2. 分享链接给朋友：`https://你的用户名.github.io/job-happiness-comparator`
3. 在社交媒体上分享

## 🎉 恭喜！

你的工作幸福对比器已经成功部署到互联网上了！

任何人都可以通过你的链接访问和使用这个应用。
