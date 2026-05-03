# HMI Editor 设计规范

工业控制面板 HMI 可视化编辑器的视觉设计标准。所有 UI 实现必须遵循此规范。

## 设计基调

**工业控制室美学** — 深色主题、高对比度、青蓝色荧光强调色，参考现代 SCADA 系统风格。

核心原则：
- 信息密度高，但层次分明
- 数据优先，视觉服务于功能
- 荧光感强调色突出可交互元素
- CRT 扫描线和暗角营造工业屏幕氛围

## 色彩系统

### 背景色阶（由深到浅）

| Token | 值 | 用途 |
|---|---|---|
| `--hmi-bg-deep` | `#080c10` | 最底层背景、画布底色 |
| `--hmi-bg-panel` | `#0d1117` | 面板背景（左右侧面板、工具栏） |
| `--hmi-bg-surface` | `#131920` | 面板内元素背景（输入框、图标容器） |
| `--hmi-bg-elevated` | `#1a2230` | 悬浮/激活状态背景 |
| `--hmi-bg-hover` | `#1f2b3a` | 悬停状态背景 |

### 主强调色：青蓝（Cyan）

| Token | 值 | 用途 |
|---|---|---|
| `--hmi-cyan` | `#00e5ff` | 主强调色（选中态、激活按钮、Logo） |
| `--hmi-cyan-dim` | `#00a0b0` | 次级强调（边框、网格线） |
| `--hmi-cyan-muted` | `#006670` | 淡化强调（分割线、辅助边框） |
| `--hmi-cyan-bg` | `rgba(0,229,255,0.08)` | 强调色背景（选中项底色） |
| `--hmi-cyan-glow` | `rgba(0,229,255,0.25)` | 发光效果 |
| `--hmi-cyan-glow-strong` | `rgba(0,229,255,0.5)` | 强发光效果 |

### 状态色

| Token | 值 | 用途 |
|---|---|---|
| `--hmi-amber` | `#ffb300` | 警告状态 |
| `--hmi-red` | `#ff3d3d` | 错误/报警 |
| `--hmi-green` | `#00e676` | 正常/在线/成功 |

每个状态色都有 `-dim` 变体（如 `--hmi-green-dim: #009950`），用于阴影和次要元素。

### 文本色阶

| Token | 值 | 用途 |
|---|---|---|
| `--hmi-text-heading` | `#e4ecf5` | 标题、重要文本 |
| `--hmi-text-bright` | `#c8d6e5` | 正文、Widget 名称 |
| `--hmi-text` | `#8b9bb0` | 次要文本、标签 |
| `--hmi-text-muted` | `#4a5568` | 占位符、辅助信息 |

### 边框色

| Token | 值 | 用途 |
|---|---|---|
| `--hmi-border` | `#1e2a38` | 默认边框、分割线 |
| `--hmi-border-bright` | `#2a3a4e` | 悬停边框 |
| `--hmi-border-glow` | `rgba(0,229,255,0.15)` | 选中/激活边框 |

## 字体

### 字体族

| Token | 值 | 用途 |
|---|---|---|
| `--font-ui` | `'Exo 2', 'Segoe UI', system-ui, sans-serif` | UI 元素（按钮、标签、标题） |
| `--font-data` | `'JetBrains Mono', 'Fira Code', ui-monospace, monospace` | 数据显示（数值、坐标、代码） |

### 字号规范

| 场景 | 字号 | 字重 | 字体 |
|---|---|---|---|
| 工具栏标题 | 15px | 600 | UI |
| 面板标题 | 11px | 600 | UI |
| Widget 名称 | 12px | 500 | UI |
| Widget 描述 | 10px | 400 | Data |
| 属性标签 | 11px | 400 | UI |
| 属性值 | 11px | 400 | Data |
| 缩放百分比 | 11px | 500 | Data |
| 状态文本 | 10px | 400 | Data |
| 坐标显示 | 10px | 400 | Data |

所有面板标题和分类标签使用 `text-transform: uppercase` + `letter-spacing: 1-1.5px`。

## 间距

| Token | 值 | 用途 |
|---|---|---|
| `--toolbar-h` | `48px` | 工具栏高度 |
| `--panel-left-w` | `220px` | 左侧面板宽度 |
| `--panel-right-w` | `260px` | 右侧面板宽度 |

### 内部间距规则

- 面板内边距：`12px 14px`
- Widget 项内边距：`8px 10px`
- Widget 项间距：`2px`
- 属性行间距：`6px 0`
- 工具栏按钮间距：`4px`
- 工具栏组间距：`8px padding, 4px margin`

