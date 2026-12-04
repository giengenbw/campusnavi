import React, { useEffect, useMemo, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Building2, ChevronLeft, Layers3, Plus, Trash2, Search, X, Users, Save, Map,
  BriefcaseBusiness, PanelLeftClose, PanelLeftOpen, ZoomIn, ZoomOut, Maximize2,
  RotateCcw, RotateCw, Grip, Copy, AlignLeft, AlignCenterHorizontal, AlignRight,
  AlignStartVertical, AlignCenterVertical, AlignEndVertical, Sparkles, ArrowRight,
  Activity, DoorOpen, MousePointer2, Menu, Pencil, MapPin, Globe, Sun, Moon,
  Settings, BarChart3, Undo2, Redo2, Download, Upload, Share2, Printer, Keyboard,
  Languages, Check
} from "lucide-react";

/* ═══════════════════════ UI PRIMITIVES ═══════════════════════ */

const cn = (...a) => a.filter(Boolean).join(" ");

const Card = ({ className = "", children, ...p }) => (
  <div className={cn("rounded-2xl border bg-white shadow-sm dark:bg-slate-900 dark:border-slate-800", className)} {...p}>{children}</div>
);
const CardHeader = ({ className = "", children }) => <div className={cn("border-b p-4 dark:border-slate-800", className)}>{children}</div>;
const CardTitle = ({ className = "", children }) => <h3 className={cn("text-base font-bold dark:text-white", className)}>{children}</h3>;
const CardContent = ({ className = "", children }) => <div className={cn("p-4", className)}>{children}</div>;

const Button = ({ variant = "default", size = "md", className = "", children, ...p }) => {
  const base = "inline-flex items-center justify-center font-medium rounded-lg transition disabled:opacity-50 disabled:pointer-events-none focus-visible:ring-2 focus-visible:ring-red-500/50 whitespace-nowrap";
  const variants = {
    default: "bg-[#9b111e] text-white hover:bg-[#7a0d17] shadow-sm",
    outline: "border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-700",
    ghost: "hover:bg-slate-100 text-slate-700 dark:hover:bg-slate-800 dark:text-slate-200",
    danger: "bg-red-600 text-white hover:bg-red-700"
  };
  const sizes = { sm: "h-8 px-3 text-xs gap-1", md: "h-10 px-4 text-sm gap-2", icon: "h-9 w-9 p-0" };
  return <button className={cn(base, variants[variant], sizes[size], className)} {...p}>{children}</button>;
};

const Input = ({ className = "", ...p }) => (
  <input className={cn("h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm placeholder:text-slate-400 focus:border-[#9b111e] focus:outline-none dark:bg-slate-800 dark:border-slate-700 dark:text-white", className)} {...p} />
);

