# HMI 前端编辑器

工业控制面板 HMI 的可视化编辑器和运行时前端。用户通过拖拽 Widget 设计面板布局，运行时通过数据点 ID 绑定实时数据驱动 Widget 渲染。

## Language

**HMI（人机界面）**:
工业控制面板的可视化界面，用于监控和操作设备状态。
_Avoid_: 人机交互界面、控制面板 UI

**Widget**:
面板上可拖拽的可视化元素，对应 x6 的自定义 Node。如仪表盘、液位罐、按钮、指示灯、文本标签。
_Avoid_: 组件、控件、图元、符号

**Data Point（数据点）**:
一个可绑定的实时数据源，对应 PLC 地址。属性包括 id、name、value、unit、min、max、customJson。
_Avoid_: 数据源、信号点、变量

**编辑器模式**:
设计时状态，用户在此模式下拖拽、配置 Widget，设计面板布局。
_Avoid_: 设计模式、编辑状态

**运行模式**:
实时状态，面板根据数据点的 value 变化驱动 Widget 渲染。与编辑器模式是独立的路由。
_Avoid_: 预览模式、实时模式

## Relationships

- 一个 **Widget** 绑定一个 **Data Point**（通过 dataPointId）
- 一个 **面板（Panel）** 包含多个 **Widget** 和多个 **Data Point**
- **编辑器模式** 和 **运行模式** 是独立路由，共享同一份面板 JSON 数据

## Example dialogue

> **Dev:** "用户在编辑器里拖了一个仪表盘 Widget，绑定了数据点 `temp_01`，保存后切到运行模式，仪表盘会自动显示 `temp_01` 的实时值吗？"
> **域专家:** "对，运行模式加载同一份 JSON，用 Mock 数据覆盖 dataPoints 里的 value，Widget 根据 dataPointId 找到对应数据点来渲染。"

## Flagged ambiguities

- "组件" 在前端语境里容易和 React 组件混淆 — 已统一使用 **Widget** 指代面板上的可视化元素