## 圆角

| 场景 | 值 |
|---|---|
| 面板容器 | 无圆角 |
| Widget 图标容器 | `5px` |
| Widget 项 | `6px` |
| 按钮 | `4px` |
| 输入框 | `3px` |
| 模式切换容器 | `6px` |
| 模式切换按钮 | `4px` |

## 阴影

| Token | 值 | 用途 |
|---|---|---|
| `--shadow-glow` | `0 0 12px rgba(0,229,255,0.15), 0 0 4px rgba(0,229,255,0.1)` | 强调色发光（悬停按钮） |
| `--shadow-panel` | `0 2px 12px rgba(0,0,0,0.4), 0 0 1px rgba(0,229,255,0.05)` | 面板投影 |

## 动画

### 缓动曲线

| Token | 值 |
|---|---|
| `--ease-out` | `cubic-bezier(0.22, 1, 0.36, 1)` |
| `--duration-fast` | `120ms` |
| `--duration-normal` | `200ms` |

### 全局动画

| 动画名 | 效果 | 用途 |
|---|---|---|
| `hmi-fade-in` | `opacity 0→1` | 页面/面板入场 |
| `hmi-slide-up` | `opacity 0→1 + translateY 6px→0` | 面板延迟入场 |
| `hmi-pulse` | `opacity 1→0.5→1` (2s) | 状态指示灯呼吸 |
| `hmi-glow-breathe` | `box-shadow` 脉动 | 强调元素呼吸光效 |
| `scanline` | `translateY -100%→100vh` | CRT 扫描线效果 |

### 入场时序

- 编辑器整体：`0.4s` fade-in
- 左侧面板：`0.3s` slide-up，延迟 `0.1s`
- 画布区域：`0.5s` fade-in，延迟 `0.2s`
- 右侧面板：`0.3s` slide-up，延迟 `0.15s`
- 空状态提示：`0.6s` slide-up，延迟 `0.5s`

### 交互反馈

- 按钮悬停：背景色变化 + 边框出现
- 按钮点击：`scale(0.95)` + 背景加深
- Widget 项悬停：背景 + 边框 + 图标发光（`drop-shadow`）
- Widget 项点击拖拽：`scale(0.98)` + 强调色背景 + 边框发光
- 保存成功：边框变绿色，2 秒后恢复

## 画布设计

### 网格背景

双层网格，使用 CSS `repeating-linear-gradient` 实现：

- **小网格**：20px 间距，颜色 `rgba(0,229,255,0.04)`
- **大网格**：100px 间距，颜色 `rgba(0,229,255,0.08)`

### 氛围层

画布从上到下叠加 4 层效果：

1. **网格层**（`.canvas-grid`）：工业网格背景
2. **扫描线层**（`.canvas-scanline`）：CRT 扫描线，2px 透明 + 2px `rgba(0,0,0,0.03)` 交替
3. **暗角层**（`.canvas-vignette`）：中心透明→四角 `rgba(0,0,0,0.4)` 的径向渐变
4. **原点标记**：中心十字线 + 圆环，opacity 0.2

### 空状态

画布中心显示拖拽提示，包含图标 + 标题 + 副标题。

### 信息叠加

- 左下角：坐标显示（X: 0, Y: 0）
- 右下角：比例尺（100px 刻度条）

## 图标规范

- 所有图标使用内联 SVG
- `viewBox="0 0 24 24"`
- `stroke="currentColor"` + `strokeWidth="1.5"`
- `strokeLinecap="round"` + `strokeLinejoin="round"`
- 图标尺寸：工具栏 16px，Widget 面板 18px
- 图标容器：32x32px，背景 `--hmi-bg-surface`，边框 `--hmi-border`

## 滚动条

```css
::-webkit-scrollbar { width: 6px; }
::-webkit-scrollbar-track { background: transparent; }
::-webkit-scrollbar-thumb { background: var(--hmi-border-bright); border-radius: 3px; }
::-webkit-scrollbar-thumb:hover { background: var(--hmi-cyan-muted); }
```

## 响应式

| 断点 | 调整 |
|---|---|
| ≤1024px | 左侧面板缩至 180px，右侧面板缩至 200px，隐藏 Logo |
| ≤768px | 隐藏左右侧面板，只保留画布 |

## 禁止事项

- 不使用 Inter、Roboto、Arial 等通用字体
- 不使用紫色渐变白底等 AI 通用配色
- 不使用 `system-ui` 作为主字体（仅作 fallback）
- 不在深色主题上使用纯白文本（最高用 `--hmi-text-heading`）
- 不使用默认浏览器滚动条样式