function Modal({ open, onClose, title, children }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);
  return (
    <AnimatePresence>
      {open && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          className="fixed inset-0 z-[55] grid place-items-center bg-black/50 p-4" onClick={onClose}>
          <motion.div initial={{ scale: 0.95, y: 10 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95 }}
            onClick={e => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl bg-white p-5 shadow-2xl dark:bg-slate-900">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-bold dark:text-white">{title}</h3>
              <button onClick={onClose} className="rounded-lg p-1 hover:bg-slate-100 dark:hover:bg-slate-800"><X size={18} /></button>
            </div>
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ═══════════════════════ i18n ═══════════════════════ */

const LANGUAGES = [
  { code: "de", name: "Deutsch", flag: "🇩🇪" },
  { code: "en", name: "English", flag: "🇬🇧" },
  { code: "zh", name: "中文", flag: "🇨🇳" }
];

const T = {
  de: {
    brand: { title: "ZIEGLER Campus", subtitle: "WERK GIENGEN NAVIGATOR" },
    nav: { map: "Lageplan", building: "Gebäude", analytics: "Analyse", settings: "Einstellungen", buildings: "Gebäude" },
    header: { mapTitle: "Interaktiver Lageplan", buildingTitle: "Gebäude {id}", subtitle: "Albert Ziegler GmbH · Werk Giengen" },
    hero: { badge: "DIGITAL WORKPLACE MAP", title: "Arbeitsplätze im Werk Giengen einfach planen.", subtitle: "Gebäude öffnen, Etagen anlegen, Tische frei positionieren und Mitarbeiter schnell finden. Alle Änderungen werden automatisch gespeichert.", ctaPrimary: "G1 Einkauf öffnen", ctaSecondary: "Lageplan anzeigen" },
    stats: { buildings: "Gebäude", desks: "Arbeitsplätze", people: "Mitarbeiter", floors: "Etagen", occupancy: "Auslastung" },
    status: { ready: "System bereit", readySub: "Lokale Speicherung aktiv", interactive: "Interaktive Planung", interactiveSub: "Drag, Zoom, Drehen & Ausrichten", active: "{n} aktive Gebäude", activeSub: "Mit gepflegten Daten" },
    map: { title: "Werkplan Giengen", hint: "Gebäude anklicken. Pinch / Mausrad zum Zoomen.", legendClick: "Klickbares Gebäude", legendData: "Daten vorhanden", addBuilding: "Gebäude", label: "WERK GIENGEN · SCHEMATISCHER LAGEPLAN" },
    floors: { title: "Etagen", add: "Etage hinzufügen", delete: "Etage löschen", empty: "Noch keine Etage angelegt.", prompt: "Name der Etage, z. B. Erdgeschoss", confirmDelete: "Etage inklusive aller Tische und Mitarbeiter löschen?" },
    desks: { add: "Tisch", label: "Tisch {n}", copy: "Kopieren", copyNothing: "Bitte zuerst Tische auswählen", left: "Links", hcenter: "Horizontal mittig", right: "Rechts", top: "Oben", vcenter: "Vertikal mittig", bottom: "Unten", alignNeed: "Mindestens zwei Tische auswählen", alignDone: "Tische ausgerichtet", clearSelection: "Auswahl aufheben", selected: "{n} ausgewählt", delete: "Tisch löschen?", rename: "Tischname", dragHint: "Ziehen", zoom: "Zoom {n}%", rotateLeft: "90° links", rotateRight: "90° rechts", resizeSmall: "Verkleinern", resizeBig: "Vergrößern", resizeDrag: "Größe ändern", addPerson: "Mitarbeiter", emptyHint: "Fügen Sie den ersten Tisch dieser Etage hinzu.", floorEmptyHint: "Legen Sie zuerst eine Etage an." },
    building: { add: "Gebäude hinzufügen", edit: "Gebäude bearbeiten", id: "Kürzel", idPlaceholder: "z. B. M1", position: "Position und Größe in Prozent des Lageplans (0–100).", x: "X (%)", y: "Y (%)", w: "Breite (%)", h: "Höhe (%)", delete: "Löschen", deleteConfirm: "Gebäude {id} inklusive aller Etagen und Mitarbeiter löschen?", exists: "Kürzel existiert bereits", idRequired: "Bitte Kürzel angeben", added: "Gebäude {id} hinzugefügt", updated: "Gebäude {id} aktualisiert", deleted: "Gebäude {id} gelöscht" },
    search: { placeholder: "Mitarbeiter, E-Mail, Telefon suchen", empty: "Keine Treffer", mobilePlaceholder: "Suchen…" },
    actions: { save: "Speichern", cancel: "Abbrechen", delete: "Löschen", close: "Schließen", undo: "Rückgängig", redo: "Wiederholen", export: "Exportieren", import: "Importieren", print: "Drucken", share: "Teilen" },
    messages: { autoSaved: "Automatisch gespeichert", copied: "{n} Tisch(e) kopiert", floorAdded: "Etage hinzugefügt", undo: "Rückgängig gemacht", redo: "Wiederholt", exported: "Export erfolgreich", imported: "Import erfolgreich", importError: "Import fehlgeschlagen", shareCopied: "Link kopiert" },
    settings: { title: "Einstellungen", language: "Sprache", theme: "Design", themeLight: "Hell", themeDark: "Dunkel", themeAuto: "Auto", shortcuts: "Tastenkürzel", kSearch: "Suchen", kUndo: "Rückgängig", kRedo: "Wiederholen", kDelete: "Löschen", kEscape: "Schließen", kPrint: "Drucken" },
    analytics: { title: "Auslastung & Analyse", total: "Arbeitsplätze gesamt", occupied: "Belegt", available: "Frei", rate: "Auslastungsquote", perBuilding: "Verteilung pro Gebäude", noData: "Noch keine Daten vorhanden." }
  },
  en: {
    brand: { title: "ZIEGLER Campus", subtitle: "GIENGEN PLANT NAVIGATOR" },
    nav: { map: "Campus Map", building: "Building", analytics: "Analytics", settings: "Settings", buildings: "Buildings" },
    header: { mapTitle: "Interactive Campus Map", buildingTitle: "Building {id}", subtitle: "Albert Ziegler GmbH · Giengen Plant" },
    hero: { badge: "DIGITAL WORKPLACE MAP", title: "Plan your workspace at Giengen in one place.", subtitle: "Open buildings, create floors, position desks freely and find colleagues instantly. All changes auto-save.", ctaPrimary: "Open G1 Procurement", ctaSecondary: "Show campus map" },
    stats: { buildings: "Buildings", desks: "Workstations", people: "Employees", floors: "Floors", occupancy: "Occupancy" },
    status: { ready: "System ready", readySub: "Local storage active", interactive: "Interactive planning", interactiveSub: "Drag, zoom, rotate & align", active: "{n} active buildings", activeSub: "With maintained data" },
    map: { title: "Giengen Plant Map", hint: "Click buildings. Pinch / scroll to zoom.", legendClick: "Clickable building", legendData: "Data available", addBuilding: "Building", label: "GIENGEN PLANT · SCHEMATIC MAP" },
    floors: { title: "Floors", add: "Add floor", delete: "Delete floor", empty: "No floors yet.", prompt: "Floor name, e.g. Ground Floor", confirmDelete: "Delete floor including all desks and employees?" },
    desks: { add: "Desk", label: "Desk {n}", copy: "Copy", copyNothing: "Select desks first", left: "Left", hcenter: "Center H", right: "Right", top: "Top", vcenter: "Center V", bottom: "Bottom", alignNeed: "Select at least two desks", alignDone: "Desks aligned", clearSelection: "Clear selection", selected: "{n} selected", delete: "Delete desk?", rename: "Desk name", dragHint: "Drag", zoom: "Zoom {n}%", rotateLeft: "90° left", rotateRight: "90° right", resizeSmall: "Shrink", resizeBig: "Enlarge", resizeDrag: "Resize", addPerson: "Assign person", emptyHint: "Add the first desk on this floor.", floorEmptyHint: "Create a floor first." },
    building: { add: "Add building", edit: "Edit building", id: "Code", idPlaceholder: "e.g. M1", position: "Position and size in percent of the map (0–100).", x: "X (%)", y: "Y (%)", w: "Width (%)", h: "Height (%)", delete: "Delete", deleteConfirm: "Delete building {id} including all floors and employees?", exists: "Code already exists", idRequired: "Please enter a code", added: "Building {id} added", updated: "Building {id} updated", deleted: "Building {id} deleted" },
    search: { placeholder: "Search name, email, phone", empty: "No results", mobilePlaceholder: "Search…" },
    actions: { save: "Save", cancel: "Cancel", delete: "Delete", close: "Close", undo: "Undo", redo: "Redo", export: "Export", import: "Import", print: "Print", share: "Share" },
    messages: { autoSaved: "Auto-saved", copied: "{n} desk(s) copied", floorAdded: "Floor added", undo: "Undone", redo: "Redone", exported: "Export successful", imported: "Import successful", importError: "Import failed", shareCopied: "Link copied" },
    settings: { title: "Settings", language: "Language", theme: "Theme", themeLight: "Light", themeDark: "Dark", themeAuto: "Auto", shortcuts: "Keyboard shortcuts", kSearch: "Search", kUndo: "Undo", kRedo: "Redo", kDelete: "Delete", kEscape: "Close", kPrint: "Print" },
    analytics: { title: "Occupancy & Analytics", total: "Total desks", occupied: "Occupied", available: "Available", rate: "Occupancy rate", perBuilding: "Distribution per building", noData: "No data available yet." }
  },
  zh: {
    brand: { title: "齐格勒园区", subtitle: "金根工厂导航" },
    nav: { map: "园区地图", building: "建筑物", analytics: "数据分析", settings: "设置", buildings: "建筑物" },
    header: { mapTitle: "交互式园区地图", buildingTitle: "建筑物 {id}", subtitle: "Albert Ziegler GmbH · 金根工厂" },
    hero: { badge: "数字化工作场所地图", title: "在一处规划您在金根的工作空间。", subtitle: "打开建筑物、创建楼层、自由摆放工位，快速找到同事。所有更改自动保存。", ctaPrimary: "打开 G1 采购部", ctaSecondary: "查看园区地图" },
    stats: { buildings: "建筑物", desks: "工位", people: "员工", floors: "楼层", occupancy: "使用率" },
    status: { ready: "系统就绪", readySub: "本地存储已启用", interactive: "交互式规划", interactiveSub: "拖拽、缩放、旋转与对齐", active: "{n} 座在用建筑", activeSub: "含已维护数据" },
    map: { title: "金根工厂地图", hint: "点击建筑物。双指捏合或滚轮缩放。", legendClick: "可点击建筑物", legendData: "有数据", addBuilding: "建筑物", label: "金根工厂 · 示意图" },
    floors: { title: "楼层", add: "添加楼层", delete: "删除楼层", empty: "尚未创建楼层。", prompt: "楼层名称，例如：一层", confirmDelete: "删除该楼层及其所有工位和员工？" },
    desks: { add: "工位", label: "工位 {n}", copy: "复制", copyNothing: "请先选择工位", left: "左对齐", hcenter: "水平居中", right: "右对齐", top: "顶部对齐", vcenter: "垂直居中", bottom: "底部对齐", alignNeed: "请至少选择两个工位", alignDone: "工位已对齐", clearSelection: "清除选择", selected: "已选择 {n} 个", delete: "删除该工位？", rename: "工位名称", dragHint: "拖拽", zoom: "缩放 {n}%", rotateLeft: "左转 90°", rotateRight: "右转 90°", resizeSmall: "缩小", resizeBig: "放大", resizeDrag: "调整大小", addPerson: "分配员工", emptyHint: "在此楼层添加第一个工位。", floorEmptyHint: "请先创建楼层。" },
    building: { add: "添加建筑物", edit: "编辑建筑物", id: "编号", idPlaceholder: "例如 M1", position: "位置和大小占地图的百分比（0–100）。", x: "X (%)", y: "Y (%)", w: "宽度 (%)", h: "高度 (%)", delete: "删除", deleteConfirm: "删除建筑物 {id} 及其所有楼层和员工？", exists: "编号已存在", idRequired: "请输入编号", added: "已添加建筑物 {id}", updated: "已更新建筑物 {id}", deleted: "已删除建筑物 {id}" },
    search: { placeholder: "搜索姓名、邮箱、电话", empty: "无结果", mobilePlaceholder: "搜索…" },
    actions: { save: "保存", cancel: "取消", delete: "删除", close: "关闭", undo: "撤销", redo: "重做", export: "导出", import: "导入", print: "打印", share: "分享" },
    messages: { autoSaved: "已自动保存", copied: "已复制 {n} 个工位", floorAdded: "楼层已添加", undo: "已撤销", redo: "已重做", exported: "导出成功", imported: "导入成功", importError: "导入失败", shareCopied: "链接已复制" },
    settings: { title: "设置", language: "语言", theme: "主题", themeLight: "浅色", themeDark: "深色", themeAuto: "自动", shortcuts: "快捷键", kSearch: "搜索", kUndo: "撤销", kRedo: "重做", kDelete: "删除", kEscape: "关闭", kPrint: "打印" },
    analytics: { title: "使用率与分析", total: "工位总数", occupied: "已占用", available: "空闲", rate: "使用率", perBuilding: "各建筑物分布", noData: "暂无数据。" }
  }
};

const createT = (lang) => {
  const dict = T[lang] || T.de, fb = T.de;
  return (path, vars = {}) => {
    const get = (o) => path.split(".").reduce((a, k) => (a && a[k]) ?? undefined, o);
    const v = get(dict) ?? get(fb) ?? path;
    if (typeof v !== "string") return v;
    return v.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? `{${k}}`);
  };
};

const detectLang = () => {
  const p = new URL(window.location.href).searchParams.get("lang");
  if (p && T[p]) return p;
  const s = localStorage.getItem("ziegler-lang");
  if (s && T[s]) return s;
  const b = (navigator.language || "de").slice(0, 2);
  return T[b] ? b : "de";
};

/* ═══════════════════════ DATA ═══════════════════════ */

const INITIAL_BUILDINGS = [
  { id: "G1", x: 38.2, y: 55.5, w: 20.3, h: 10.1 }, { id: "G2", x: 38.2, y: 36, w: 20.3, h: 18.8 },
  { id: "G3", x: 29.7, y: 36.2, w: 8.1, h: 31.3 }, { id: "G5", x: 27.5, y: 36, w: 2, h: 31 },
  { id: "H1", x: 37, y: 25.5, w: 24, h: 5.1 }, { id: "H2", x: 34, y: 25.5, w: 3, h: 5.1 },
  { id: "H1.1", x: 61, y: 25.5, w: 3.5, h: 5.1 },
  { id: "Z1", x: 4, y: 55, w: 15, h: 9.5 }, { id: "Z2", x: 17.2, y: 45.7, w: 2.5, h: 4.2 },
  { id: "Z3", x: 8, y: 45.7, w: 9, h: 4.2 }, { id: "Z4", x: 4, y: 45.7, w: 3.2, h: 4.2 },
  { id: "F4", x: 5.5, y: 70.5, w: 13, h: 20 }, { id: "F2", x: 21.5, y: 70.4, w: 15.5, h: 12.5 },
  { id: "F1", x: 37.5, y: 70.8, w: 7.7, h: 12.2 }, { id: "F3", x: 45.5, y: 72.4, w: 2.5, h: 8.5 },
  { id: "D5", x: 21.5, y: 83, w: 12, h: 5.2 }, { id: "D4", x: 46.8, y: 88.5, w: 6.5, h: 6 },
  { id: "D3", x: 53, y: 76.8, w: 10.8, h: 6 }, { id: "D1", x: 53, y: 83.1, w: 10.8, h: 5.8 },
  { id: "D2", x: 53, y: 89, w: 10.8, h: 5.5 },
  { id: "E3", x: 48.2, y: 76.8, w: 4.1, h: 6.5 }, { id: "E2", x: 48, y: 69.5, w: 10.5, h: 5 },
  { id: "E1", x: 58.7, y: 69.5, w: 5, h: 5 },
  { id: "K", x: 64.2, y: 62.2, w: 4, h: 11 }, { id: "L", x: 70, y: 65, w: 2.5, h: 7.3 },
  { id: "I", x: 62.7, y: 54.3, w: 2, h: 5 },
  { id: "C3", x: 67.5, y: 76.6, w: 6.7, h: 7.4 }, { id: "C2", x: 74.5, y: 76.8, w: 3.3, h: 7.2 },
  { id: "C1", x: 67.5, y: 84.5, w: 10.5, h: 10 },
  { id: "B", x: 79.4, y: 87, w: 3.5, h: 7.5 }, { id: "A", x: 83.6, y: 87.2, w: 5.5, h: 5 },
  { id: "N1", x: 82.5, y: 62.5, w: 3.2, h: 9 }, { id: "N2", x: 81.3, y: 57, w: 4, h: 4.5 },
  { id: "N3", x: 85.5, y: 57, w: 4, h: 4.5 }, { id: "O", x: 86.3, y: 62.5, w: 3, h: 9 }
];

const INITIAL_DATA = {
  G1: [{ id: "floor-g1-1", name: "1. Stock / Einkauf", desks: [
    { id: "desk-demo", name: "Desk 01", x: 8, y: 12, w: 18, h: 14, rotation: 0,
      person: { name: "Jianao Li", email: "jianao.li@ziegler.de", phone: "334" } }
  ]}]
};

const uid = () => crypto.randomUUID?.() || Math.random().toString(36).slice(2);
const loadJSON = (k, f) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : f; } catch { return f; } };

