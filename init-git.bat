@echo off
chcp 65001 >nul
echo ========================================
echo 📦 工作幸福对比器 - Git 初始化脚本
echo ========================================
echo.

echo 📝 步骤 1: 检查 Git 是否已安装...
git --version >nul 2>&1
if errorlevel 1 (
    echo ❌ 错误: 未检测到 Git，请先安装 Git
    echo 下载地址: https://git-scm.com/downloads
    pause
    exit /b 1
)
echo ✅ Git 已安装

echo.
echo 📝 步骤 2: 初始化 Git 仓库...
if exist .git (
    echo ⚠️  Git 仓库已存在，跳过初始化
) else (
    git init
    echo ✅ Git 仓库初始化成功
)

echo.
echo 📝 步骤 3: 添加所有文件...
git add .
echo ✅ 文件添加完成

echo.
echo 📝 步骤 4: 创建首次提交...
git commit -m "Initial commit: Job Happiness Comparator"
if errorlevel 1 (
    echo ⚠️  提交失败，可能是没有新的更改
) else (
    echo ✅ 提交成功
)

echo.
echo ========================================
echo 📌 下一步操作指南
echo ========================================
echo.
echo 1️⃣  在 GitHub 上创建新仓库:
echo    - 访问 https://github.com/new
echo    - 仓库名称: job-happiness-comparator
echo    - 选择 Public（公开）
echo    - 不要勾选 "Add a README file"
echo    - 点击 "Create repository"
echo.
echo 2️⃣  添加远程仓库并推送（替换为你的用户名）:
echo    git remote add origin https://github.com/YOUR_USERNAME/job-happiness-comparator.git
echo    git branch -M main
echo    git push -u origin main
echo.
echo 3️⃣  部署到 GitHub Pages:
echo    运行 deploy.bat 脚本
echo.
pause
