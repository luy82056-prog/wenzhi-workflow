<img src="docs/project-icon.png" width="64" height="64" alt="文枝图标">

# 文枝／汇智 Workflow

基于 Beav/RedBox 衍生的内容创作工作台。仓库收录可独立复用的交互模块、写作工作台改动补丁与历史说明。

## 快速开始

- 体验文枝：使用 [既有分发页](https://github.com/luyouq7/huizhi-workflow/releases) 中适用于自己系统的版本，设置自己的模型连接，再新建写作项目。
- 复用独立模块：`modules/` 可直接复制到 TypeScript 项目。`navigationGuards.ts`、`useModalFocus.ts` 需要 React，`writingAssistRequests.ts` 使用现代 Node.js 或浏览器自带的 AbortController。
- 应用工作台补丁：在你有权使用的文枝 2.12.1 源码（基线快照 `596d283`）根目录执行 `git apply --check /path/to/0001-writing-workspace-ux.patch`。检查成功后再运行 `git apply /path/to/0001-writing-workspace-ux.patch` 并走该源码自己的构建流程。

## 使用示例

用自己的素材导入项目，再依次整理底稿、生成平台稿、人工修改并确认定稿。补丁覆盖未保存内容拦截、切页后的草稿恢复、取消 AI 写作、表单保存保护与键盘焦点。

## 代码结构

- `modules/` 包含独立 TypeScript 功能。
- `patches/` 存放 2026 年 11 月对写作和配置交互的源码改动。补丁依赖匹配的应用源码。

## 开发过程

[查看开发历程](DEVELOPMENT.md)

## 许可与使用范围

独立模块采用 [MIT](modules/LICENSE)。衍生补丁保留[上游非商业许可](LICENSE)与 [Beav/RedBox 来源](https://github.com/Jamailar/Beav)。完整应用和分发包按各自条款提供。
