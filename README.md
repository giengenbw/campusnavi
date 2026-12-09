<p align="center">
  <img src="assets/logo.png" alt="Ziegler Campus Navigator" width="128" />
</p>

<h1 align="center">Ziegler Campus Navigator</h1>

<p align="center">Several single-file React drafts of a workplace map for Albert Ziegler GmbH, Werk Giengen. This repository is not a buildable app.</p>

<p align="center">
  <a href="#readme-en"><img alt="English" src="https://img.shields.io/badge/English-EN-0F766E?style=for-the-badge" /></a>
  <a href="#readme-de"><img alt="Deutsch" src="https://img.shields.io/badge/Deutsch-DE-0F766E?style=for-the-badge" /></a>
  <a href="#readme-zh"><img alt="中文" src="https://img.shields.io/badge/%E4%B8%AD%E6%96%87-ZH-0F766E?style=for-the-badge" /></a>
</p>

<p align="center">
  <img alt="JavaScript" src="https://img.shields.io/badge/JavaScript-JSX-F7DF1E?style=flat-square&logo=javascript&logoColor=black" />
  <img alt="version" src="https://img.shields.io/badge/version-drafts-0F172A?style=flat-square" />
  <img alt="status" src="https://img.shields.io/badge/status-prototype-0369A1?style=flat-square" />
</p>

<a id="readme-en"></a>

## English

### Overview

The tree holds alternative front-end drafts, not one installed product. There is no `package.json`, no `src/`, no Vite or Tailwind config, and no `LICENSE` file. The previous README described a single `src/App.jsx`, version 2.0.0, measured load times, and an internal license. Those files and figures are not in the repository, so they are not repeated here.

Several drafts embed a sample person with a company e-mail address. That value is sample data inside the source. This document does not copy it. Do not publish a draft that still contains real contact details.

`v8.py` is JavaScript (React), despite the extension. It is not a Python program.

### What it does

Each file is a campus or floor editor with building footprints in percentages, floors, desks, and `localStorage`. They do not share one storage key or one feature set.

| File | What the source actually contains |
| --- | --- |
| `ds.jsx` | Self-contained components. Imports React, `framer-motion`, and `lucide-react`. Optional `import("@microsoft/teams-js")` inside `try/catch` (`initTeams`). Languages `de`, `en`, and `zh`. Language order in `detectLang`: `?lang=`, then `localStorage` key `ziegler-lang`, then `navigator.language`, then `de`. Theme `light` / `dark` / `auto` in `ziegler-theme`. Buildings in `ziegler-buildings`, floors and desks in `ziegler-data`. Undo stack drops entries once `past` is longer than 50. JSON and CSV export, JSON import, `window.print()`, search, occupancy view, add/remove buildings, desk drag, 90-degree rotate, resize, copy, and six-way align. Deep link query keys `b`, `f`, and `d` (`buildShareLink` / `parseDeepLink`). |
| `claude.jsx` | React and `lucide-react` only. Strings are `[en, de, zh]`. `localStorage` keys `ziegler-campus`, `zcn-lang`, and `zcn-me`. Undo/redo, desk states free/booked/fixed, JSON import/export, and copy actions whose labels mention Loop and Teams. No `framer-motion` import. |
| `gemini.jsx` | React, `framer-motion`, `lucide-react`, and `@/components/ui/card`, `button`, and `input`. The file header describes a trilingual “Workplace OS” with `BroadcastChannel("ziegler-loop-sync")`, keys `ziegler-buildings-v3`, `ziegler-campus-v3`, and `ziegler-lang`, undo, booking, analytics, and CSV/JSON export. Those `@/` imports are not defined in this repository. |
| `gpt.jsx` | React only (no `framer-motion` or `lucide-react`). `TEXT` has `zh`, `de`, and `en`; the component starts with `lang` set to `zh`. Storage key `ziegler-workplace-os`. Initial buildings in the source are G1, G2, and H1. The string table includes export and import. |
| `grok.jsx` | React, `framer-motion`, `lucide-react`, and the same `@/components/ui/*` imports. Storage keys `ziegler-campus` and `ziegler-buildings`. German UI strings (Lageplan, Etage, Tisch). Desk move, rotate, resize, duplicate, and six-way align. |
| `v8.py` | Same import style as `grok.jsx` (including `@/components/ui/*`). Storage key `ziegler-campus`. German UI for the Giengen site plan, floors, desks, zoom, and align. |

