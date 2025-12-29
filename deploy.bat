@echo off
chcp 65001 >nul
echo ========================================
echo 🚀 工作幸福对比器 - 快速部署脚本
echo ========================================
echo.

echo 📝 步骤 1: 检查 Git 配置...
git --version >nul 2>&1
if errorlevel 1 (
    echo ❌ 错误: 未检测到 Git，请先安装 Git
    echo 下载地址: https://git-scm.com/downloads
    pause
    exit /b 1
)
echo ✅ Git 已安装

echo.
echo 📝 步骤 2: 检查是否已修改 package.json 中的 homepage...
findstr /C:"YOUR_GITHUB_USERNAME" package.json >nul
if not errorlevel 1 (
    echo ⚠️  警告: 请先修改 package.json 中的 homepage 字段
    echo 将 YOUR_GITHUB_USERNAME 替换为你的 GitHub 用户名
    pause
    exit /b 1
)
echo ✅ homepage 配置正确

echo.
echo 📝 步骤 3: 构建生产版本...
call npm run build
if errorlevel 1 (
    echo ❌ 构建失败，请检查错误信息
    pause
    exit /b 1
)
echo ✅ 构建成功

echo.
echo 📝 步骤 4: 部署到 GitHub Pages...
call npm run deploy
if errorlevel 1 (
    echo ❌ 部署失败，请检查错误信息
    echo 可能原因：
    echo 1. 还没有创建 GitHub 仓库
    echo 2. 还没有推送代码到 GitHub
    echo 3. 网络连接问题
    pause
    exit /b 1
)

echo.
echo ========================================
echo ✅ 部署成功！
echo ========================================
echo.
echo 🌐 你的应用将在几分钟后可以访问
echo 📱 访问地址请查看 package.json 中的 homepage 字段
echo.
echo 💡 提示：
echo - 首次部署可能需要等待 2-5 分钟
echo - 如果无法访问，请检查 GitHub 仓库的 Settings → Pages 设置
echo.
pause
