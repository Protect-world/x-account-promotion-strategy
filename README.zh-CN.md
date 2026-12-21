# Code & Candles — 解锁 Arena Code

[English](README.md) | [简体中文](README.zh-CN.md)

一个单页引流漏斗，把 X（推特）上的互动转化为 Arena Code 的访问。访客必须先
提供 **@codeandcandles** 账号下一条真实推文的链接并完成关注，才能解锁直达链接。

> 与 Arena 官方无关联，这是一个独立的引导页。

## 漏斗流程

| 步骤 | 界面 | 行为 |
| --- | --- | --- |
| 1 | 粘贴推文链接 | 校验输入的 URL 是否为 `x.com/codeandcandles/status/<id>` 格式的真实推文（兼容 `twitter.com`、`www.` / `mobile.` 前缀及 `/photo/` / `/video/` 后缀）。 |
| 2 | 在 X 上关注 | 跳转至主页，引导点击小铃铛并选择「全部帖子」；未打开过主页链接前，确认按钮保持禁用。 |
| 3 | 解锁成功 | 展示 `https://arena.ai/code/direct`，支持一键复制和直达按钮。 |

<p align="center">
  <img src="docs/screenshots/step-1.png" width="720" alt="第 1 步 — 粘贴推文链接" />
</p>
<p align="center">
  <img src="docs/screenshots/step-2.png" width="720" alt="第 2 步 — 在 X 上关注" />
</p>
<p align="center">
  <img src="docs/screenshots/step-3.png" width="720" alt="第 3 步 — 解锁成功" />
</p>

## 设计思路

- **互动前置门槛** —— 要求真实推文链接，确保只有真正看过内容的读者才会到达
  目标站，同时为 X 账号带来回复、关注和通知订阅。
- **零后端** —— 校验和状态全部在浏览器端完成，整个应用构建为单个自包含 HTML
  文件，可部署在任意静态托管上。
- **无埋点、无 Cookie** —— 没有任何数据离开浏览器。

## 技术栈

- [React 19](https://react.dev/) + [TypeScript 5.9](https://www.typescriptlang.org/)
- [Vite 7](https://vite.dev/)，配合 `vite-plugin-singlefile`（产物为单个 HTML）
- [Tailwind CSS 4](https://tailwindcss.com/)，通过 `@tailwindcss/vite` 接入
- [lucide-react](https://lucide.dev/) 图标，DM Sans 可变字体

## 快速开始

需要 Node.js 22+ 和 pnpm 11+。

```bash
pnpm install
pnpm dev        # http://localhost:5173
pnpm build      # 产出单个自包含的 dist/index.html
pnpm preview    # 本地预览生产构建
```

### pnpm 11 注意事项

pnpm 11 默认拒绝依赖的构建脚本，未批准 esbuild 时 `pnpm install` 会以
`ERR_PNPM_IGNORED_BUILDS` 失败。本仓库已在 `pnpm-workspace.yaml` 中预先批准：

```yaml
allowBuilds:
  esbuild: true
```

## 自定义

所有漏斗常量集中在 [`src/App.tsx`](src/App.tsx) 顶部：

```ts
const handle = '@codeandcandles'
const profile = 'https://x.com/codeandcandles'
const destination = 'https://arena.ai/code/direct'
```

修改 `destination` 即可指向任意目标站；如果更换了账号，记得同步更新 `valid()`
里的正则。

## 目录结构

```
src/
  App.tsx         # 三步漏斗、链接校验、状态机
  main.tsx        # React 入口
  index.css       # Tailwind 引入 + 设计变量
  utils/cn.ts     # clsx + tailwind-merge 工具
docs/screenshots/ # README 预览图
public/valley.png # 卡片使用的像素风主视觉
```

## 许可

MIT —— 随意使用，注明出处更佳。