Tailwind utility classes are used throughout. This repository does not ship the Tailwind setup those classes need.

### Repository layout

| Path | Role |
| --- | --- |
| `ds.jsx` | Largest self-contained trilingual draft. |
| `claude.jsx` | Trilingual draft with booking labels and undo. |
| `gemini.jsx` | Trilingual draft that expects a host UI kit and a path alias. |
| `gpt.jsx` | Smaller React draft. |
| `grok.jsx` | German draft that expects `@/components/ui`. |
| `v8.py` | German React source saved with a `.py` name. |
| `README.md` | This file. |

### Requirements

A React host that can compile JSX, plus the imports of the file you choose:

- `ds.jsx`: `react`, `react-dom`, `framer-motion`, `lucide-react`. `@microsoft/teams-js` is loaded only if the dynamic import succeeds.
- `claude.jsx`: `react`, `react-dom`, `lucide-react`.
- `gpt.jsx`: `react`, `react-dom`.
- `gemini.jsx`, `grok.jsx`, `v8.py`: `react`, `react-dom`, `framer-motion`, `lucide-react`, and a project that resolves `@/components/ui/card`, `@/components/ui/button`, and `@/components/ui/input`.

No version range is declared in this repository. Do not take version numbers from the removed badge block as requirements.

### Quick start

There is no `npm install` or `npm run dev` in this tree.

To try `ds.jsx`, put that file in a React application as the default export’s module, provide Tailwind, and install the three runtime libraries above. Then start that host’s own dev server. The other files need the imports in the table, not a shared script from this repository.

`v8.py` will not run under Python.

### Notes

- Drafts can overwrite different `localStorage` keys. Opening two drafts on the same origin does not mean they edit one dataset.
- `ds.jsx` is the file that matches the old README’s description of trilingual UI, theme, 50-step undo, optional Teams initialization, JSON/CSV, and `?b=` links. The other files are separate drafts, including ideas (booking, Loop clipboard, BroadcastChannel) that are not in every file.
- No server, account system, or Fluid/Loop sync implementation is included beyond the client behavior named above.
- No `LICENSE` file is present. The absence of a license file is not a grant of rights.

<a id="readme-de"></a>

## Deutsch

### Überblick

Der Baum enthält alternative Oberflächenentwürfe, nicht ein installiertes Produkt. Es gibt keine `package.json`, kein `src/`, keine Vite- oder Tailwind-Konfiguration und keine `LICENSE`-Datei. Die frühere README beschrieb eine einzelne `src/App.jsx`, Version 2.0.0, gemessene Ladezeiten und eine interne Lizenz. Diese Dateien und Zahlen liegen nicht im Repository und werden hier nicht wiederholt.

Mehrere Entwürfe enthalten eine Beispielperson mit einer Firmen-E-Mail. Das ist ein Beispielwert im Quelltext. Diese Beschreibung kopiert ihn nicht. Einen Entwurf mit echten Kontaktdaten nicht veröffentlichen.

`v8.py` ist JavaScript (React), trotz der Endung. Es ist kein Python-Programm.

### Funktionsumfang

Jede Datei ist ein Campus- oder Etageneditor mit Gebäudeumrissen in Prozent, Etagen, Tischen und `localStorage`. Sie teilen weder einen Speicherschlüssel noch denselben Funktionsumfang.

