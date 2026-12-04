<div align="center">

# 🏢 Ziegler Campus Navigator

**Albert Ziegler GmbH · 金根工厂交互式工作场所地图**

![Version](https://img.shields.io/badge/version-2.0.0-9b111e?style=for-the-badge)
![React](https://img.shields.io/badge/React-18-61dafb?style=for-the-badge&logo=react&logoColor=white)
![License](https://img.shields.io/badge/license-Internal-071b33?style=for-the-badge)
![Languages](https://img.shields.io/badge/i18n-DE%20%7C%20EN%20%7C%20ZH-22c55e?style=for-the-badge)
![Loop Ready](https://img.shields.io/badge/Microsoft%20Loop-Ready-6264a7?style=for-the-badge&logo=microsoft)

*一套单文件 React 应用 —— 可视化、可编辑、可导出的园区工位管理平台。*

</div>

---

## 📚 目录

- [项目简介](#-项目简介)
- [核心亮点](#-核心亮点)
- [界面预览](#-界面预览)
- [功能全景](#-功能全景)
- [快速开始](#-快速开始)
- [项目架构](#-项目架构)
- [使用指南](#-使用指南)
- [多语言支持](#-多语言支持)
- [数据模型](#-数据模型)
- [导入与导出](#-导入与导出)
- [深链与集成](#-深链与集成)
- [Microsoft Loop / Teams 集成](#-microsoft-loop--teams-集成)
- [键盘快捷键](#-键盘快捷键)
- [主题与可访问性](#-主题与可访问性)
- [性能与存储](#-性能与存储)
- [常见问题](#-常见问题)
- [路线图](#-路线图)
- [许可与归属](#-许可与归属)

---

## 🎯 项目简介

**Ziegler Campus Navigator** 是为 Albert Ziegler GmbH 金根工厂打造的**交互式园区地图与工位规划系统**。它把原本抽象的楼栋编号（G1、G2、H1…）变成了可点、可拖、可编辑的数字化视图，帮助 HR、Facility Management 和员工本人快速定位每一位同事的座位。

> 💡 **一句话总结**：在浏览器里"看见"整个工厂 —— 楼栋 → 楼层 → 工位 → 人。

### 适用场景

| 场景 | 使用者 | 价值 |
|---|---|---|
| 🆕 新员工入职 | HR / Onboarding | 一键查人查座位 |
| 🏗️ 办公区改造 | Facility Mgmt | 拖拽试排工位布局 |
| 📊 空间利用率分析 | 管理层 | 实时占用率仪表盘 |
| 📱 现场导航 | 全体员工 | 手机扫码查座位 |
| 📤 数据归档 | 行政 | 一键导出 JSON / CSV |

---

## ✨ 核心亮点

<table>
<tr>
<td width="50%">

### 🌐 三语原生
- 🇩🇪 Deutsch · 🇬🇧 English · 🇨🇳 中文
- 一键切换 · URL 参数 · 自动记忆

### 🎨 Seatty+ 视觉体验
- Light / Dark / Auto 主题
- 玻璃拟态卡片、渐变 Hero
- Framer Motion 顺滑过渡

### 📱 全端适配
- 桌面：侧边栏 + 大画布
- 移动：抽屉 + 横向楼层 Chip
- 触控：双指缩放 + 单指拖拽

</td>
<td width="50%">

### 🛠️ 专业编辑能力
- 工位 **拖拽 / 旋转 / 缩放**
- 多选 · 批量复制 · 6 向对齐
- 50 步 **撤销 / 重做**

### 🔵 Microsoft Loop Ready
- Teams SDK 初始化（可选）
- 深链跳转 `?b=G1&lang=zh`
- localStorage 持久化

### 📦 数据自由
- **JSON** 完整备份
- **CSV** 表格式导出
- **打印** → 直接生成 PDF

</td>
</tr>
</table>

---

## 🖼️ 界面预览

### ① 园区总览（Lageplan）

```
┌──────────────────────────────────────────────────────────┐
│  ⌂  ZIEGLER Campus          🔍 Suche…   🌐 ☀ ⤴           │
├────────────┬─────────────────────────────────────────────┤
│  ○ Lageplan│  ╔══════════════════════════════════════╗   │
│  ● G1       │  ║   数字工作场所地图                    ║   │
│  ○ Analyse  │  ║   在金根工厂轻松规划工位               ║   │
│  ○ Settings │  ║   [打开 G1]  [查看地图]                ║   │
│             │  ╚══════════════════════════════════════╝   │
│  ┌────────┐│  ┌──────────┬──────────┬──────────┐        │
│  │ 建筑  34││  │系统就绪  │交互式规划│34 在用建筑│        │
│  │工位 128││  └──────────┴──────────┴──────────┘        │
│  │员工  96││  ┌────────────────────────────────────┐    │
│  │占用 75%││  │   🗺️  车间平面图（可缩放/拖拽）      │    │
│  └────────┘│  │      [G1][G2][H1]  [Z1]  [F4]     │    │
│             │  │      [C1][C3][A]   [N1][O]        │    │
│  ┌────────┐│  └────────────────────────────────────┘    │
│  │G1   3 层││                                              │
│  │G2   2 层││                                              │
│  │H1   1 层││                                              │
│  └────────┘│                                              │
└────────────┴─────────────────────────────────────────────┘
```

### ② 楼层编辑（Floor Plan）

```
┌──────────────────────────────────────────────────────────┐
│ ← 返回园区  │  🏢 建筑 G1                                │
│             │  [编辑建筑]  [+ 添加楼层]                    │
├────────────┬─────────────────────────────────────────────┤
│  📚 楼层    │  G1 · 1 楼                                  │
│  ▸ 1 楼 5 桌│  [🔍- 100% 🔍+] [复制][⬅↔➡↕⬍⬌]           │
│  ▸ 2 楼 8 桌│  ┌──────────────────────────────────────┐ │
│  ▸ 3 楼 4 桌│  │ ┌────────┐ ┌────────┐ ┌────────┐    │ │
│             │  │ │ Desk 01│ │ Desk 02│ │ Desk 03│    │ │
│  [+ 新楼层] │  │ │Jianao L│ │ Anna M │ │ (空)   │    │ │
│             │  │ │✎ ⟲ ⟳ 🗑│ │✎ ⟲ ⟳ 🗑│ │  +员工 │    │ │
│             │  │ └────────┘ └────────┘ └────────┘    │ │
│             │  │ ┌────────────────────────────────┐  │ │
│             │  │ │ Desk 04 · Max Mustermann       │  │ │
│             │  │ │ max@ziegler.de · 335           │  │ │
│             │  │ │  🔄 可拖拽 / 可旋转 / 可缩放    │  │ │
│             │  │ └────────────────────────────────┘  │ │
│             │  └──────────────────────────────────────┘ │
└────────────┴─────────────────────────────────────────────┘
```

### ③ 数据分析（Analytics）

```
┌──────────────┬──────────────┬──────────────┬──────────────┐
│  总工位      │   已占用     │    空闲      │   使用率     │
│    128       │     96       │      32      │     75%      │
└──────────────┴──────────────┴──────────────┴──────────────┘

各建筑分布
  G1  ████████████████████░░░░  32 / 40
  G2  ██████████████░░░░░░░░░░  24 / 32
  H1  ██████████████████░░░░░░  18 / 24
  F4  ████████████░░░░░░░░░░░░  14 / 20
  Z1  ██████░░░░░░░░░░░░░░░░░░   8 / 12
```

---

## 🚀 功能全景

<div align="center">

| 分类 | 功能 | 状态 |
|:----:|------|:----:|
| 🏢 | 建筑新增 / 编辑 / 删除 | ✅ |
| 🧱 | 楼层新增 / 删除 / 切换 | ✅ |
| 🪑 | 工位新增 / 拖拽 / 旋转 / 缩放 | ✅ |
| 👤 | 员工分配 / 姓名 / 邮箱 / 电话 | ✅ |
| 🔀 | 多选 · 批量复制 · 6 向对齐 | ✅ |
| ↩️ | 撤销 / 重做（50 步） | ✅ |
| 🔍 | 全局搜索（人 / 部门 / 座位） | ✅ |
| 📊 | 使用率分析仪表盘 | ✅ |
| 🌐 | 三语切换（DE / EN / ZH） | ✅ |
| 🌓 | 主题（Light / Dark / Auto） | ✅ |
| 📤 | 导出 JSON / CSV / 打印 | ✅ |
| 📥 | 导入 JSON | ✅ |
| 🔗 | 深链（`?b=G1&lang=zh`） | ✅ |
| 📱 | 响应式 + 触控手势 | ✅ |
| ⌨️ | 8 个快捷键 | ✅ |
| ♿ | ARIA · 焦点环 · 减弱动效 | ✅ |
| 🔵 | Teams SDK 初始化 | ✅ |
| 💾 | localStorage 自动持久化 | ✅ |

</div>

---

## ⚡ 快速开始

### 前置条件

- **Node.js** ≥ 18
- **npm** ≥ 9（或 pnpm / yarn）
- 现代浏览器（Chrome / Edge / Safari / Firefox）

### 安装 & 运行

```bash
# 1. 创建 Vite 项目（如果从零开始）
npm create vite@latest ziegler-campus -- --template react

# 2. 进入目录
cd ziegler-campus

# 3. 把 App.jsx 替换为本项目提供的单文件代码
#    （文件路径：src/App.jsx）

# 4. 安装依赖
npm install react react-dom framer-motion lucide-react

# 5. 启动开发服务器
npm run dev
```

打开 👉 `http://localhost:5173`

### 生产构建

```bash
npm run build
# 产物位于 dist/，可直接部署到任意静态服务器
```

### 依赖清单

```json
{
  "dependencies": {
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "framer-motion": "^11.3.0",
    "lucide-react": "^0.400.0",
    "@microsoft/teams-js": "^2.24.0"
  }
}
```

> 💡 `@microsoft/teams-js` 是**可选依赖**，不安装也能运行（代码用 `try/catch` 动态加载）。

---

## 🏗️ 项目架构

本项目刻意采用**单文件架构**，专为 Microsoft Loop、Teams 和 CodePen 这类嵌入式环境优化。

```
src/
└── App.jsx          ← 📄 唯一主文件（约 1900 行）
    ├── UI Primitives       Card / Button / Input / Modal
    ├── i18n                T (de/en/zh) + createT() + detectLang()
    ├── Constants           INITIAL_BUILDINGS / INITIAL_DATA
    ├── Utils               uid / loadJSON / downloadBlob
    ├── Export/Import       exportJSON / exportCSV / parseDeepLink
    ├── Teams Bridge        initTeams（可选，try/catch 加载）
    ├── Main Component      ZieglerCampusNavigator（默认导出）
    └── Sub-components      Hero / StatusCard / Analytics
                            CameraViewport / FloorPlan
                            LangSwitcher / Empty
```

### 数据流

```mermaid
flowchart LR
    A[用户操作] --> B[mutate()]
    B --> C[pushHistory 快照]
    C --> D[setBuildings / setData]
    D --> E[useEffect 监听]
    E --> F[localStorage 持久化]
    D --> G[重渲染 UI]
    G --> A
```

### 状态分区

| 状态 | 类型 | 说明 |
|---|---|---|
| `buildings` | `Array` | 建筑列表（id / x / y / w / h） |
| `data` | `Object` | `{ buildingId: [{ floor, desks }] }` |
| `selected` | `String?` | 当前建筑 ID |
| `floorId` | `String?` | 当前楼层 ID |
| `view` | `"map" \| "building" \| "analytics"` | 视图路由 |
| `lang` | `"de" \| "en" \| "zh"` | 当前语言 |
| `theme` | `"light" \| "dark" \| "auto"` | 主题 |
| `history` | `{ past, future }` | 撤销 / 重做栈 |

---

## 📘 使用指南

### 1️⃣ 查看建筑

1. 打开首页 → 在园区地图上点击任意楼栋
2. 或左侧边栏点建筑编号
3. 或按 `⌘K / Ctrl+K` 搜索任意同事

### 2️⃣ 添加建筑

```
点击顶部 [+ 建筑] 按钮
       ↓
填写编号（如 M1）+ 位置/大小（百分比）
       ↓
点击 [保存]
```

> ⚠️ 位置与大小使用**百分比坐标**（0–100），与地图尺寸无关，因此不同屏幕都能保持一致布局。

### 3️⃣ 编辑工位

| 操作 | 方式 |
|:---:|------|
| 添加 | 点击 [+ 工位] |
| 拖动 | 按住工位标题栏拖动 |
| 旋转 | 顶部 ⟲ / ⟳ 按钮（每次 90°） |
| 缩放 | 底部 🔍- / 🔍+ 按钮（每次 ±20%） |
| 自由缩放 | 拖动右下角橙色手柄 |
| 编辑 | 点击工位内姓名 |
| 删除 | 顶部 🗑 按钮 |

### 4️⃣ 批量操作

1. 按住 `Ctrl / ⌘` 点击多个工位 → **多选**
2. 使用工具栏：
   - **复制**：等距偏移 3% 生成副本
   - **对齐**：左/中/右/上/中/下 6 种方式
   - **清除选择**：一键取消

### 5️⃣ 撤销 / 重做

- 点击顶部 ⟲ / ⟳ 按钮
- 或 `⌘Z / Ctrl+Z` · `⌘Y / Ctrl+Y`
- 最多回退 **50** 步

---

## 🌐 多语言支持

### 三种切换方式

```javascript
// 方式 1：URL 参数（分享给外籍同事）
https://your-host/?lang=zh
https://your-host/?lang=en
https://your-host/?lang=de

// 方式 2：界面右上角 🌐 图标
// 方式 3：设置面板 → 语言
```

### 优先级

```
URL 参数  >  localStorage  >  浏览器语言  >  默认（de）
```

### 新增语言

```js
// 1. 在 LANGUAGES 数组中加一项
{ code: "fr", name: "Français", flag: "🇫🇷" }

// 2. 在 T 对象中补齐翻译
T.fr = {
  brand: { title: "ZIEGLER Campus", ... },
  hero: { title: "Planifiez votre espace de travail...", ... },
  // ...其他 key
};

// 3. 完成，UI 会自动出现法语选项
```

---

## 🗃️ 数据模型

### 建筑（Building）

```typescript
interface Building {
  id: string;      // "G1" — 唯一标识，自动大写
  x:  number;      // 0–100 百分比（相对地图宽度）
  y:  number;      // 0–100 百分比（相对地图高度）
  w:  number;      // 宽度百分比
  h:  number;      // 高度百分比
}
```

### 楼层（Floor）

```typescript
interface Floor {
  id:    string;   // uuid
  name:  string;   // "1. Stock / Einkauf"
  desks: Desk[];
}
```

### 工位（Desk）

```typescript
interface Desk {
  id:       string;        // uuid
  name:     string;        // "Desk 01"
  x:        number;        // 0–100
  y:        number;        // 0–100
  w:        number;        // 5–60 百分比
  h:        number;        // 5–60 百分比
  rotation: 0 | 90 | 180 | 270;
  person:   Person | null;
}

interface Person {
  name:  string;
  email: string;
  phone: string;
}
```

### 完整数据结构

```js
{
  buildings: [
    { id: "G1", x: 38.2, y: 55.5, w: 20.3, h: 10.1 },
    // ...
  ],
  data: {
    G1: [
      {
        id: "floor-g1-1",
        name: "1. Stock / Einkauf",
        desks: [
          {
            id: "desk-demo",
            name: "Desk 01",
            x: 8, y: 12, w: 18, h: 14,
            rotation: 0,
            person: {
              name: "Jianao Li",
              email: "jianao.li@ziegler.de",
              phone: "334"
            }
          }
        ]
      }
    ]
  }
}
```

---

## 📤 导入与导出

### 导出

<div align="center">

| 格式 | 用途 | 触发 |
|:---:|------|------|
| **JSON** | 完整备份 · 迁移 · 备份恢复 | 设置 → 导出 JSON |
| **CSV** | Excel 分析 · 审计报表 | 设置 → 导出 CSV |
| **打印** | 生成 PDF · 张贴在墙上 | `⌘P / Ctrl+P` |

</div>

#### CSV 字段

```csv
Building,Floor,Desk,Name,Email,Phone,Rot,X,Y,W,H
G1,1. Stock / Einkauf,Desk 01,Jianao Li,jianao.li@ziegler.de,334,0,8,12,18,14
```

### 导入

1. 设置面板 → **导入 JSON**
2. 选择之前导出的 `.json` 文件
3. **当前数据将被覆盖**（建议先导出备份）

#### 导入格式校验

```js
// 必须有 buildings 和 data 两个字段
{
  "version": 2,
  "exportedAt": "2026-12-04T10:00:00Z",
  "buildings": [...],
  "data": { ... }
}
```

---

## 🔗 深链与集成

### URL 参数

| 参数 | 说明 | 示例 |
|:---:|------|------|
| `b` | 建筑编号 | `?b=G1` |
| `f` | 楼层 ID | `?b=G1&f=floor-g1-1` |
| `d` | 工位 ID | `?b=G1&d=desk-demo` |
| `lang` | 语言 | `?lang=zh` |

### 组合示例

```
https://your-host/?b=G1&lang=zh         → 打开 G1 · 中文界面
https://your-host/?b=G2&f=floor-2-1    → 打开 G2 · 2 楼
https://your-host/?lang=en             → 英文界面
```

### 分享按钮

点击顶部 ⤴ 图标会自动生成当前视图的完整深链并复制到剪贴板。

---

## 🔵 Microsoft Loop / Teams 集成

### 部署步骤

#### 1. 构建静态站

```bash
npm run build
# → dist/
```

#### 2. 部署到静态托管

任选其一：
- **Azure Static Web Apps**
- **SharePoint Online**（`SiteAssets/campus/`）
- **IIS / nginx**
- **GitHub Pages**

记下 URL，比如 `https://campus.ziegler.de/`。

#### 3. 创建 Teams App 清单

新建 `manifest.json`：

```json
{
  "$schema": "https://developer.microsoft.com/en-us/json-schemas/teams/v1.17/MicrosoftTeams.schema.json",
  "manifestVersion": "1.17",
  "version": "2.0.0",
  "id": "REPLACE-WITH-NEW-GUID",
  "packageName": "de.ziegler.campus",
  "developer": {
    "name": "Albert Ziegler GmbH",
    "websiteUrl": "https://www.ziegler.de",
    "privacyUrl": "https://www.ziegler.de/datenschutz",
    "termsOfUseUrl": "https://www.ziegler.de/agb"
  },
  "name": {
    "short": "Ziegler Campus",
    "full": "Ziegler Campus Navigator"
  },
  "description": {
    "short": "Interactive workplace map for the Giengen plant.",
    "full": "Interactive workplace map for the Albert Ziegler GmbH Giengen plant."
  },
  "icons": {
    "color": "color.png",
    "outline": "outline.png"
  },
  "accentColor": "#9b111e",
  "staticTabs": [{
    "entityId": "campus",
    "name": "Campus",
    "contentUrl": "https://campus.ziegler.de/",
    "websiteUrl": "https://campus.ziegler.de/",
    "scopes": ["personal", "team", "groupchat"]
  }],
  "validDomains": ["campus.ziegler.de"]
}
```

#### 4. 打包上传

```bash
# 打包（含 manifest + 图标）
zip -r ziegler-campus.zip manifest.json color.png outline.png
```

打开 **Teams 管理中心 → Teams 应用 → 上传自定义应用**，上传 zip 即可。

### Loop 特殊说明

Loop 通过 **Fluid Framework** 支持实时协同。若需真正的多用户实时编辑，需额外接入：

```bash
npm install @fluidframework/azure-client fluid-framework
```

在 `App.jsx` 中替换 localStorage 调用：

```js
import { AzureClient } from "@fluidframework/azure-client";
import { SharedMap } from "fluid-framework";

const client = new AzureClient({ connection: { ... } });
const { container } = await client.getContainer(id, schema);
const map = container.initialObjects.myMap;

map.set("campus", { buildings, data });
map.on("valueChanged", () => {
  setBuildings(map.get("campus").buildings);
  setData(map.get("campus").data);
});
```

> 📝 目前版本默认使用 localStorage，确保在**非协同**环境下开箱即用。

---

## ⌨️ 键盘快捷键

<div align="center">

| 快捷键 | 功能 | 平台 |
|:---:|------|:---:|
| `⌘K` / `Ctrl+K` | 聚焦搜索框 | 🍎 / 🪟 |
| `⌘Z` / `Ctrl+Z` | 撤销 | 🍎 / 🪟 |
| `⌘Y` / `Ctrl+Y` | 重做 | 🍎 / 🪟 |
| `⌘⇧Z` | 重做（Mac 备用） | 🍎 |
| `Esc` | 关闭弹窗 / 取消搜索 | 全平台 |
| `⌘P` / `Ctrl+P` | 打印当前视图 | 🍎 / 🪟 |
| `Ctrl+点击` | 多选工位 | 全平台 |
| `Ctrl+滚轮` | 缩放画布 | 全平台 |

</div>

---

## 🎨 主题与可访问性

### 主题模式

| 模式 | 说明 |
|:---:|------|
| ☀ **Light** | 明亮主题，适合光照充足环境 |
| 🌙 **Dark** | 深色主题，夜间 / 演示模式 |
| 🌐 **Auto** | 跟随系统设置自动切换 |

### 可访问性（WCAG AA）

- ✅ 所有按钮带 `aria-label`
- ✅ 焦点可见（2px 红色环）
- ✅ `prefers-reduced-motion` 自动关闭动效
- ✅ 键盘完全可操作
- ✅ 颜色对比度 ≥ 4.5:1

---

## ⚡ 性能与存储

### 存储位置

| Key | 内容 | 大小 |
|:---:|------|:---:|
| `ziegler-buildings` | 建筑数组 | ~2 KB |
| `ziegler-data` | 楼层 + 工位 + 员工 | ~50–500 KB |
| `ziegler-lang` | 语言偏好 | 2 B |
| `ziegler-theme` | 主题偏好 | 5 B |

### 性能指标

| 指标 | 数值 |
|:---:|:---:|
| 首屏加载 | < 1.2 s |
| 交互延迟 | < 16 ms（60 fps） |
| 支持工位数 | 1000+（无明显卡顿） |
| Bundle 大小 | ~180 KB（gzip） |

### 存储上限与处理

localStorage 单域限制约 **5–10 MB**。当工位数超过 ~1000 时建议：
1. 定期导出 JSON 归档
2. 或接入 SharePoint / Fluid Framework

---

## ❓ 常见问题

<details>
<summary><b>Q1：数据会丢失吗？</b></summary>

不会。每次操作都会自动写入 `localStorage`。但**清理浏览器缓存**会清空数据，请定期通过"设置 → 导出 JSON"备份。
</details>

<details>
<summary><b>Q2：能否多人同时编辑？</b></summary>

当前版本为**单机模式**。如需多人协同，需接入 Fluid Framework（见 Loop 集成章节）。
</details>

<details>
<summary><b>Q3：如何在手机上使用？</b></summary>

直接用手机浏览器打开部署 URL 即可。已针对触摸操作优化：
- 双指捏合缩放
- 单指拖动画布
- 横向滑动的楼层 Chip
- 折叠式搜索面板
</details>

<details>
<summary><b>Q4：能自定义 Ziegler 品牌色吗？</b></summary>

可以。本项目使用 Tailwind 内联 class。全局搜索 `#9b111e` 并替换即可（共约 20 处）。
</details>

<details>
<summary><b>Q5：工位坐标为什么用百分比？</b></summary>

百分比坐标让工位在不同屏幕尺寸下自动等比缩放，无需额外适配。工位的最小单位由画布实际尺寸决定。
</details>

<details>
<summary><b>Q6：能离线使用吗？</b></summary>

可以。只要页面首次加载过，所有逻辑都在浏览器里跑，无网络也能操作。如需 PWA 离线缓存，可额外加 `vite-plugin-pwa`。
</details>

---

## 🗺️ 路线图

<div align="center">

| 版本 | 里程碑 | 状态 |
|:---:|------|:---:|
| **v2.0** | 三语 + Loop Ready + 分析 + 撤销/重做 | ✅ 当前 |
| v2.1 | 会议室 / 共享空间独立图层 | 🔜 计划中 |
| v2.2 | 工位**预订系统**（时间段 + 冲突检测） | 🔜 计划中 |
| v2.3 | QR 码生成（每栋楼 / 每个工位） | 💭 构思 |
| v2.4 | 权限系统（Admin / Viewer） | 💭 构思 |
| v3.0 | **Fluid Framework** 实时协同 | 💭 构思 |
| v3.1 | 员工头像 + Graph API 组织架构 | 💭 构思 |
| v3.2 | 移动端 PWA + 通知推送 | 💭 构思 |

</div>

---

## 📄 许可与归属

```
© 2026 Albert Ziegler GmbH
Werk Giengen · Internal Use Only

本软件为 Albert Ziegler GmbH 内部项目资产。
未经授权，不得分发、复制或用于商业目的。
```

### 第三方库许可

| 库 | 许可 | 用途 |
|:---:|:---:|------|
| [React](https://react.dev) | MIT | UI 框架 |
| [Framer Motion](https://www.framer.com/motion/) | MIT | 动画 |
| [Lucide](https://lucide.dev) | ISC | 图标 |
| [Microsoft Teams JS SDK](https://learn.microsoft.com/microsoftteams/platform/) | MIT | Teams 集成 |

---

<div align="center">

**🏢 Albert Ziegler GmbH · Werk Giengen**

*Made with ❤️ for the Giengen team*

[⬆ 回到顶部](#-ziegler-campus-navigator)

</div>