/* ═══════════════════════ EXPORT / IMPORT / TEAMS ═══════════════════════ */

const downloadBlob = (blob, filename) => {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = filename; a.click();
  setTimeout(() => URL.revokeObjectURL(url), 500);
};

const exportJSON = (data, buildings) => {
  downloadBlob(new Blob([JSON.stringify({ version: 2, exportedAt: new Date().toISOString(), buildings, data }, null, 2)], { type: "application/json" }), "ziegler-campus.json");
};

const exportCSV = (data) => {
  const rows = [["Building", "Floor", "Desk", "Name", "Email", "Phone", "Rot", "X", "Y", "W", "H"]];
  for (const [bId, floors] of Object.entries(data))
    for (const f of floors)
      for (const d of f.desks)
        rows.push([bId, f.name, d.name, d.person?.name || "", d.person?.email || "", d.person?.phone || "", d.rotation || 0, d.x || 0, d.y || 0, d.w || 0, d.h || 0]);
  const csv = rows.map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(",")).join("\n");
  downloadBlob(new Blob([csv], { type: "text/csv;charset=utf-8" }), "ziegler-campus.csv");
};

const buildShareLink = (buildingId, floorId) => {
  const url = new URL(window.location.href);
  if (buildingId) url.searchParams.set("b", buildingId);
  if (floorId) url.searchParams.set("f", floorId);
  return url.toString();
};

const parseDeepLink = () => {
  const u = new URL(window.location.href);
  return { building: u.searchParams.get("b"), floor: u.searchParams.get("f"), desk: u.searchParams.get("d") };
};

/* Optional Teams SDK – try/catch, silently skip if not available */
const initTeams = async () => {
  try {
    const m = await import("@microsoft/teams-js");
    const teams = m.default || m;
    if (teams?.app?.initialize) {
      try { await teams.app.initialize(); } catch { /* not in teams */ }
    }
  } catch { /* no SDK */ }
};

/* ═══════════════════════ MAIN ═══════════════════════ */

