# GitHub 构建与发布

仓库：https://github.com/xiaohuizli/markdown-editor

源码和首页 README 在 `main` 分支，补充说明文档在 `docs` 分支。主分支推送和手动运行 `Build installers` 会构建安装包并保存在 Actions artifacts；推送版本标签（例如 `v1.6.0`）会在全部验证成功后自动生成 GitHub Release。

## 图标

新版图标由折页、字母 M 和铅笔组成。`public/assets/markdown-editor.svg` 是可编辑的矢量图标，也用于网页标签页。`desktop/assets/icon.png` 是 1024 像素桌面图标，Windows 构建用它生成安装程序图标。macOS 构建时通过 sips 和 iconutil 生成多分辨率 ICNS，仓库另保留一份 `desktop/assets/AppIcon.icns`。

## 构建

需要 Node.js 22.12 或更高版本，CI 使用 Node.js 24。

macOS：`npm ci && npm run desktop:build && npm run smoke:mac`。保持 Swift AppKit / WKWebView 宿主，分别在 Apple Silicon 与 Intel runner 上生成 DMG 和 app ZIP。v1.4.1 恢复独立的原生标题栏，网页位于标题栏下方，可直接拖动标题栏移动窗口。

Windows x64：`npm ci`、`npm run desktop:build:win`、`npm run smoke:win`。Electron 宿主复用原有 HTTP 服务、前端和 ripgrep 搜索，提供原生文件/文件夹选择、记录导出、菜单和拖放打开。NSIS 安装程序位于 `dist/windows/`。Windows 默认以每用户方式安装，支持更改安装目录，包含卸载入口。

## 验证范围

Linux 执行 Node.js 测试；macOS 两种架构和 Windows x64 分别运行打包后的真实桌面程序，验证界面启动、原生桥接及真实搜索；macOS 额外验证独立原生标题栏、可移动配置与非零标题栏高度。Windows 验证启动的是 NSIS 生成时的 `win-unpacked` 应用；不声称已经通过人工交互式安装向导验收。

macOS 使用 ad-hoc 签名，未进行 Apple 公证；Windows 未配置发行者签名。自动发布使用 GitHub Actions 临时令牌，不在仓库保存个人令牌或签名密钥。原始第三方界面资源来源记录见 `vendor/ASSET-PROVENANCE.md`，不将这些资源声明为本项目原创。

## 更名和升级

v1.6.0 将 MarkDesk 更名为 Markdown 文档查看编辑器。macOS 安装包使用 `MarkdownEditor-mac-arm64.dmg` 或 `MarkdownEditor-mac-x64.dmg`，Windows 安装包使用 `MarkdownEditor-1.6.0-win-x64-setup.exe`。macOS 文档角色为 Editor，安装不会强制更改默认打开方式。

macOS 沿用原有应用标识和窗口偏好键。新版示例独立存放在 `~/Library/Application Support/MarkdownEditor/Examples`，旧版示例仍在 `~/Library/Application Support/MarkDesk/Examples`。Windows 会依次检查当前版本、MarkDesk 和 Paper Search 的工作区设置。内部桥接协议和环境变量保持兼容。