| Datei | Was der Quelltext tatsächlich enthält |
| --- | --- |
| `ds.jsx` | Eigene Komponenten. Importiert React, `framer-motion` und `lucide-react`. Optionales `import("@microsoft/teams-js")` in `try/catch` (`initTeams`). Sprachen `de`, `en` und `zh`. Reihenfolge in `detectLang`: `?lang=`, dann `localStorage`-Schlüssel `ziegler-lang`, dann `navigator.language`, dann `de`. Design `light` / `dark` / `auto` in `ziegler-theme`. Gebäude in `ziegler-buildings`, Etagen und Tische in `ziegler-data`. Der Undo-Stapel wirft Einträge ab, sobald `past` länger als 50 ist. JSON- und CSV-Export, JSON-Import, `window.print()`, Suche, Auslastung, Gebäude anlegen und entfernen, Tisch ziehen, 90-Grad-Drehung, Größe, Kopie und Ausrichtung in sechs Richtungen. Deep-Link-Parameter `b`, `f` und `d` (`buildShareLink` / `parseDeepLink`). |
| `claude.jsx` | Nur React und `lucide-react`. Texte als `[en, de, zh]`. Schlüssel `ziegler-campus`, `zcn-lang` und `zcn-me`. Undo/Redo, Tischstatus frei/gebucht/fest, JSON-Import/Export und Kopieraktionen, deren Beschriftung Loop und Teams nennt. Kein `framer-motion`-Import. |
| `gemini.jsx` | React, `framer-motion`, `lucide-react` sowie `@/components/ui/card`, `button` und `input`. Der Dateikopf beschreibt ein dreisprachiges „Workplace OS“ mit `BroadcastChannel("ziegler-loop-sync")`, Schlüsseln `ziegler-buildings-v3`, `ziegler-campus-v3` und `ziegler-lang`, Undo, Buchung, Auswertung und CSV/JSON-Export. Die `@/`-Importe sind in diesem Repository nicht definiert. |
| `gpt.jsx` | Nur React (kein `framer-motion`, kein `lucide-react`). `TEXT` enthält `zh`, `de` und `en`; die Komponente startet mit `lang` = `zh`. Schlüssel `ziegler-workplace-os`. Die Anfangsgebäude im Quelltext sind G1, G2 und H1. Die Texttabelle enthält Export und Import. |
| `grok.jsx` | React, `framer-motion`, `lucide-react` und dieselben `@/components/ui/*`-Importe. Schlüssel `ziegler-campus` und `ziegler-buildings`. Deutsche Oberflächentexte (Lageplan, Etage, Tisch). Tisch verschieben, drehen, skalieren, duplizieren und in sechs Richtungen ausrichten. |
| `v8.py` | Dieselbe Importart wie `grok.jsx` (einschließlich `@/components/ui/*`). Schlüssel `ziegler-campus`. Deutsche Oberfläche für Lageplan Giengen, Etagen, Tische, Zoom und Ausrichtung. |

Überall werden Tailwind-Klassen verwendet. Die dazu nötige Tailwind-Einrichtung liegt nicht in diesem Repository.

### Repository-Aufbau

| Pfad | Aufgabe |
| --- | --- |
| `ds.jsx` | Umfangreichster in sich geschlossener dreisprachiger Entwurf. |
| `claude.jsx` | Dreisprachiger Entwurf mit Buchungstexten und Undo. |
| `gemini.jsx` | Dreisprachiger Entwurf, der ein UI-Kit des Wirts und einen Pfadalias erwartet. |
| `gpt.jsx` | Kleinerer React-Entwurf. |
| `grok.jsx` | Deutscher Entwurf, der `@/components/ui` erwartet. |
| `v8.py` | Deutscher React-Quelltext mit Endung `.py`. |
| `README.md` | Diese Datei. |

### Voraussetzungen

Ein React-Wirt, der JSX übersetzt, plus die Importe der gewählten Datei:

- `ds.jsx`: `react`, `react-dom`, `framer-motion`, `lucide-react`. `@microsoft/teams-js` wird nur geladen, wenn der dynamische Import gelingt.
- `claude.jsx`: `react`, `react-dom`, `lucide-react`.
- `gpt.jsx`: `react`, `react-dom`.
- `gemini.jsx`, `grok.jsx`, `v8.py`: `react`, `react-dom`, `framer-motion`, `lucide-react` und ein Projekt, das `@/components/ui/card`, `@/components/ui/button` und `@/components/ui/input` auflöst.

In diesem Repository ist kein Versionsbereich angegeben. Versionszahlen aus dem entfernten Badge-Block sind keine Anforderungen.

### Schnellstart

In diesem Baum gibt es kein `npm install` und kein `npm run dev`.

Für `ds.jsx` die Datei in eine React-Anwendung als Modul des Default-Exports legen, Tailwind bereitstellen und die drei Laufzeitbibliotheken oben installieren. Danach den Entwicklungsserver dieses Wirts starten. Die übrigen Dateien brauchen die Importe aus der Tabelle, nicht ein gemeinsames Skript aus diesem Repository.

`v8.py` läuft nicht unter Python.

### Hinweise

- Die Entwürfe können unterschiedliche `localStorage`-Schlüssel überschreiben. Zwei Entwürfe auf derselben Origin bearbeiten nicht automatisch einen Datenbestand.
- `ds.jsx` ist die Datei, die zur alten Beschreibung passt: dreisprachige Oberfläche, Design, Undo mit 50 Schritten, optionale Teams-Initialisierung, JSON/CSV und `?b=`. Die anderen Dateien sind eigene Entwürfe, einschließlich Ideen (Buchung, Loop-Zwischenablage, BroadcastChannel), die nicht in jeder Datei stecken.
- Ein Server, Benutzerkonten oder eine Fluid/Loop-Synchronisation sind über das genannte Client-Verhalten hinaus nicht enthalten.
- Eine `LICENSE`-Datei fehlt. Das Fehlen der Datei ist keine Rechteeinräumung.

<a id="readme-zh"></a>

## 中文

### 概述

仓库里是多份前端草稿，不是一个已经安装好的产品。没有 `package.json`，没有 `src/`，没有 Vite 或 Tailwind 配置，也没有 `LICENSE` 文件。旧 README 描述过单一的 `src/App.jsx`、版本 2.0.0、加载时间测量和内部许可证。这些文件和数字不在仓库中，这里不再沿用。

若干草稿内嵌了一名带公司电子邮件的示例人员。这是源码里的示例值。本文不抄录。不要发布仍含真实联系方式的草稿。

`v8.py` 虽然扩展名是 Python，内容却是 JavaScript（React）。它不是 Python 程序。

### 功能说明

每个文件都是园区或楼层编辑器，建筑轮廓用百分比，并包含楼层、工位和 `localStorage`。它们并不共用同一个存储键或同一套功能。