export default function ZieglerCampusNavigator() {
  const [lang, setLang] = useState(detectLang);
  const [theme, setTheme] = useState(() => localStorage.getItem("ziegler-theme") || "auto");
  const t = useMemo(() => createT(lang), [lang]);

  const [buildings, setBuildings] = useState(() => loadJSON("ziegler-buildings", INITIAL_BUILDINGS));
  const [data, setData] = useState(() => loadJSON("ziegler-data", INITIAL_DATA));
  const [selected, setSelected] = useState(null);
  const [floorId, setFloorId] = useState(null);
  const [view, setView] = useState("map");
  const [query, setQuery] = useState("");
  const [message, setMessage] = useState("");
  const [isMobile, setIsMobile] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileSidebar, setMobileSidebar] = useState(false);
  const [mobileSearch, setMobileSearch] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [buildingForm, setBuildingForm] = useState({ open: false, mode: "add" });

  const [floorZoom, setFloorZoom] = useState(1);
  const [mapZoom, setMapZoom] = useState(1);
  const [mapPan, setMapPan] = useState({ x: 0, y: 0 });
  const [floorPan, setFloorPan] = useState({ x: 0, y: 0 });
  const [selectedDeskIds, setSelectedDeskIds] = useState([]);

  const history = useRef({ past: [], future: [] });
  const [, forceUpdate] = useState(0);

  const pushHistory = useCallback(() => {
    history.current.past.push({ buildings: JSON.parse(JSON.stringify(buildings)), data: JSON.parse(JSON.stringify(data)) });
    if (history.current.past.length > 50) history.current.past.shift();
    history.current.future = [];
    forceUpdate(v => v + 1);
  }, [buildings, data]);

  const undo = useCallback(() => {
    const h = history.current;
    if (!h.past.length) return;
    h.future.push({ buildings: JSON.parse(JSON.stringify(buildings)), data: JSON.parse(JSON.stringify(data)) });
    const prev = h.past.pop();
    setBuildings(prev.buildings); setData(prev.data);
    setMessage(t("messages.undo")); forceUpdate(v => v + 1);
  }, [buildings, data, t]);

  const redo = useCallback(() => {
    const h = history.current;
    if (!h.future.length) return;
    h.past.push({ buildings: JSON.parse(JSON.stringify(buildings)), data: JSON.parse(JSON.stringify(data)) });
    const next = h.future.pop();
    setBuildings(next.buildings); setData(next.data);
    setMessage(t("messages.redo")); forceUpdate(v => v + 1);
  }, [buildings, data, t]);

  const mutate = useCallback((fn) => { pushHistory(); fn(); }, [pushHistory]);

  /* Boot */
  useEffect(() => {
    initTeams();
    const deep = parseDeepLink();
    if (deep.building) {
      setSelected(deep.building); setView("building");
      setFloorId(deep.floor || (data[deep.building] || [])[0]?.id || null);
    }
  }, []);

  useEffect(() => { localStorage.setItem("ziegler-buildings", JSON.stringify(buildings)); }, [buildings]);
  useEffect(() => { localStorage.setItem("ziegler-data", JSON.stringify(data)); }, [data]);
  useEffect(() => { localStorage.setItem("ziegler-lang", lang); document.documentElement.lang = lang; }, [lang]);
  useEffect(() => { localStorage.setItem("ziegler-theme", theme); }, [theme]);

  useEffect(() => {
    const apply = () => {
      const dark = theme === "dark" || (theme === "auto" && window.matchMedia("(prefers-color-scheme: dark)").matches);
      document.documentElement.classList.toggle("dark", dark);
    };
    apply();
    if (theme === "auto") {
      const mq = window.matchMedia("(prefers-color-scheme: dark)");
      mq.addEventListener("change", apply);
      return () => mq.removeEventListener("change", apply);
    }
  }, [theme]);

  useEffect(() => {
    const check = () => { const m = window.innerWidth < 1024; setIsMobile(m); if (!m) setMobileSidebar(false); };
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  useEffect(() => { if (!message) return; const to = setTimeout(() => setMessage(""), 3000); return () => clearTimeout(to); }, [message]);

  /* Keyboard */
  useEffect(() => {
    const onKey = (e) => {
      const isInput = ["INPUT", "TEXTAREA"].includes(document.activeElement?.tagName);
      const mod = e.metaKey || e.ctrlKey;
      if (mod && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (isMobile) setMobileSearch(v => !v);
        else document.querySelector("header input[placeholder]")?.focus();
      } else if (mod && e.key.toLowerCase() === "z" && !e.shiftKey && !isInput) { e.preventDefault(); undo(); }
      else if (mod && (e.key.toLowerCase() === "y" || (e.shiftKey && e.key.toLowerCase() === "z")) && !isInput) { e.preventDefault(); redo(); }
      else if (e.key === "Escape") { setSettingsOpen(false); setMobileSearch(false); setBuildingForm(f => ({ ...f, open: false })); }
      else if (mod && e.key.toLowerCase() === "p") { e.preventDefault(); window.print(); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [undo, redo, isMobile]);

  /* Derived */
  const floors = selected ? (data[selected] || []) : [];
  const floor = floors.find(f => f.id === floorId) || floors[0];
  const people = useMemo(() => Object.entries(data).flatMap(([b, fs]) =>
    fs.flatMap(f => f.desks.filter(d => d.person).map(d => ({ ...d.person, building: b, floor: f.name, desk: d.name })))), [data]);
  const matches = useMemo(() => query.trim() ? people.filter(p => Object.values(p).join(" ").toLowerCase().includes(query.toLowerCase())) : [], [people, query]);
  const deskCount = useMemo(() => Object.values(data).flat().reduce((s, f) => s + f.desks.length, 0), [data]);
  const occupiedCount = useMemo(() => Object.values(data).flat().reduce((s, f) => s + f.desks.filter(d => d.person).length, 0), [data]);
  const occupancyRate = deskCount ? Math.round((occupiedCount / deskCount) * 100) : 0;

  /* Nav */
  const openBuilding = (id) => {
    setSelected(id); setView("building");
    setFloorId((data[id] || [])[0]?.id || null);
    setQuery(""); setFloorZoom(1); setFloorPan({ x: 0, y: 0 }); setSelectedDeskIds([]);
    if (isMobile) setMobileSidebar(false);
  };

  /* Building CRUD */
  const openAddBuilding = () => setBuildingForm({ open: true, mode: "add", id: "", x: 40, y: 40, w: 15, h: 10 });
  const openEditBuilding = (b) => setBuildingForm({ open: true, mode: "edit", originalId: b.id, id: b.id, x: b.x, y: b.y, w: b.w, h: b.h });

  const saveBuilding = () => {
    const { id, x, y, w, h, mode, originalId } = buildingForm;
    const clean = id.trim().toUpperCase();
    if (!clean) return setMessage(t("building.idRequired"));
    const pos = { x: +x, y: +y, w: +w, h: +h };
    if (mode === "add") {
      if (buildings.some(b => b.id === clean)) return setMessage(t("building.exists"));
      mutate(() => {
        setBuildings(bs => [...bs, { id: clean, ...pos }]);
        setData(d => ({ ...d, [clean]: [] }));
      });
      setMessage(t("building.added", { id: clean }));
    } else {
      if (clean !== originalId && buildings.some(b => b.id === clean)) return setMessage(t("building.exists"));
      mutate(() => {
        setBuildings(bs => bs.map(b => b.id === originalId ? { id: clean, ...pos } : b));
        if (clean !== originalId) {
          setData(d => { const nd = { ...d }; nd[clean] = nd[originalId] || []; delete nd[originalId]; return nd; });
          if (selected === originalId) setSelected(clean);
        }
      });
      setMessage(t("building.updated", { id: clean }));
    }
    setBuildingForm(f => ({ ...f, open: false }));
  };

  const deleteBuilding = (id) => {
    if (!confirm(t("building.deleteConfirm", { id }))) return;
    mutate(() => {
      setBuildings(bs => bs.filter(b => b.id !== id));
      setData(d => { const nd = { ...d }; delete nd[id]; return nd; });
    });
    if (selected === id) { setSelected(null); setView("map"); }
    setMessage(t("building.deleted", { id }));
  };

  /* Floors */
  const addFloor = () => {
    if (!selected) return;
    const name = prompt(t("floors.prompt"));
    if (!name) return;
    const next = { id: uid(), name, desks: [] };
    mutate(() => setData(d => ({ ...d, [selected]: [...(d[selected] || []), next] })));
    setFloorId(next.id); setMessage(t("messages.floorAdded"));
  };
  const deleteFloor = (id) => {
    if (!confirm(t("floors.confirmDelete"))) return;
    mutate(() => setData(d => ({ ...d, [selected]: (d[selected] || []).filter(f => f.id !== id) })));
    setFloorId(null);
  };

  /* Desks */
  const addDesk = () => {
    if (!floor) return;
    const desk = {
      id: uid(), name: t("desks.label", { n: String(floor.desks.length + 1).padStart(2, "0") }),
      x: 8 + (floor.desks.length % 4) * 21, y: 10 + Math.floor(floor.desks.length / 4) * 20,
      w: 18, h: 14, rotation: 0, person: null
    };
    mutate(() => setData(d => ({ ...d, [selected]: d[selected].map(f => f.id === floor.id ? { ...f, desks: [...f.desks, desk] } : f) })));
  };

  const updateDesk = (deskId, patch) => {
    mutate(() => setData(d => ({
      ...d,
      [selected]: d[selected].map(f => f.id === floor.id ? { ...f, desks: f.desks.map(x => x.id === deskId ? { ...x, ...patch } : x) } : f)
    })));
  };

  const deleteDesk = (id) => {
    if (!confirm(t("desks.delete"))) return;
    mutate(() => setData(d => ({ ...d, [selected]: d[selected].map(f => f.id === floor.id ? { ...f, desks: f.desks.filter(x => x.id !== id) } : f) })));
  };

  const moveDesk = (deskId, x, y) => updateDesk(deskId, { x, y });

  const duplicateDesks = () => {
    if (!floor || !selectedDeskIds.length) return setMessage(t("desks.copyNothing"));
    const copies = floor.desks.filter(d => selectedDeskIds.includes(d.id)).map(d => ({
      ...d, id: uid(), name: `${d.name} +`,
      x: Math.min(100 - (d.w || 18), (d.x || 0) + 3), y: Math.min(100 - (d.h || 14), (d.y || 0) + 3),
      person: d.person ? { ...d.person } : null
    }));
    mutate(() => setData(d => ({ ...d, [selected]: d[selected].map(f => f.id === floor.id ? { ...f, desks: [...f.desks, ...copies] } : f) })));
    setSelectedDeskIds(copies.map(d => d.id));
    setMessage(t("messages.copied", { n: copies.length }));
  };

  const alignDesks = (mode) => {
    if (!floor || selectedDeskIds.length < 2) return setMessage(t("desks.alignNeed"));
    const c = floor.desks.filter(d => selectedDeskIds.includes(d.id));
    const left = Math.min(...c.map(d => d.x || 0));
    const right = Math.max(...c.map(d => (d.x || 0) + (d.w || 18)));
    const top = Math.min(...c.map(d => d.y || 0));
    const bottom = Math.max(...c.map(d => (d.y || 0) + (d.h || 14)));
    const cx = (left + right) / 2, cy = (top + bottom) / 2;
    mutate(() => setData(d => ({
      ...d,
      [selected]: d[selected].map(f => f.id === floor.id ? {
        ...f,
        desks: f.desks.map(dd => !selectedDeskIds.includes(dd.id) ? dd : {
          ...dd,
          x: mode === "left" ? left : mode === "hcenter" ? cx - (dd.w || 18) / 2 : mode === "right" ? right - (dd.w || 18) : dd.x,
          y: mode === "top" ? top : mode === "vcenter" ? cy - (dd.h || 14) / 2 : mode === "bottom" ? bottom - (dd.h || 14) : dd.y
        })
      } : f)
    })));
    setMessage(t("desks.alignDone"));
  };

  /* Handlers */
  const handleShare = () => {
    navigator.clipboard?.writeText(buildShareLink(selected || "", floor?.id || ""));
    setMessage(t("messages.shareCopied"));
  };

  const handleImport = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const parsed = JSON.parse(await file.text());
      if (!parsed.data || !parsed.buildings) throw new Error("invalid");
      mutate(() => { setBuildings(parsed.buildings); setData(parsed.data); });
      setMessage(t("messages.imported"));
    } catch { setMessage(t("messages.importError")); }
    e.target.value = "";
  };

  /* ═══════════ RENDER ═══════════ */
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      {isMobile && mobileSidebar && <div className="fixed inset-0 z-30 bg-black/50" onClick={() => setMobileSidebar(false)} />}

      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-40 flex flex-col bg-[#071b33] text-white shadow-xl transition-all duration-300 ${
        isMobile ? `w-72 ${mobileSidebar ? "translate-x-0" : "-translate-x-full"}` : `${sidebarOpen ? "w-64" : "w-20"} translate-x-0`
      }`}>
        <div className="flex h-16 items-center gap-3 border-b border-white/10 px-4 lg:h-20">
          <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-red-500 to-red-700 lg:h-10 lg:w-10">
            <Building2 size={20} />
          </div>
          {(sidebarOpen || isMobile) && (
            <div className="min-w-0 flex-1">
              <div className="truncate font-bold">{t("brand.title")}</div>
              <div className="truncate text-[10px] text-slate-400">{t("brand.subtitle")}</div>
            </div>
          )}
          {!isMobile && (
            <button onClick={() => setSidebarOpen(v => !v)} className="ml-auto rounded-lg p-2 text-slate-300 hover:bg-white/10">
              {sidebarOpen ? <PanelLeftClose size={18} /> : <PanelLeftOpen size={18} />}
            </button>
          )}
          {isMobile && (
            <button onClick={() => setMobileSidebar(false)} className="ml-auto rounded-lg p-2 text-slate-300 hover:bg-white/10">
              <X size={18} />
            </button>
          )}
        </div>

        <nav className="space-y-1 overflow-y-auto p-3">
          {[
            ["map", Map, t("nav.map")],
            ["building", Building2, selected ? t("header.buildingTitle", { id: selected }) : t("nav.building")],
            ["analytics", BarChart3, t("nav.analytics")]
          ].map(([k, I, label]) => (
            <button key={k} onClick={() => { setView(k); if (k !== "building") setSelected(null); if (isMobile) setMobileSidebar(false); }}
              className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm ${view === k ? "bg-[#9b111e] text-white shadow" : "text-slate-300 hover:bg-white/10"}`}>
              <I size={18} className="shrink-0" />{(sidebarOpen || isMobile) && <span className="truncate">{label}</span>}
            </button>
          ))}
          <button onClick={() => setSettingsOpen(true)}
            className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm text-slate-300 hover:bg-white/10">
            <Settings size={18} className="shrink-0" />{(sidebarOpen || isMobile) && <span>{t("nav.settings")}</span>}
          </button>

          {(sidebarOpen || isMobile) && (
            <>
              <div className="mt-3 rounded-xl border border-white/10 bg-white/5 p-3 text-xs text-slate-300">
                <div className="mb-2 flex justify-between"><span>{t("stats.buildings")}</span><b className="text-white">{buildings.length}</b></div>
                <div className="mb-2 flex justify-between"><span>{t("stats.desks")}</span><b className="text-white">{deskCount}</b></div>
                <div className="mb-2 flex justify-between"><span>{t("stats.people")}</span><b className="text-white">{people.length}</b></div>
                <div className="flex justify-between"><span>{t("stats.occupancy")}</span><b className="text-emerald-400">{occupancyRate}%</b></div>
              </div>

              <div className="mt-2 rounded-xl border border-white/10 bg-white/5 p-2">
                <div className="mb-1 flex items-center justify-between px-2 py-1 text-[11px] font-bold text-slate-200">
                  <span className="uppercase tracking-wider">{t("nav.buildings")}</span>
                  <button onClick={openAddBuilding} className="rounded p-1 hover:bg-white/10" title={t("building.add")}><Plus size={14} /></button>
                </div>
                <div className="max-h-52 overflow-y-auto pr-1">
                  {buildings.map(b => (
                    <div key={b.id} className="group flex items-center gap-0.5 rounded-lg px-1 py-1 hover:bg-white/10">
                      <button onClick={() => openBuilding(b.id)}
                        className={`flex-1 truncate rounded px-1.5 py-1 text-left text-sm ${selected === b.id ? "font-semibold text-red-300" : "text-slate-200"}`}>
                        {b.id}<span className="ml-1.5 text-[10px] text-slate-400">{(data[b.id] || []).length}</span>
                      </button>
                      <button onClick={() => openEditBuilding(b)} className="rounded p-1 text-slate-300 opacity-0 hover:bg-white/20 group-hover:opacity-100"><Pencil size={12} /></button>
                      <button onClick={() => deleteBuilding(b.id)} className="rounded p-1 text-red-300 opacity-0 hover:bg-red-500/20 group-hover:opacity-100"><Trash2 size={12} /></button>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </nav>

        <div className={`mt-auto border-t border-white/10 p-4 text-xs text-slate-400 ${sidebarOpen || isMobile ? "" : "text-center"}`}>
          <span className="mr-2 inline-block h-2 w-2 rounded-full bg-emerald-400" />
          {(sidebarOpen || isMobile) && t("messages.autoSaved")}
        </div>
      </aside>

      {/* Main */}
      <main className={`min-h-screen transition-all duration-300 ${isMobile ? "ml-0" : (sidebarOpen ? "ml-64" : "ml-20")}`}>
        <header className="no-print sticky top-0 z-20 flex h-16 items-center justify-between gap-2 border-b bg-white/90 px-3 backdrop-blur dark:bg-slate-900/90 dark:border-slate-800 lg:h-20 lg:px-7">
          <div className="flex min-w-0 items-center gap-2">
            {isMobile && (
              <Button variant="ghost" size="icon" onClick={() => setMobileSidebar(true)}><Menu size={20} /></Button>
            )}
            <div className="min-w-0">
              <h1 className="truncate text-base font-bold lg:text-xl">
                {view === "analytics" ? t("analytics.title") : view === "building" && selected ? t("header.buildingTitle", { id: selected }) : t("header.mapTitle")}
              </h1>
              <p className="truncate text-[11px] text-slate-500 lg:text-sm">{t("header.subtitle")}</p>
            </div>
          </div>

          <div className="flex items-center gap-0.5 lg:gap-1">
            <Button variant="ghost" size="icon" onClick={undo} title={`${t("actions.undo")} (⌘Z)`} disabled={!history.current.past.length}><Undo2 size={18} /></Button>
            <Button variant="ghost" size="icon" onClick={redo} title={`${t("actions.redo")} (⌘Y)`} disabled={!history.current.future.length}><Redo2 size={18} /></Button>

            {!isMobile && (
              <div className="relative ml-2">
                <Search className="pointer-events-none absolute left-3 top-2.5 text-slate-400" size={17} />
                <Input value={query} onChange={e => setQuery(e.target.value)} className="w-72 pl-9 pr-9" placeholder={t("search.placeholder")} />
                {query && <button onClick={() => setQuery("")} className="absolute right-3 top-2.5 text-slate-400"><X size={17} /></button>}
                {query && (
                  <Card className="absolute right-0 top-12 z-50 w-96 shadow-2xl">
                    <div className="max-h-80 overflow-y-auto p-2">
                      {matches.length ? matches.map((p, i) => (
                        <button key={i} onClick={() => openBuilding(p.building)} className="block w-full rounded-lg p-3 text-left hover:bg-slate-50 dark:hover:bg-slate-800">
                          <b>{p.name || "—"}</b>
                          <span className="block text-xs text-slate-500">{p.building} · {p.floor} · {p.desk}</span>
                        </button>
                      )) : <p className="p-3 text-sm text-slate-500">{t("search.empty")}</p>}
                    </div>
                  </Card>
                )}
              </div>
            )}

            {/* Language switcher */}
            <LangSwitcher lang={lang} onChange={setLang} />

            {/* Theme toggle */}
            <Button variant="ghost" size="icon" onClick={() => setTheme(theme === "light" ? "dark" : theme === "dark" ? "auto" : "light")} title={theme}>
              {theme === "dark" ? <Moon size={18} /> : theme === "light" ? <Sun size={18} /> : <Globe size={18} />}
            </Button>

            {isMobile && (
              <Button variant="ghost" size="icon" onClick={() => setMobileSearch(v => !v)}><Search size={20} /></Button>
            )}

            <Button variant="ghost" size="icon" onClick={handleShare} title={t("actions.share")}><Share2 size={18} /></Button>
          </div>
        </header>

        {isMobile && mobileSearch && (
          <div className="sticky top-16 z-10 border-b bg-white px-3 py-2 dark:bg-slate-900 dark:border-slate-800">
            <div className="relative">
              <Search className="absolute left-3 top-2.5 text-slate-400" size={17} />
              <Input autoFocus value={query} onChange={e => setQuery(e.target.value)} className="pl-9 pr-9" placeholder={t("search.mobilePlaceholder")} />
              {query && <button onClick={() => setQuery("")} className="absolute right-3 top-2.5 text-slate-400"><X size={17} /></button>}
            </div>
            {query && (
              <div className="mt-2 max-h-64 overflow-y-auto rounded-xl border dark:border-slate-800">
                {matches.length ? matches.map((p, i) => (
                  <button key={i} onClick={() => { openBuilding(p.building); setMobileSearch(false); setQuery(""); }}
                    className="block w-full border-b p-3 text-left last:border-0 hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800">
                    <b className="text-sm">{p.name}</b>
                    <span className="block text-xs text-slate-500">{p.building} · {p.floor} · {p.desk}</span>
                  </button>
                )) : <p className="p-3 text-sm text-slate-500">{t("search.empty")}</p>}
              </div>
            )}
          </div>
        )}

        <div className="p-3 sm:p-5 lg:p-7">
          <AnimatePresence mode="wait">
            {view === "map" && (
              <motion.div key="map" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-4">
                <Hero t={t} buildings={buildings} deskCount={deskCount} people={people} data={data} onOpenG1={() => openBuilding("G1")} />

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <StatusCard icon={Activity} color="emerald" title={t("status.ready")} subtitle={t("status.readySub")} />
                  <StatusCard icon={MousePointer2} color="blue" title={t("status.interactive")} subtitle={t("status.interactiveSub")} />
                  <StatusCard icon={DoorOpen} color="violet" title={t("status.active", { n: Object.keys(data).length })} subtitle={t("status.activeSub")} />
                </div>

                <Card id="campus-map">
                  <CardHeader className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                    <div>
                      <CardTitle>{t("map.title")}</CardTitle>
                      <p className="mt-1 text-xs text-slate-500">{t("map.hint")}</p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <Button variant="outline" size="sm" onClick={openAddBuilding}><Plus size={15} className="mr-1" />{t("map.addBuilding")}</Button>
                      <Button variant="outline" size="icon" onClick={() => setMapZoom(z => Math.max(.35, +(z - .1).toFixed(2)))}><ZoomOut size={17} /></Button>
                      <Button variant="outline" onClick={() => { setMapZoom(1); setMapPan({ x: 0, y: 0 }); }}>{Math.round(mapZoom * 100)}%</Button>
                      <Button variant="outline" size="icon" onClick={() => setMapZoom(z => Math.min(4, +(z + .1).toFixed(2)))}><ZoomIn size={17} /></Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <CameraViewport zoom={mapZoom} setZoom={setMapZoom} pan={mapPan} setPan={setMapPan}
                      className="h-[50vh] min-h-[340px] sm:h-[60vh] lg:h-[65vh] lg:min-h-[520px]"
                      contentWidth={1100} contentHeight={742.5}>
                      <div className="relative overflow-hidden rounded-xl border bg-slate-100 dark:bg-slate-800"
                        style={{ width: "1100px", height: "742.5px",
                          backgroundImage: "linear-gradient(#dbe3eb 1px, transparent 1px), linear-gradient(90deg, #dbe3eb 1px, transparent 1px)",
                          backgroundSize: "24px 24px" }}>
                        <div className="absolute left-[3%] top-[8%] rounded-lg bg-white/80 px-3 py-2 text-xs font-semibold text-slate-500 shadow-sm">{t("map.label")}</div>
                        <div className="absolute inset-0">
                          {buildings.map(b => (
                            <button key={b.id} onClick={() => openBuilding(b.id)}
                              title={`${b.id} · ${(data[b.id] || []).length}`}
                              className={`group absolute grid place-items-center rounded-md border-2 shadow-sm transition hover:z-10 hover:scale-[1.03] hover:border-[#9b111e] ${
                                data[b.id]?.length ? "border-emerald-700 bg-emerald-100" : "border-slate-500 bg-white"
                              }`}
                              style={{ left: `${b.x}%`, top: `${b.y}%`, width: `${b.w}%`, height: `${b.h}%` }}>
                              <span className="rounded bg-[#071b33] px-1.5 py-0.5 text-[10px] font-bold text-white shadow sm:px-2 sm:py-1 sm:text-xs">{b.id}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    </CameraViewport>
                    <div className="mt-3 flex flex-wrap gap-4 text-[11px] text-slate-500 lg:text-xs">
                      <span><i className="mr-2 inline-block h-3 w-3 rounded border-2 border-[#9b111e]" />{t("map.legendClick")}</span>
                      <span><i className="mr-2 inline-block h-3 w-3 rounded border-2 border-emerald-600 bg-emerald-100" />{t("map.legendData")}</span>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {view === "building" && selected && (
              <motion.div key="building" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-4">
                <Button variant="ghost" size="sm" onClick={() => { setSelected(null); setView("map"); }}>
                  <ChevronLeft size={18} className="mr-1" />{t("nav.map")}
                </Button>

                <div className="flex flex-wrap items-center gap-3">
                  <div className="grid h-11 w-11 place-items-center rounded-2xl bg-[#9b111e] text-white lg:h-14 lg:w-14"><Building2 size={24} /></div>
                  <div>
                    <p className="text-[10px] font-bold tracking-widest text-[#9b111e] lg:text-xs">{t("nav.building").toUpperCase()}</p>
                    <h2 className="text-2xl font-bold lg:text-3xl">{selected}</h2>
                  </div>
                  <div className="ml-auto flex flex-wrap gap-2">
                    <Button variant="outline" size="sm" onClick={() => openEditBuilding(buildings.find(b => b.id === selected))}>
                      <Pencil size={15} className="mr-1" />{t("building.edit")}
                    </Button>
                    <Button size="sm" onClick={addFloor}><Plus size={15} className="mr-1" />{t("floors.add")}</Button>
                  </div>
                </div>

                <Card>
                  <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr]">
                    <aside className="border-b bg-slate-50 p-3 dark:bg-slate-900/50 dark:border-slate-800 lg:border-b-0 lg:border-r lg:p-4">
                      <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:hidden">
                        {floors.map(f => (
                          <button key={f.id} onClick={() => setFloorId(f.id)}
                            className={`shrink-0 rounded-xl border px-3 py-2 text-left text-xs whitespace-nowrap ${floor?.id === f.id ? "border-slate-300 bg-white shadow-sm dark:bg-slate-800 dark:border-slate-700" : "border-transparent bg-white/60 dark:bg-slate-800/60"}`}>
                            <b className="block">{f.name}</b>
                            <span className="text-[10px] text-slate-500">{f.desks.length}</span>
                          </button>
                        ))}
                        <Button variant="outline" size="sm" onClick={addFloor} className="shrink-0"><Plus size={14} /></Button>
                      </div>

                      <div className="hidden lg:block">
                        <div className="mb-3 flex items-center gap-2 px-2 font-bold"><Layers3 size={18} />{t("floors.title")}</div>
                        {floors.map(f => (
                          <div key={f.id} className={`mb-1 flex rounded-xl ${floor?.id === f.id ? "bg-white shadow-sm dark:bg-slate-800" : ""}`}>
                            <button onClick={() => setFloorId(f.id)} className="flex-1 p-3 text-left">
                              <b className="block text-sm">{f.name}</b>
                              <span className="text-xs text-slate-500">{f.desks.length} {t("stats.desks")}</span>
                            </button>
                            <Button variant="ghost" size="icon" onClick={() => deleteFloor(f.id)} className="m-1 text-red-600"><Trash2 size={15} /></Button>
                          </div>
                        ))}
                        {!floors.length && <p className="p-2 text-sm text-slate-500">{t("floors.empty")}</p>}
                      </div>
                    </aside>

                    <div className="p-3 lg:p-6">
                      {floor ? (
                        <>
                          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                            <div>
                              <p className="text-[10px] font-bold text-[#9b111e] lg:text-xs">{selected}</p>
                              <h3 className="text-xl font-bold lg:text-2xl">{floor.name}</h3>
                            </div>
                            <Button onClick={addDesk} size="sm"><Plus size={15} className="mr-1" />{t("desks.add")}</Button>
                          </div>

                          <div className="mb-3 space-y-2 rounded-xl border bg-slate-50 p-2 dark:bg-slate-800/50 dark:border-slate-700">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300 lg:text-sm">
                                <Maximize2 size={14} />{t("desks.zoom", { n: Math.round(floorZoom * 100) })} · {t("desks.selected", { n: selectedDeskIds.length })}
                              </div>
                              <div className="flex gap-1">
                                <Button variant="outline" size="icon" onClick={() => setFloorZoom(z => Math.max(.35, +(z - .1).toFixed(2)))}><ZoomOut size={15} /></Button>
                                <Button variant="outline" size="sm" onClick={() => { setFloorZoom(1); setFloorPan({ x: 0, y: 0 }); }}>100%</Button>
                                <Button variant="outline" size="icon" onClick={() => setFloorZoom(z => Math.min(4, +(z + .1).toFixed(2)))}><ZoomIn size={15} /></Button>
                              </div>
                            </div>
                            <div className="flex flex-wrap gap-1 border-t pt-2 dark:border-slate-700">
                              <Button variant="outline" size="sm" onClick={duplicateDesks}><Copy size={14} className="mr-1" />{t("desks.copy")}</Button>
                              {[["left", AlignLeft], ["hcenter", AlignCenterHorizontal], ["right", AlignRight], ["top", AlignStartVertical], ["vcenter", AlignCenterVertical], ["bottom", AlignEndVertical]].map(([m, I]) => (
                                <Button key={m} title={t(`desks.${m}`)} variant="outline" size="icon" onClick={() => alignDesks(m)}><I size={14} /></Button>
                              ))}
                              {selectedDeskIds.length > 0 && (
                                <Button variant="ghost" size="sm" onClick={() => setSelectedDeskIds([])}>{t("desks.clearSelection")}</Button>
                              )}
                            </div>
                          </div>

                          <FloorPlan building={buildings.find(b => b.id === selected)} desks={floor.desks}
                            zoom={floorZoom} setZoom={setFloorZoom} pan={floorPan} setPan={setFloorPan}
                            selectedIds={selectedDeskIds} setSelectedIds={setSelectedDeskIds}
                            onMove={moveDesk} onChange={updateDesk} onDelete={deleteDesk} t={t} />

                          {!floor.desks.length && (
                            <div className="mt-6 flex min-h-64 flex-col items-center justify-center text-slate-500">
                              <MapPin size={42} className="text-slate-300" />
                              <p className="mt-3 text-sm">{t("desks.emptyHint")}</p>
                            </div>
                          )}
                        </>
                      ) : (
                        <div className="flex min-h-64 flex-col items-center justify-center text-slate-500">
                          <MapPin size={42} className="text-slate-300" />
                          <p className="mt-3 text-sm">{t("desks.floorEmptyHint")}</p>
                        </div>
                      )}
                    </div>
                  </div>
                </Card>
              </motion.div>
            )}

            {view === "analytics" && (
              <motion.div key="analytics" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-4">
                <Analytics t={t} data={data} buildings={buildings} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      <Modal open={buildingForm.open} onClose={() => setBuildingForm(f => ({ ...f, open: false }))}
        title={buildingForm.mode === "add" ? t("building.add") : t("building.edit")}>
        <p className="mb-4 text-xs text-slate-500">{t("building.position")}</p>
        <div className="space-y-3">
          <div>
            <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">{t("building.id")}</label>
            <Input value={buildingForm.id || ""} onChange={e => setBuildingForm(f => ({ ...f, id: e.target.value.toUpperCase() }))} placeholder={t("building.idPlaceholder")} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            {[["x", t("building.x")], ["y", t("building.y")], ["w", t("building.w")], ["h", t("building.h")]].map(([k, l]) => (
              <div key={k}>
                <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">{l}</label>
                <Input type="number" min={0} max={100} step={0.1} value={buildingForm[k] ?? 0}
                  onChange={e => setBuildingForm(f => ({ ...f, [k]: e.target.value }))} />
              </div>
            ))}
          </div>
        </div>
        <div className="mt-5 flex justify-end gap-2">
          <Button variant="ghost" onClick={() => setBuildingForm(f => ({ ...f, open: false }))}>{t("actions.cancel")}</Button>
          <Button onClick={saveBuilding}><Save size={15} className="mr-1" />{t("actions.save")}</Button>
        </div>
      </Modal>

      <Modal open={settingsOpen} onClose={() => setSettingsOpen(false)} title={t("settings.title")}>
        <div className="space-y-5">
          <div>
            <h4 className="mb-2 flex items-center gap-2 text-sm font-bold"><Languages size={16} />{t("settings.language")}</h4>
            <div className="grid grid-cols-3 gap-2">
              {LANGUAGES.map(l => (
                <button key={l.code} onClick={() => setLang(l.code)}
                  className={`rounded-lg border p-2 text-center text-sm ${lang === l.code ? "border-[#9b111e] bg-red-50 text-[#9b111e] dark:bg-red-900/20" : "border-slate-200 dark:border-slate-700"}`}>
                  <div className="text-lg">{l.flag}</div>
                  <div className="mt-1 text-xs font-medium">{l.name}</div>
                </button>
              ))}
            </div>
          </div>

          <div>
            <h4 className="mb-2 text-sm font-bold">{t("settings.theme")}</h4>
            <div className="grid grid-cols-3 gap-2">
              {[["auto", t("settings.themeAuto")], ["light", t("settings.themeLight")], ["dark", t("settings.themeDark")]].map(([v, l]) => (
                <button key={v} onClick={() => setTheme(v)}
                  className={`rounded-lg border p-2 text-sm ${theme === v ? "border-[#9b111e] bg-red-50 text-[#9b111e] dark:bg-red-900/20" : "border-slate-200 dark:border-slate-700"}`}>{l}</button>
              ))}
            </div>
          </div>

          <div>
            <h4 className="mb-2 text-sm font-bold">{t("actions.export")} / {t("actions.import")}</h4>
            <div className="flex flex-wrap gap-2">
              <Button variant="outline" size="sm" onClick={() => exportJSON(data, buildings)}><Download size={14} className="mr-1" />JSON</Button>
              <Button variant="outline" size="sm" onClick={() => exportCSV(data)}><Download size={14} className="mr-1" />CSV</Button>
              <label className="cursor-pointer">
                <input type="file" accept=".json" onChange={handleImport} className="hidden" />
                <span className="inline-flex h-8 items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"><Upload size={14} />JSON</span>
              </label>
              <Button variant="outline" size="sm" onClick={() => window.print()}><Printer size={14} className="mr-1" />{t("actions.print")}</Button>
            </div>
          </div>

          <div>
            <h4 className="mb-2 flex items-center gap-2 text-sm font-bold"><Keyboard size={16} />{t("settings.shortcuts")}</h4>
            <div className="grid grid-cols-1 gap-1 text-xs text-slate-600 dark:text-slate-300 sm:grid-cols-2">
              {[["⌘K / Ctrl+K", t("settings.kSearch")], ["⌘Z / Ctrl+Z", t("settings.kUndo")], ["⌘Y / Ctrl+Y", t("settings.kRedo")], ["Del", t("settings.kDelete")], ["Esc", t("settings.kEscape")], ["⌘P / Ctrl+P", t("settings.kPrint")]].map(([k, v]) => (
                <div key={k} className="flex items-center justify-between rounded-md bg-slate-50 px-2 py-1 dark:bg-slate-800">
                  <kbd className="font-mono text-[11px]">{k}</kbd><span>{v}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-5 flex justify-end">
          <Button onClick={() => setSettingsOpen(false)}>{t("actions.close")}</Button>
        </div>
      </Modal>

      <AnimatePresence>
        {message && (
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            className="fixed bottom-4 left-4 right-4 z-[60] flex items-center gap-2 rounded-xl bg-[#071b33] px-4 py-3 text-sm text-white shadow-2xl sm:left-auto sm:right-6 sm:bottom-6">
            <Save size={17} className="text-emerald-400" />{message}
            <button onClick={() => setMessage("")} className="ml-2 text-slate-300 hover:text-white">×</button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ═══════════════════════ SUBCOMPONENTS ═══════════════════════ */

function LangSwitcher({ lang, onChange }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const onDoc = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, []);
  const current = LANGUAGES.find(l => l.code === lang) || LANGUAGES[0];
  return (
    <div className="relative" ref={ref}>
      <Button variant="ghost" size="icon" onClick={() => setOpen(v => !v)} title={current.name}><Globe size={18} /></Button>
      {open && (
        <div className="absolute right-0 top-11 z-50 w-44 overflow-hidden rounded-xl border bg-white shadow-xl dark:bg-slate-800 dark:border-slate-700">
          {LANGUAGES.map(l => (
            <button key={l.code} onClick={() => { onChange(l.code); setOpen(false); }}
              className={`flex w-full items-center gap-2 px-3 py-2 text-left text-sm hover:bg-slate-50 dark:hover:bg-slate-700 ${lang === l.code ? "text-[#9b111e] font-semibold" : "text-slate-700 dark:text-slate-200"}`}>
              <span>{l.flag}</span><span>{l.name}</span>{lang === l.code && <Check size={14} className="ml-auto" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function Hero({ t, buildings, deskCount, people, data, onOpenG1 }) {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#071b33] via-[#0b3158] to-[#9b111e] p-5 text-white shadow-xl sm:p-6 lg:rounded-3xl lg:p-8">
      <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-red-500/20 blur-3xl" />
      <div className="relative grid grid-cols-1 items-center gap-5 lg:grid-cols-[1.4fr_1fr] lg:gap-8">
        <div>
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px]">
            <Sparkles size={12} />{t("hero.badge")}
          </div>
          <h2 className="max-w-2xl text-2xl font-black leading-tight sm:text-3xl lg:text-4xl">{t("hero.title")}</h2>
          <p className="mt-3 max-w-xl text-xs leading-6 text-blue-100 sm:text-sm">{t("hero.subtitle")}</p>
          <div className="mt-4 flex flex-wrap gap-2 lg:mt-6 lg:gap-3">
            <Button onClick={onOpenG1}>{t("hero.ctaPrimary")}<ArrowRight size={17} className="ml-2" /></Button>
            <Button variant="outline" className="border-white/30 bg-white/10 text-white hover:bg-white/20"
              onClick={() => document.getElementById("campus-map")?.scrollIntoView({ behavior: "smooth" })}>
              {t("hero.ctaSecondary")}
            </Button>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2 lg:gap-3">
          {[[buildings.length, t("stats.buildings"), Building2], [deskCount, t("stats.desks"), BriefcaseBusiness], [people.length, t("stats.people"), Users], [Object.values(data).flat().length, t("stats.floors"), Layers3]].map(([v, l, I]) => (
            <div key={l} className="rounded-2xl border border-white/15 bg-white/10 p-3 backdrop-blur lg:p-4">
              <I size={18} className="text-red-300" />
              <div className="mt-2 text-2xl font-black lg:mt-3 lg:text-3xl">{v}</div>
              <div className="text-[10px] text-blue-100 lg:text-xs">{l}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function StatusCard({ icon: Icon, color, title, subtitle }) {
  const colors = { emerald: "bg-emerald-50 text-emerald-700", blue: "bg-blue-50 text-blue-700", violet: "bg-violet-50 text-violet-700" };
  return (
    <Card>
      <CardContent className="flex items-center gap-4">
        <div className={`grid h-10 w-10 place-items-center rounded-xl lg:h-11 lg:w-11 ${colors[color]}`}><Icon /></div>
        <div className="min-w-0"><b className="block truncate text-sm lg:text-base">{title}</b><p className="truncate text-xs text-slate-500">{subtitle}</p></div>
      </CardContent>
    </Card>
  );
}

function Analytics({ t, data, buildings }) {
  const total = Object.values(data).flat().reduce((s, f) => s + f.desks.length, 0);
  const occupied = Object.values(data).flat().reduce((s, f) => s + f.desks.filter(d => d.person).length, 0);
  const available = total - occupied;
  const rate = total ? Math.round((occupied / total) * 100) : 0;
  const perBuilding = buildings.map(b => {
    const fl = data[b.id] || [];
    const desks = fl.reduce((s, f) => s + f.desks.length, 0);
    const occ = fl.reduce((s, f) => s + f.desks.filter(d => d.person).length, 0);
    return { id: b.id, desks, occ };
  }).filter(x => x.desks > 0);
  const maxDesks = Math.max(...perBuilding.map(x => x.desks), 1);
  return (
    <>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Card><CardContent><div className="text-xs text-slate-500">{t("analytics.total")}</div><div className="mt-1 text-2xl font-black lg:text-3xl">{total}</div></CardContent></Card>
        <Card><CardContent><div className="text-xs text-slate-500">{t("analytics.occupied")}</div><div className="mt-1 text-2xl font-black text-[#9b111e] lg:text-3xl">{occupied}</div></CardContent></Card>
        <Card><CardContent><div className="text-xs text-slate-500">{t("analytics.available")}</div><div className="mt-1 text-2xl font-black text-emerald-600 lg:text-3xl">{available}</div></CardContent></Card>
        <Card><CardContent><div className="text-xs text-slate-500">{t("analytics.rate")}</div><div className="mt-1 text-2xl font-black lg:text-3xl">{rate}%</div></CardContent></Card>
      </div>
      <Card>
        <CardHeader><CardTitle>{t("analytics.perBuilding")}</CardTitle></CardHeader>
        <CardContent>
          {!perBuilding.length ? <p className="text-sm text-slate-500">{t("analytics.noData")}</p> : (
            <div className="space-y-3">
              {perBuilding.map(b => (
                <div key={b.id}>
                  <div className="mb-1 flex justify-between text-xs"><span className="font-semibold">{b.id}</span><span className="text-slate-500">{b.occ} / {b.desks}</span></div>
                  <div className="h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
                    <div className="h-full rounded-full bg-gradient-to-r from-[#9b111e] to-[#c92432]" style={{ width: `${(b.desks / maxDesks) * 100}%` }} />
                  </div>
                  <div className="mt-1 h-1 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
                    <div className="h-full rounded-full bg-emerald-500" style={{ width: `${(b.occ / b.desks) * 100}%` }} />
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </>
  );
}

/* CameraViewport – Pan + Zoom + Pinch */
function CameraViewport({ zoom, setZoom, pan, setPan, contentWidth, contentHeight, className = "", children }) {
  const pointers = useRef(new Map());
  const pinch = useRef(null);

  const handleDown = (e) => {
    if (e.pointerType === "touch") {
      const interactive = e.target.closest("button,input,[data-floor-area] .absolute");
      if (!interactive) {
        pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
        if (pointers.current.size === 2) {
          const pts = [...pointers.current.values()];
          pinch.current = {
            dist: Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y),
            zoom, pan: { ...pan },
            center: { x: (pts[0].x + pts[1].x) / 2, y: (pts[0].y + pts[1].y) / 2 }
          };
          window.dispatchEvent(new Event("canceldeskdrag"));
          return;
        }
        if (pointers.current.size > 1) return;
      }
    }
    const interactive = e.target.closest("button,input,[data-floor-area] .absolute");
    if (interactive && e.button === 0) return;
    if (e.button !== 0 && e.button !== 1) return;
    e.preventDefault();
    const sx = e.clientX, sy = e.clientY, origin = { ...pan };
    const move = ev => { if (pinch.current) return; setPan({ x: origin.x + ev.clientX - sx, y: origin.y + ev.clientY - sy }); };
    const stop = () => { window.removeEventListener("pointermove", move); window.removeEventListener("pointerup", stop); };
    window.addEventListener("pointermove", move); window.addEventListener("pointerup", stop);
  };

  const handleMove = (e) => {
    if (e.pointerType === "touch" && pointers.current.has(e.pointerId)) {
      pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pinch.current && pointers.current.size === 2) {
        const pts = [...pointers.current.values()];
        const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
        const rect = e.currentTarget.getBoundingClientRect();
        const nz = Math.max(.35, Math.min(4, pinch.current.zoom * (dist / pinch.current.dist)));
        const cx = pinch.current.center.x - rect.left, cy = pinch.current.center.y - rect.top;
        const wx = (cx - pinch.current.pan.x) / pinch.current.zoom;
        const wy = (cy - pinch.current.pan.y) / pinch.current.zoom;
        setPan({ x: cx - wx * nz, y: cy - wy * nz }); setZoom(nz);
      }
    }
  };

  const handleUp = (e) => { pointers.current.delete(e.pointerId); if (pointers.current.size < 2) pinch.current = null; };

  const handleWheel = (e) => {
    e.preventDefault();
    const rect = e.currentTarget.getBoundingClientRect();
    if (e.ctrlKey || e.metaKey) {
      const next = Math.max(.35, Math.min(4, +(zoom + (e.deltaY < 0 ? .12 : -.12)).toFixed(2)));
      const px = e.clientX - rect.left, py = e.clientY - rect.top;
      const wx = (px - pan.x) / zoom, wy = (py - pan.y) / zoom;
      setPan({ x: px - wx * next, y: py - wy * next }); setZoom(next);
    } else setPan(v => ({ x: v.x - e.deltaX, y: v.y - e.deltaY }));
  };

  return (
    <div onPointerDown={handleDown} onPointerMove={handleMove} onPointerUp={handleUp} onPointerCancel={handleUp}
      onWheel={handleWheel}
      className={`relative overflow-hidden rounded-2xl border bg-slate-300 cursor-grab active:cursor-grabbing dark:bg-slate-700 ${className}`}
      style={{ touchAction: "none" }}>
      <div className="pointer-events-none absolute left-3 bottom-3 z-40 rounded-lg bg-slate-900/80 px-3 py-2 text-[10px] text-white shadow sm:text-[11px]">
        ⌘/Ctrl+Wheel: Zoom · Pinch: Zoom · Drag: Pan
      </div>
      <div style={{ position: "absolute", left: 0, top: 0, width: contentWidth, height: contentHeight,
        transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`, transformOrigin: "0 0", transition: "transform 80ms linear" }}>
        {children}
      </div>
    </div>
  );
}

/* FloorPlan */
function FloorPlan({ building, desks, zoom, setZoom, pan, setPan, selectedIds, setSelectedIds, onMove, onChange, onDelete, t }) {
  const ratio = Math.max(1.15, Math.min(4, building ? building.w / building.h : 1.8));
  const height = 1600 / ratio;

  const beginDrag = (event, desk) => {
    event.preventDefault(); event.stopPropagation();
    event.currentTarget.setPointerCapture?.(event.pointerId);
    const area = event.currentTarget.closest("[data-floor-area]");
    const rect = area.getBoundingClientRect();
    const sx = event.clientX, sy = event.clientY;
    const sl = desk.x ?? 8, st = desk.y ?? 12;
    const turned = Math.abs((desk.rotation || 0) % 180) === 90;
    const fw = turned ? (desk.h || 14) : (desk.w || 18);
    const fh = turned ? (desk.w || 18) : (desk.h || 14);
    const move = e => onMove(desk.id,
      Math.max(0, Math.min(100 - fw, sl + (e.clientX - sx) / rect.width * 100)),
      Math.max(0, Math.min(100 - fh, st + (e.clientY - sy) / rect.height * 100)));
    const stop = () => {
      window.removeEventListener("pointermove", move); window.removeEventListener("pointerup", stop);
      window.removeEventListener("canceldeskdrag", stop);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", stop);
    window.addEventListener("canceldeskdrag", stop);
  };

  const rotate = (d, dir) => {
    const w = d.w || 18, h = d.h || 14;
    const cx = (d.x ?? 8) + w / 2, cy = (d.y ?? 12) + h / 2;
    onChange(d.id, { w: h, h: w, x: Math.max(0, Math.min(100 - h, cx - h / 2)), y: Math.max(0, Math.min(100 - w, cy - w / 2)), rotation: ((d.rotation || 0) + dir * 90 + 360) % 360 });
  };

  const resize = (d, factor) => {
    const w = d.w || 18, h = d.h || 14;
    const cx = (d.x ?? 8) + w / 2, cy = (d.y ?? 12) + h / 2;
    const nw = Math.max(8, Math.min(45, w * factor)), nh = Math.max(7, Math.min(40, h * factor));
    onChange(d.id, { w: nw, h: nh, x: Math.max(0, Math.min(100 - nw, cx - nw / 2)), y: Math.max(0, Math.min(100 - nh, cy - nh / 2)) });
  };

  const beginResize = (event, d) => {
    event.preventDefault(); event.stopPropagation();
    const area = event.currentTarget.closest("[data-floor-area]");
    const rect = area.getBoundingClientRect();
    const sx = event.clientX, sy = event.clientY;
    const sw = d.w || 18, sh = d.h || 14;
    const move = e => {
      const nw = Math.max(5, Math.min(60, sw + (e.clientX - sx) / rect.width * 100));
      const nh = Math.max(5, Math.min(60, sh + (e.clientY - sy) / rect.height * 100));
      onChange(d.id, { w: Math.min(nw, 100 - (d.x || 0)), h: Math.min(nh, 100 - (d.y || 0)) });
    };
    const stop = () => { window.removeEventListener("pointermove", move); window.removeEventListener("pointerup", stop); };
    window.addEventListener("pointermove", move); window.addEventListener("pointerup", stop);
  };

  return (
    <CameraViewport zoom={zoom} setZoom={setZoom} pan={pan} setPan={setPan}
      className="h-[55vh] min-h-[380px] sm:h-[60vh] lg:h-[68vh] lg:min-h-[620px]"
      contentWidth={1600} contentHeight={height}>
      <div data-floor-area onClick={() => setSelectedIds([])}
        className="relative overflow-hidden rounded-2xl border-4 border-slate-700 bg-slate-100 shadow-inner dark:bg-slate-800"
        style={{ width: "1600px", height: `${height}px`,
          backgroundImage: "linear-gradient(#d9e0e7 1px, transparent 1px), linear-gradient(90deg, #d9e0e7 1px, transparent 1px)",
          backgroundSize: "28px 28px" }}>
        <div className="pointer-events-none absolute left-3 top-3 rounded bg-slate-800 px-3 py-1 text-xs font-bold text-white">
          {t("hero.badge")}
        </div>

        {desks.map(d => (
          <motion.div key={d.id} layout
            onClick={e => {
              e.stopPropagation();
              setSelectedIds(ids => e.ctrlKey || e.metaKey ? (ids.includes(d.id) ? ids.filter(x => x !== d.id) : [...ids, d.id]) : [d.id]);
            }}
            className={`absolute z-10 rounded-xl border-2 bg-white shadow-lg transition-shadow dark:bg-slate-700 ${selectedIds.includes(d.id) ? "border-orange-500 ring-4 ring-orange-300/60" : "border-blue-700"}`}
            style={{ left: `${d.x ?? 8}%`, top: `${d.y ?? 12}%`, width: `${d.w || 18}%`, height: `${d.h || 14}%`, touchAction: "none" }}>
            <button onPointerDown={e => beginDrag(e, d)}
              className="flex w-full cursor-move items-center gap-2 rounded-t-lg bg-blue-700 px-2 py-1.5 text-left text-[11px] font-bold text-white sm:px-3 sm:py-2 sm:text-xs">
              <Grip size={12} className="shrink-0" />
              <span className="truncate">{d.name}</span>
            </button>

            <div className="overflow-hidden p-1.5 text-[10px] sm:p-2 sm:text-xs">
              {d.person ? (
                <>
                  <button onClick={() => {
                    const name = prompt(t("desks.rename"), d.person.name);
                    if (name !== null) onChange(d.id, { person: { ...d.person, name } });
                  }} className="block w-full truncate text-left font-bold">{d.person.name || "—"}</button>
                  <div className="mt-0.5 truncate text-slate-500">{d.person.email}</div>
                  <div className="truncate text-slate-500">{d.person.phone}</div>
                </>
              ) : (
                <button onClick={() => onChange(d.id, { person: { name: "", email: "", phone: "" } })}
                  className="flex items-center gap-1 text-blue-700 dark:text-blue-400">
                  <Plus size={11} />{t("desks.addPerson")}
                </button>
              )}
            </div>

            <div className="absolute right-0.5 top-0.5 flex">
              <button title={t("desks.rotateLeft")} onPointerDown={e => e.stopPropagation()} onClick={() => rotate(d, -1)} className="rounded p-0.5 text-white hover:bg-white/20"><RotateCcw size={11} /></button>
              <button title={t("desks.rotateRight")} onPointerDown={e => e.stopPropagation()} onClick={() => rotate(d, 1)} className="rounded p-0.5 text-white hover:bg-white/20"><RotateCw size={11} /></button>
              <button title={t("desks.rename")} onPointerDown={e => e.stopPropagation()} onClick={() => {
                const name = prompt(t("desks.rename"), d.name);
                if (name) onChange(d.id, { name });
              }} className="hidden rounded p-0.5 text-white hover:bg-white/20 sm:inline-block"><Save size={11} /></button>
              <button title={t("actions.delete")} onPointerDown={e => e.stopPropagation()} onClick={() => onDelete(d.id)} className="rounded p-0.5 text-white hover:bg-red-800"><Trash2 size={11} /></button>
            </div>

            <div className="absolute bottom-1 right-1 flex gap-0.5 rounded bg-white/90 p-0.5 shadow">
              <button title={t("desks.resizeSmall")} onClick={() => resize(d, .8)} className="grid h-5 w-5 place-items-center rounded border text-slate-700 hover:bg-slate-100"><ZoomOut size={11} /></button>
              <button title={t("desks.resizeBig")} onClick={() => resize(d, 1.2)} className="grid h-5 w-5 place-items-center rounded border text-slate-700 hover:bg-slate-100"><ZoomIn size={11} /></button>
            </div>

            <button title={t("desks.resizeDrag")} onPointerDown={e => beginResize(e, d)}
              className="absolute -bottom-1 -right-1 z-30 h-4 w-4 cursor-nwse-resize rounded-sm border-2 border-white bg-orange-500 shadow" />
          </motion.div>
        ))}
      </div>
    </CameraViewport>
  );
}