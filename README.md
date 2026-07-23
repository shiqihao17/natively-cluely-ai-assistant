<div align="center">
  <img src="assets/icon.png" width="140" alt="Natively Logo">

# Natively 中文本地化版

**面向会议、面试、演示和实时对话场景的桌面 AI 助手**

[简体中文](README.md) | [English](README.en.md)

[![License](https://img.shields.io/badge/许可证-个人及非商业使用-blue?style=flat-square)](LICENSE)
[![Platform](https://img.shields.io/badge/当前安装包-macOS%20Apple%20芯片-blueviolet?style=flat-square)](https://github.com/shiqihao17/natively-cluely-ai-assistant/releases)
[![Electron](https://img.shields.io/badge/Electron-桌面应用-47848F?style=flat-square&logo=electron&logoColor=white)](https://www.electronjs.org/)
[![Language](https://img.shields.io/badge/界面-简体中文-red?style=flat-square)](#中文本地化)

<p>
  <a href="https://github.com/shiqihao17/natively-cluely-ai-assistant/releases/latest/download/Natively-2.8.4-zh.1-arm64.dmg">
    <img src="https://img.shields.io/badge/直接下载-macOS%20Apple%20芯片%20DMG-007AFF?style=for-the-badge&logo=apple&logoColor=white" alt="下载 macOS Apple 芯片 DMG">
  </a>
  <a href="https://github.com/shiqihao17/natively-cluely-ai-assistant/releases/latest/download/Natively-2.8.4-zh.1-arm64.zip">
    <img src="https://img.shields.io/badge/备用下载-macOS%20Apple%20芯片%20ZIP-555555?style=for-the-badge&logo=apple&logoColor=white" alt="下载 macOS Apple 芯片 ZIP">
  </a>
</p>

**当前可直接下载版本：`v2.8.4-zh.1`，适用于 Apple M1/M2/M3/M4/M5 系列 Mac。**

[查看全部版本与安装说明](https://github.com/shiqihao17/natively-cluely-ai-assistant/releases)
</div>

> [!IMPORTANT]
> 本项目是基于 Natively 的个人、非商业中文本地化分支，并非 Natively 官方中文版。
>
> **This project is based on Natively, originally developed by Natively AI Private Limited.**

## 下载安装

1. 点击页面顶部的 **“直接下载 macOS Apple 芯片 DMG”**。
2. 打开下载的 DMG，将 `Natively.app` 拖入“应用程序”文件夹。
3. 首次启动时，如果 macOS 提示无法验证开发者，请在 Finder 中右键点击 Natively，选择“打开”并再次确认。

> [!NOTE]
> 当前安装包适用于 Apple 芯片 Mac，尚未经过 Apple 公证。Intel Mac 和 Windows 安装包暂未提供。

## 项目简介

Natively 是一个运行在桌面的实时 AI 助手，可结合语音、屏幕截图、会议上下文和参考资料生成回答与建议。它支持自带 API Key（BYOK），也可以连接 Ollama 等本地模型。

这个分支在保留原有功能的基础上，重点改善了简体中文用户的使用体验：

- 新增“跟随系统”语言选项，中文系统可自动显示简体中文
- 支持在设置中手动切换简体中文、English、日本語、Русский 和 Español
- 补充启动器、设置页、会议详情和悬浮搜索等核心界面的中文翻译
- 使用符合中文阅读习惯的日期、时间和全角标点格式
- 优化中文字体回退、行高和界面排版
- 在多个 Electron 窗口之间同步语言设置
- 保留英文回退机制，缺少翻译时仍能正常显示内容

## 主要功能

- **实时 AI 辅助**：根据对话上下文生成回答、建议和后续问题
- **双通道音频**：分别处理麦克风和系统音频
- **屏幕理解**：截取屏幕或指定区域并交给 AI 分析
- **会议记录**：保存、搜索和导出会议内容
- **多种工作模式**：适用于通用对话、技术面试、销售、招聘、课堂等场景
- **多模型支持**：可连接 Gemini、OpenAI、Claude、Groq、Ollama 及兼容 OpenAI 的接口
- **本地优先**：凭据和会议数据默认保存在本机
- **悬浮界面**：可调整透明度、鼠标穿透和快捷键
- **本地长期记忆**：支持 SQLite 向量检索及可选的 Hindsight 集成

## 中文本地化

### 切换为简体中文

1. 启动 Natively。
2. 打开“设置”。
3. 进入“通用”。
4. 找到“语言”。
5. 选择“简体中文”，或选择“跟随系统”。

语言偏好会保存在本机。选择“跟随系统”后，应用会根据操作系统语言自动选择已支持的界面语言；不支持的系统语言将回退到 English。

### 当前重点覆盖

- 启动器与搜索入口
- 通用设置与设置菜单
- 语言选择器
- 会议详情与日期时间
- 截图及常用快捷操作
- AI、音频、权限和更新相关的常用提示

部分专业术语、第三方服务名称以及尚未收录的文本会保留英文，以避免出现不可读的翻译键。

## 环境要求

- macOS 12 或更高版本，或 Windows 10/11
- Node.js 20 或更高版本
- Git
- Rust 工具链（构建原生音频模块时需要）
- 至少一个 AI 服务提供商，或已安装 Ollama
- 至少一个语音转文字服务提供商；也可使用本地 Whisper

推荐使用 8 GB 以上内存；如需运行本地大模型，建议使用 16 GB 或更多内存。

## 本地开发

### 1. 克隆项目

```bash
git clone https://github.com/shiqihao17/natively-cluely-ai-assistant.git
cd natively-cluely-ai-assistant
```

### 2. 安装依赖

```bash
npm install
```

安装过程会编译 Electron 所需的原生依赖，并下载部分本地模型资源，因此首次安装可能需要一些时间。

### 3. 配置环境变量

复制示例配置：

```bash
cp .env.example .env
```

然后按需填写 `.env`。至少配置一个云端模型 API Key，或启用本地 Ollama：

```env
# 任选一个或多个云端 AI 服务
GEMINI_API_KEY=your_key
OPENAI_API_KEY=your_key
CLAUDE_API_KEY=your_key
GROQ_API_KEY=your_key

# 可选：本地 Ollama
USE_OLLAMA=true
OLLAMA_MODEL=llama3.2
OLLAMA_URL=http://localhost:11434
```

语音转文字服务可选择 Groq、OpenAI Whisper、Deepgram、ElevenLabs、Azure、IBM Watson、Google Cloud，或应用内提供的本地 Whisper。

> [!WARNING]
> 不要将 `.env`、API Key、服务账号 JSON 或其他凭据提交到 GitHub。

### 4. 构建原生模块

```bash
npm run build:native
```

如果开发模式提示找不到 `better-sqlite3.node` 或其他 `.node` 文件，可重新执行：

```bash
npm run rebuild:native
```

### 5. 启动开发版

```bash
npm start
```

开发服务器默认启动 Electron 应用和 Vite 页面。主窗口未显示时，可按 `Command/Ctrl + B`。

### 6. 构建安装包

```bash
npm run dist
```

该命令会执行前端构建、TypeScript 检查、原生模块构建和 Electron 打包。

## 常用命令

| 命令 | 说明 |
| --- | --- |
| `npm start` | 启动完整的 Electron 开发环境 |
| `npm run dev` | 仅启动 Vite 前端开发服务器 |
| `npm run build` | 执行 TypeScript 与前端生产构建 |
| `npm run typecheck:electron` | 检查 Electron 主进程类型 |
| `npm test` | 运行主要自动化测试 |
| `npm run test:intelligence` | 运行智能引擎测试 |
| `npm run build:native` | 构建 Rust 原生模块 |
| `npm run rebuild:native` | 为 Electron 重新构建原生依赖 |
| `npm run dist` | 生成桌面安装包 |

## 默认快捷键

| 快捷键 | 功能 |
| --- | --- |
| `Command/Ctrl + B` | 显示或隐藏 Natively |
| `Command/Ctrl + Shift + B` | 切换鼠标穿透 |
| `Command/Ctrl + H` | 截取屏幕 |
| `Command/Ctrl + Shift + H` | 区域截图 |
| `Command/Ctrl + Shift + Enter` | 捕获屏幕并交给 AI 处理 |

快捷键可在应用设置中重新绑定。macOS 上部分功能需要授予“麦克风”“屏幕录制”或“辅助功能”权限。

## 技术架构

- React + TypeScript
- Vite
- Electron
- Tailwind CSS
- Rust 原生音频模块
- SQLite + sqlite-vec
- Node.js 自动化测试

主要目录：

```text
src/                 React 界面与本地化逻辑
electron/            Electron 主进程和核心服务
native-module/       Rust 原生模块
scripts/             构建、验证和打包脚本
tests/               自动化与端到端测试
assets/              图标、图片和应用资源
```

## 中文化实现说明

语言偏好和区域格式逻辑位于：

- `src/i18n.tsx`
- `src/lib/locale.ts`
- `src/i18n.zh.generated.ts`

界面文本通过 `t('English source text')` 查找翻译。未匹配的文本自动回退到英文。语言偏好存储在本机 `localStorage` 中，并会同步到使用相同存储分区的其他应用窗口。

中文相关测试位于：

```text
src/lib/__tests__/locale.test.mjs
```

## 隐私与负责任使用

- API Key 和应用数据默认保存在本机
- 使用云端 AI 或语音服务时，必要的请求内容会发送给你选择的服务商
- 使用本地模型可减少对云端服务的依赖
- 请遵守所在地区法律、学校规定、考试规则和工作场所政策
- 请勿将本项目用于欺骗、未经授权的监控或其他不当用途

## 已知限制

- 首次安装可能需要较长时间来编译原生模块和下载资源
- macOS 的麦克风和屏幕录制功能需要用户手动授权
- 未正确构建 `better-sqlite3` 时，应用仍可能打开，但会议历史无法持久化
- Linux 支持有限
- 中文本地化仍会随着界面变化持续补充

## 参与改进

欢迎通过 Issue 或 Pull Request 提交：

- 未翻译或翻译不自然的文本
- 中文排版问题
- macOS/Windows 兼容性问题
- 功能优化与错误修复
- 文档改进

提交前建议至少运行：

```bash
npm run build
node --test src/lib/__tests__/locale.test.mjs
```

## 上游项目与致谢

本项目基于 [Natively](https://github.com/Natively-AI-assistant/natively-cluely-ai-assistant)，原始项目由 **Natively AI Private Limited** 开发和维护。

感谢原项目维护者、贡献者及所有开源依赖的作者。本分支只针对个人及非商业用途提供中文本地化与体验优化，不代表上游官方立场。

## 许可证

本项目采用 [Natively Personal Use Source License v1.0](LICENSE)。它是“源码可用”许可证，并不是标准开源许可证。

你可以在遵守许可证的前提下，将代码用于个人、教育、研究和非商业目的。未经 Natively AI Private Limited 书面许可，不得将本项目或其衍生版本用于 SaaS、付费工具、商业产品、客户项目或其他营利活动。

公开分支必须保留原作者、许可证和以下归属声明：

> This project is based on Natively, originally developed by Natively AI Private Limited.

如需商业授权，请联系原项目方：`natively.contact@gmail.com`