| 文件 | 源码中实际有的内容 |
| --- | --- |
| `ds.jsx` | 自带组件。导入 React、`framer-motion` 和 `lucide-react`。在 `try/catch` 中可选地 `import("@microsoft/teams-js")`（`initTeams`）。语言为 `de`、`en`、`zh`。`detectLang` 的顺序是：`?lang=`，然后 `localStorage` 键 `ziegler-lang`，然后 `navigator.language`，最后是 `de`。主题 `light` / `dark` / `auto` 存在 `ziegler-theme`。建筑在 `ziegler-buildings`，楼层和工位在 `ziegler-data`。撤销栈在 `past` 超过 50 条后丢弃更早的记录。支持 JSON 与 CSV 导出、JSON 导入、`window.print()`、搜索、占用视图、增删建筑、拖动工位、每次旋转 90 度、缩放、复制和六个方向对齐。深链参数为 `b`、`f`、`d`（`buildShareLink` / `parseDeepLink`）。 |
| `claude.jsx` | 只导入 React 和 `lucide-react`。文案为 `[en, de, zh]`。键为 `ziegler-campus`、`zcn-lang`、`zcn-me`。有撤销/重做、工位状态（空闲/已预订/固定）、JSON 导入导出，以及标签中提到 Loop 和 Teams 的复制操作。没有导入 `framer-motion`。 |
| `gemini.jsx` | React、`framer-motion`、`lucide-react`，以及 `@/components/ui/card`、`button`、`input`。文件头描述三语 “Workplace OS”，含 `BroadcastChannel("ziegler-loop-sync")`，键 `ziegler-buildings-v3`、`ziegler-campus-v3`、`ziegler-lang`，以及撤销、预订、分析和 CSV/JSON 导出。这些 `@/` 导入在本仓库中没有定义。 |
| `gpt.jsx` | 只有 React（没有 `framer-motion` 或 `lucide-react`）。`TEXT` 含 `zh`、`de`、`en`；组件初始 `lang` 为 `zh`。存储键 `ziegler-workplace-os`。源码中的初始建筑为 G1、G2、H1。文案表包含导出和导入。 |
| `grok.jsx` | React、`framer-motion`、`lucide-react`，以及同样的 `@/components/ui/*` 导入。键为 `ziegler-campus` 和 `ziegler-buildings`。界面文案为德语（Lageplan、Etage、Tisch）。支持移动、旋转、缩放、复制工位和六向对齐。 |
| `v8.py` | 导入方式与 `grok.jsx` 相同（含 `@/components/ui/*`）。键为 `ziegler-campus`。德语界面，含金根总平面、楼层、工位、缩放和对齐。 |

各文件都使用 Tailwind 工具类。本仓库没有提供这些类所需的 Tailwind 配置。

### 仓库结构

| 路径 | 作用 |
| --- | --- |
| `ds.jsx` | 最完整、自包含的三语草稿。 |
| `claude.jsx` | 带预订文案和撤销的三语草稿。 |
| `gemini.jsx` | 三语草稿，依赖宿主 UI 组件和路径别名。 |
| `gpt.jsx` | 较小的 React 草稿。 |
| `grok.jsx` | 德语草稿，依赖 `@/components/ui`。 |
| `v8.py` | 保存成 `.py` 的德语 React 源码。 |
| `README.md` | 本文件。 |

### 环境要求

需要能编译 JSX 的 React 宿主，以及所选文件的导入：

- `ds.jsx`：`react`、`react-dom`、`framer-motion`、`lucide-react`。只有动态导入成功时才会加载 `@microsoft/teams-js`。
- `claude.jsx`：`react`、`react-dom`、`lucide-react`。
- `gpt.jsx`：`react`、`react-dom`。
- `gemini.jsx`、`grok.jsx`、`v8.py`：`react`、`react-dom`、`framer-motion`、`lucide-react`，以及能够解析 `@/components/ui/card`、`@/components/ui/button`、`@/components/ui/input` 的项目。

本仓库没有声明版本范围。不要把已删除徽章里的版本号当作依赖要求。

### 快速开始

本目录没有 `npm install`，也没有 `npm run dev`。

若要试 `ds.jsx`，把它放进一个 React 应用，作为默认导出所在模块，配好 Tailwind，并安装上面三个运行时库。然后启动该宿主自己的开发服务器。其他文件需要表中的导入，而不是本仓库里的公共启动脚本。

`v8.py` 不能用 Python 运行。

### 说明

- 各草稿可能写入不同的 `localStorage` 键。在同一源上打开两份草稿，并不表示它们编辑同一份数据。
- `ds.jsx` 是与旧 README 描述相符的那一份：三语界面、主题、50 步撤销、可选的 Teams 初始化、JSON/CSV 以及 `?b=` 链接。其余文件是单独草稿，其中的想法（预订、Loop 剪贴板、BroadcastChannel）并不是每份文件都有。
- 除上面写明的客户端行为外，没有服务器、账户系统或 Fluid/Loop 同步实现。
- 没有 `LICENSE` 文件。没有许可证文件不等于授予使用权。
