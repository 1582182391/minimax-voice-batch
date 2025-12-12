# 📦 GitHub 部署指南

本文档将指导您将 MiniMax 音色设计工作台部署到 GitHub Pages。

## 📋 前置要求

- GitHub 账号
- Git 已安装（检查：`git --version`）
- 基本的 Git 操作知识

## 🚀 部署步骤

### 1️⃣ 初始化本地 Git 仓库

打开终端，进入项目目录：

```bash
cd /Users/bytedance/Desktop/Minimax

# 初始化 Git 仓库
git init

# 添加所有文件
git add index.html style.css script.js README.md LICENSE .gitignore

# 提交
git commit -m "Initial commit: MiniMax Voice Design UI"
```

### 2️⃣ 创建 GitHub 仓库

1. 访问 [GitHub](https://github.com)
2. 点击右上角的 "+" 按钮，选择 "New repository"
3. 填写仓库信息：
   - **Repository name**: `minimax-voice-design` （或您喜欢的名称）
   - **Description**: `🎙️ 现代化的 MiniMax 音色设计 Web UI`
   - **Public** 或 **Private**（Public 才能使用免费的 GitHub Pages）
   - ❌ 不要勾选 "Initialize this repository with a README"
4. 点击 "Create repository"

### 3️⃣ 推送代码到 GitHub

复制 GitHub 提供的命令（替换 `your-username` 为您的 GitHub 用户名）：

```bash
# 添加远程仓库
git remote add origin https://github.com/your-username/minimax-voice-design.git

# 重命名主分支为 main（如果还是 master）
git branch -M main

# 推送到 GitHub
git push -u origin main
```

### 4️⃣ 配置 GitHub Pages

1. 在 GitHub 仓库页面，点击 **Settings**
2. 在左侧菜单中找到 **Pages**
3. 在 "Build and deployment" 部分：
   - **Source**: 选择 "Deploy from a branch"
   - **Branch**: 选择 `main` 分支，文件夹选择 `/ (root)`
4. 点击 **Save**

### 5️⃣ 等待部署完成

- GitHub Pages 会自动开始构建
- 几分钟后，页面会显示您的网站 URL
- 通常格式为：`https://your-username.github.io/minimax-voice-design/`

### 6️⃣ 访问您的网站

打开浏览器访问：
```
https://your-username.github.io/minimax-voice-design/
```

🎉 恭喜！您的 MiniMax 音色设计工作台已成功部署！

## 🔄 更新网站

当您修改了代码后，使用以下命令推送更新：

```bash
# 查看修改的文件
git status

# 添加修改的文件
git add .

# 提交更改
git commit -m "描述您的更改"

# 推送到 GitHub
git push
```

GitHub Pages 会自动重新部署（通常需要 1-2 分钟）。

## 🛠️ 故障排除

### 问题 1: 页面显示 404
- 确认 GitHub Pages 已启用
- 检查分支和文件夹设置是否正确
- 等待几分钟，部署可能需要时间

### 问题 2: 样式或脚本未加载
- 检查文件路径是否正确
- 确保所有文件都已提交并推送

### 问题 3: API 调用失败（CORS 错误）
- 这是正常的，因为浏览器的安全策略
- MiniMax API 支持跨域请求，应该不会有问题
- 如果仍有问题，检查 API Key 是否正确

## 📝 自定义域名（可选）

如果您有自己的域名：

1. 在仓库根目录创建 `CNAME` 文件
2. 文件内容为您的域名，例如：`voice.yourdomain.com`
3. 在域名提供商处添加 DNS 记录：
   - 类型：`CNAME`
   - 名称：`voice` （或您想要的子域名）
   - 值：`your-username.github.io`
4. 提交并推送 `CNAME` 文件
5. 在 GitHub Pages 设置中，"Custom domain" 填入您的域名

## 🔒 安全提示

- ⚠️ 不要在代码中硬编码 API Key
- ⚠️ README 中的示例应该使用占位符
- ✅ 用户在浏览器中输入自己的 API Key
- ✅ API Key 保存在用户本地的 localStorage

## 📊 更新 README

部署完成后，记得更新 README.md 中的链接：

1. 将 `your-username` 替换为您的 GitHub 用户名
2. 将 `your-email@example.com` 替换为您的联系邮箱
3. 提交并推送更新

## 🎯 下一步

- 📸 添加截图到 README
- ⭐ 在仓库首页添加 Topics（如：minimax, voice-design, webui）
- 🔗 分享您的项目链接
- 📝 撰写博客介绍您的项目

---

**需要帮助？** 查看 [GitHub Pages 官方文档](https://docs.github.com/en/pages)
