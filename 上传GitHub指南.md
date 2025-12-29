# 📤 上传到 GitHub Pages 完整指南

## 🎯 目标
将工作幸福对比器部署到 GitHub Pages，让其他人可以通过链接直接访问使用。

---

## 📋 准备工作

### 1️⃣ 安装 Git（如果还没有安装）

**下载地址：** https://git-scm.com/download/win

**安装步骤：**
1. 下载 Git for Windows
2. 运行安装程序，全部使用默认选项即可
3. 安装完成后，打开命令提示符（CMD）或 PowerShell
4. 输入 `git --version` 验证安装成功

### 2️⃣ 配置 Git 用户信息（首次使用）

打开命令提示符或 PowerShell，输入以下命令：

```bash
git config --global user.name "你的名字"
git config --global user.email "你的邮箱@example.com"
```

**注意：** 邮箱建议使用 GitHub 注册邮箱

---

## 🚀 上传步骤

### 步骤 1：修改 package.json 配置

1. 打开 `package.json` 文件
2. 找到 `"homepage"` 这一行
3. 将 `你的GitHub用户名` 替换为你的实际 GitHub 用户名

**示例：**
```json
"homepage": "https://zhangsan.github.io/job-happiness-comparator"
```

### 步骤 2：在 GitHub 上创建仓库

1. 登录 GitHub：https://github.com
2. 点击右上角的 `+` 号，选择 `New repository`
3. 填写仓库信息：
   - **Repository name:** `job-happiness-comparator`
   - **Description:** `工作幸福对比器 - 帮助你在多个工作机会中做出科学决策`
   - **Public/Private:** 选择 `Public`（公开）
   - **不要勾选** "Initialize this repository with a README"
4. 点击 `Create repository`

### 步骤 3：初始化本地 Git 仓库

打开命令提示符或 PowerShell，进入项目目录：

```bash
cd C:\Users\HE\job-happiness-comparator
```

执行以下命令：

```bash
# 初始化 Git 仓库
git init

# 添加所有文件到暂存区
git add .

# 提交代码
git commit -m "Initial commit: 工作幸福对比器，新增城市选择和智能税率计算功能"

# 设置主分支名称为 main
git branch -M main

# 添加远程仓库（替换 YOUR_USERNAME 为你的 GitHub 用户名）
git remote add origin https://github.com/YOUR_USERNAME/job-happiness-comparator.git

# 推送代码到 GitHub
git push -u origin main
```

**如果推送时需要登录：**
- 输入你的 GitHub 用户名
- 密码需要使用 **Personal Access Token**（不是 GitHub 密码）

**生成 Personal Access Token：**
1. GitHub 右上角头像 → Settings
2. 左侧菜单最下方 → Developer settings
3. Personal access tokens → Tokens (classic)
4. Generate new token → Generate new token (classic)
5. 勾选 `repo` 权限
6. 生成后复制 token（只显示一次，请保存好）

### 步骤 4：部署到 GitHub Pages

在项目目录中执行：

```bash
# 安装依赖（如果还没有安装）
npm install

# 构建并部署到 GitHub Pages
npm run deploy
```

**这个命令会自动：**
1. 构建生产版本（`npm run build`）
2. 将 build 文件夹推送到 `gh-pages` 分支
3. 完成部署

### 步骤 5：启用 GitHub Pages

1. 进入 GitHub 仓库页面
2. 点击 `Settings`（设置）
3. 左侧菜单找到 `Pages`
4. 在 `Source` 下拉菜单中选择 `gh-pages` 分支
5. 点击 `Save`

**等待 1-2 分钟后，你的网站就上线了！**

---

## 🌐 访问你的应用

部署成功后，访问地址为：

```
https://你的GitHub用户名.github.io/job-happiness-comparator
```

**示例：**
- 如果你的 GitHub 用户名是 `zhangsan`
- 访问地址就是：`https://zhangsan.github.io/job-happiness-comparator`

---

## 🔄 后续更新代码

当你修改代码后，想要更新线上版本：

```bash
# 1. 添加修改的文件
git add .

# 2. 提交修改
git commit -m "描述你的修改内容"

# 3. 推送到 GitHub
git push

# 4. 重新部署到 GitHub Pages
npm run deploy
```

---

## 📝 项目文件说明

### 必要文件（不要删除）
- `src/` - 源代码目录
- `public/` - 公共资源目录
- `package.json` - 项目配置
- `package-lock.json` - 依赖锁定文件
- `.gitignore` - Git 忽略规则
- `README.md` - 项目说明文档

### 可选文件（可以删除）
- `PROJECT_INFO.md` - 项目信息文档
- `DEPLOY.md` - 旧的部署文档
- `deploy.bat` - Windows 部署脚本
- `init-git.bat` - Windows Git 初始化脚本

### 自动生成的目录（已在 .gitignore 中）
- `node_modules/` - 依赖包（不上传）
- `build/` - 构建产物（不上传）

---

## ❓ 常见问题

### Q1: 部署后页面显示空白？
**A:** 检查 `package.json` 中的 `homepage` 是否配置正确，确保 GitHub 用户名拼写正确。

### Q2: npm run deploy 失败？
**A:** 
1. 确保已经执行 `git remote add origin ...` 添加了远程仓库
2. 确保已经安装了 `gh-pages` 包（`npm install` 会自动安装）
3. 确保有权限推送到该仓库

### Q3: 如何分享给别人使用？
**A:** 直接把访问链接发给对方即可：`https://你的用户名.github.io/job-happiness-comparator`

### Q4: 可以修改仓库名吗？
**A:** 可以，但需要同步修改：
1. GitHub 仓库设置中修改名称
2. `package.json` 中的 `homepage` 字段
3. 本地 git 远程地址：`git remote set-url origin 新地址`

---

## 🎉 完成！

恭喜你！现在任何人都可以通过链接访问你的工作幸福对比器了！

**分享链接时可以这样说：**
> "我做了一个工作幸福对比器，可以帮你科学地对比多个工作机会，支持选择城市自动计算税率。快来试试：https://你的用户名.github.io/job-happiness-comparator"

---

## 📞 需要帮助？

如果遇到问题：
1. 检查 GitHub Actions 日志（仓库的 Actions 标签页）
2. 查看浏览器控制台错误信息（F12）
3. 确认所有步骤都正确执行

祝你使用愉快！🚀
