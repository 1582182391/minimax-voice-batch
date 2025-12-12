# 🎙️ MiniMax 音色设计工作台

一个现代化的 Web UI 界面，用于与 [MiniMax 音色设计 API](https://platform.minimaxi.com) 交互，轻松生成定制化的 AI 音色。

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![GitHub Pages](https://img.shields.io/badge/demo-GitHub%20Pages-blue)](https://your-username.github.io/minimax-voice-design/)

## ✨ 特性

- 🎨 **现代化界面** - 深色主题配合渐变色彩和玻璃态效果
- 🚀 **批量生成** - 一次生成 1-10 个不同的音色
- 📝 **智能编辑器** - 实时字符计数和输入验证
- 🎭 **快速预设** - 内置 4 种常用音色模板
- 💾 **本地存储** - 自动保存配置，无需重复输入
- 🎵 **音频播放** - 内置播放器，即时试听效果
- 📥 **一键下载** - 轻松保存生成的音频文件

## 🖼️ 界面预览

![MiniMax Voice Design UI](screenshot.png)

## 🚀 快速开始

### 在线使用

访问 **[在线演示](https://your-username.github.io/minimax-voice-design/)**

### 本地运行

1. **克隆仓库**
   ```bash
   git clone https://github.com/your-username/minimax-voice-design.git
   cd minimax-voice-design
   ```

2. **打开界面**
   - 直接在浏览器中打开 `index.html` 文件
   - 或使用本地服务器：
     ```bash
     python3 -m http.server 8000
     # 访问 http://localhost:8000
     ```

3. **配置 API Key**
   - 在 [MiniMax 平台](https://platform.minimaxi.com/user-center/basic-information/interface-key) 获取 API Key
   - 在左侧配置面板输入您的 API Key

4. **开始创作**
   - 输入音色描述和试听文本
   - 或使用快速预设模板
   - 点击"开始生成"按钮

## 📖 使用指南

### 1. API Key 配置
- 在左侧面板输入您的 MiniMax API Key
- 点击眼睛图标可切换显示/隐藏
- API Key 会自动保存到本地存储

### 2. 设置生成次数
- 使用 +/- 按钮或直接输入（1-10）
- 批量生成多个音色以便对比选择

### 3. 编写 Prompt
- **音色描述**：详细描述您想要的音色特征
  - 例如：讲述悬疑故事的播音员，声音低沉富有磁性
- **试听文本**：用于生成音频的内容
  - 建议使用与应用场景相符的文本

### 4. 快速预设
点击预设按钮快速填充常用模板：
- 🎭 **悬疑播音** - 低沉磁性，营造紧张氛围
- 💝 **温柔女声** - 甜美柔和，温暖舒适
- ⚡ **活力主播** - 明亮有力，充满激情
- 🎓 **专业解说** - 沉稳权威，吐字清晰

### 5. 查看结果
- 生成的音色卡片显示在右侧面板
- 每个卡片包含 Voice ID、播放器和操作按钮
- 可下载音频文件或复制 Voice ID

## 🛠️ 技术栈

- **纯前端** - HTML5 + CSS3 + JavaScript (ES6+)
- **无依赖** - 无需 npm 或构建工具
- **API 集成** - MiniMax Voice Design API
- **本地存储** - localStorage 持久化配置
- **现代设计** - Flexbox/Grid 布局 + CSS 动画

## 📁 项目结构

```
minimax-voice-design/
├── index.html          # 主页面
├── style.css           # 样式文件
├── script.js           # 功能逻辑
├── README.md           # 项目说明
├── LICENSE             # 开源协议
└── 音色设计.md         # API 文档
```

## 💰 费用说明

- 使用本工具需要 MiniMax API Key
- 试听音频合成费用：**2 元/万字符**
- 具体计费详情请查看 [MiniMax 官方文档](https://platform.minimaxi.com)

## 🔒 隐私安全

- ✅ 所有数据仅保存在您的浏览器本地
- ✅ API Key 通过 HTTPS 直接发送到 MiniMax 服务器
- ✅ 不会上传或存储到任何第三方服务器
- ⚠️ 请勿在公共电脑上保存 API Key

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

1. Fork 本仓库
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启 Pull Request

## 📄 开源协议

本项目采用 [MIT](LICENSE) 协议开源。

## 🙏 致谢

- [MiniMax](https://platform.minimaxi.com) - 提供强大的音色设计 API
- [Google Fonts](https://fonts.google.com) - Inter 字体
- 所有为本项目做出贡献的开发者

## 📮 联系方式

- 提交 [Issue](https://github.com/your-username/minimax-voice-design/issues)
- 发送邮件至 your-email@example.com

## ⭐ Star History

如果这个项目对您有帮助，欢迎 Star ⭐

---

**免责声明**: 本项目为第三方工具，与 MiniMax 官方无关。使用前请确保遵守 MiniMax 服务条款。
