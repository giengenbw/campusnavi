import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Building2, ChevronLeft, Layers3, Plus, Trash2, UserRound,
  Mail, Phone, MapPin, Search, X, Users, Save, Map, BriefcaseBusiness,
  PanelLeftClose, PanelLeftOpen, ZoomIn, ZoomOut, RotateCcw, RotateCw,
  Grip, Copy, AlignLeft, AlignCenterHorizontal, AlignRight,
  AlignStartVertical, AlignCenterVertical, AlignEndVertical, Grid3X3,
  Sparkles, ArrowRight, CheckCircle2, Clock, Wrench, SlidersHorizontal,
  Download, Upload, Undo2, Edit3, Compass, Globe, Share2, CalendarCheck,
  Filter, BarChart3, ShieldCheck, Layers, Maximize2, Link2, Check,
  Monitor, Wifi, Accessibility, Sun, Moon, Eye, FileSpreadsheet
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

/**
 * ZIEGLER Campus Workplace OS (Seatty++ / Microsoft Loop Adaptive Edition)
 * - Trilingual support: DE (Deutsch), EN (English), ZH (中文)
 * - Microsoft Loop deep capabilities:
 *   1. URL hash / query state synchronization (#loop=...) for instant Loop component sharing & deep linking
 *   2. BroadcastChannel + localStorage live sync across Loop embeds / tabs
 *   3. Loop-ready Markdown / Table / Deep-Link clipboard export (paste directly into Loop pages/tables!)
 *   4. PostMessage height/resize handshake for seamless iframe embedding in Loop / Teams
 *   5. Compact/Embedded adaptive UI + Mobile Touch (Pinch-to-Zoom, Drag, Bottom Bar)
 * - Beyond Seatty features:
 *   1. Dynamic Building & Floor creation/editing
 *   2. Desk amenities & zones (Standing Desk, Dual Monitor, Quiet Zone, USB-C Dock)
 *   3. One-click Today Booking + Occupancy Analytics
 *   4. Multi-select alignment, rotation, grid snap, undo stack, CSV/JSON export & import
 */

const I18N = {
  de: {
    appName: "ZIEGLER Space OS",
    appSub: "WORKPLACE & LOOP · GIENGEN",
    campusMap: "Campus Lageplan",
    floorsDesks: "Etagen & Plätze",
    analytics: "Auslastung & Insights",
    searchPlaceholder: "Person, Platz, E-Mail, Abteilung oder Zone suchen...",
    noMatches: "Keine passenden Arbeitsplätze oder Personen gefunden",
    freeDesks: "Freie Plätze",
    assignedDesks: "Fest vergeben",
    flexDesks: "Shared / Flex",
    buildings: "Gebäude",
    occupancyRate: "Auslastungsquote",
    interactiveMap: "Interaktiver Werkplan Giengen",
    mapHint: "Gebäude antippen zum Öffnen, + nutzen zum Anlegen",
    addBuilding: "Gebäude",
    editBuilding: "Gebäude bearbeiten",
    newBuilding: "Neues Gebäude anlegen",
    buildingCode: "Kürzel *",
    buildingName: "Bezeichnung",
    posAndSize: "Position & Größe auf dem Lageplan (%)",
    addFloor: "Etage",
    newFloorTitle: "Neue Etage anlegen",
    floorLabel: "Etagenbezeichnung",
    addDesk: "Arbeitsplatz",
    snapGrid: "Raster",
    undo: "Rückgängig",
    all: "Alle",
    free: "Frei",
    assigned: "Belegt",
    flex: "Flex",
    maintenance: "Gesperrt",
    deskDetails: "Platz-Details & Buchung",
    selectDeskHint: "Wählen Sie einen Platz im Plan aus, um Mitarbeiter zuzuweisen, den Status zu ändern, Zonen/Ausstattung zu pflegen oder direkt zu buchen.",
    floorOverview: "Etagen-Übersicht",
    unassigned: "Nicht zugewiesen",
    statusAvail: "Status & Verfügbarkeit",
    deskName: "Platz-Nummer / Bezeichnung",
    assignedPerson: "Zugewiesene Person",
    releaseDesk: "Freigeben",
    bookForToday: "Heute für mich reservieren",
    bookedByMe: "Heute gebucht (Team-Sync)",
    fullName: "Vollständiger Name",
    email: "E-Mail",
    phone: "Durchwahl / Tel.",
    dept: "Abteilung",
    amenities: "Ausstattung & Zone",
    orientationSize: "Ausrichtung & Größe",
    deleteDesk: "Arbeitsplatz löschen",
    save: "Speichern",
    cancel: "Abbrechen",
    delete: "Löschen",
    exportJson: "JSON Backup",
    importJson: "JSON Import",
    exportCsv: "CSV / Excel",
    copyLoopLink: "Loop-Link kopieren",
    copyLoopTable: "Loop-Tabelle kopieren",
    copied: "In Zwischenablage kopiert (bereit für Microsoft Loop)",
    loopMode: "LOOP SYNC",
    autoSave: "Live & Loop-Sync aktiv",
    touchHint: "Ziehen: Verschieben · Strg+Rad / 2 Finger: Zoom",
    noFloorsInBuilding: "Noch keine Etage in diesem Gebäude",
    createFirstFloor: "Erste Etage anlegen",
    noFloorsDesc: "Legen Sie die erste Etage an, um Arbeitsplätze und Zonen zu planen.",
    selectedCount: "Plätze ausgewählt",
    multiSelectHint: "Nutzen Sie die Werkzeugleiste oben zum Ausrichten, Duplizieren oder Löschen.",
    duplicate: "Kopieren",
    amenityList: {
      standing: "Stehtisch",
      dualMonitor: "2× Monitor",
      quiet: "Ruhezone",
      docking: "USB-C Dock"
    }
  },
  en: {
    appName: "ZIEGLER Space OS",
    appSub: "WORKPLACE & LOOP · GIENGEN",
    campusMap: "Campus Map",
    floorsDesks: "Floors & Desks",
    analytics: "Analytics & Insights",
    searchPlaceholder: "Search person, desk, email, department, or zone...",
    noMatches: "No matching desks or people found",
    freeDesks: "Available Desks",
    assignedDesks: "Assigned",
    flexDesks: "Shared / Flex",
    buildings: "Buildings",
    occupancyRate: "Occupancy Rate",
    interactiveMap: "Interactive Campus Map Giengen",
    mapHint: "Tap a building to open or click + to add a new building",
    addBuilding: "Building",
    editBuilding: "Edit Building",
    newBuilding: "Create New Building",
    buildingCode: "Code *",
    buildingName: "Name / Function",
    posAndSize: "Position & Size on Campus Map (%)",
    addFloor: "Floor",
    newFloorTitle: "Create New Floor",
    floorLabel: "Floor Name",
    addDesk: "Add Desk",
    snapGrid: "Snap Grid",
    undo: "Undo",
    all: "All",
    free: "Free",
    assigned: "Assigned",
    flex: "Flex",
    maintenance: "Blocked",
    deskDetails: "Desk Details & Booking",
    selectDeskHint: "Select a desk on the floor plan to assign staff, change status, configure amenities, or book instantaneously.",
    floorOverview: "Floor Overview",
    unassigned: "Unassigned",
    statusAvail: "Status & Availability",
    deskName: "Desk ID / Label",
    assignedPerson: "Assigned Person",
    releaseDesk: "Release",
    bookForToday: "Book Today for Me",
    bookedByMe: "Booked Today (Team Sync)",
    fullName: "Full Name",
    email: "Email",
    phone: "Extension / Phone",
    dept: "Department",
    amenities: "Amenities & Zone",
    orientationSize: "Rotation & Size",
    deleteDesk: "Delete Desk",
    save: "Save",
    cancel: "Cancel",
    delete: "Delete",
    exportJson: "JSON Backup",
    importJson: "JSON Import",
    exportCsv: "CSV / Excel",
    copyLoopLink: "Copy Loop Link",
    copyLoopTable: "Copy Loop Table",
    copied: "Copied to clipboard (ready for Microsoft Loop)",
    loopMode: "LOOP SYNC",
    autoSave: "Live & Loop Sync Active",
    touchHint: "Drag: Pan · Ctrl+Wheel / 2 Fingers: Zoom",
    noFloorsInBuilding: "No floors in this building yet",
    createFirstFloor: "Create First Floor",
    noFloorsDesc: "Add the first floor to start designing desks and zones.",
    selectedCount: "desks selected",
    multiSelectHint: "Use the toolbar above to align, duplicate, or delete selected desks.",
    duplicate: "Duplicate",
    amenityList: {
      standing: "Sit-Stand",
      dualMonitor: "Dual 4K",
      quiet: "Quiet Zone",
      docking: "USB-C Dock"
    }
  },
  zh: {
    appName: "ZIEGLER 智慧工位中枢",
    appSub: "WORKPLACE & LOOP · GIENGEN",
    campusMap: "园区总览图",
    floorsDesks: "楼层与工位",
    analytics: "空间洞察分析",
    searchPlaceholder: "搜索员工、工位编号、邮箱、部门或区域...",
    noMatches: "未找到匹配的工位或员工",
    freeDesks: "空闲可预订",
    assignedDesks: "固定分配",
    flexDesks: "共享 / 弹性",
    buildings: "建筑楼宇",
    occupancyRate: "整体利用率",
    interactiveMap: "Giengen 厂区交互地图",
    mapHint: "点击建筑进入楼层，或点击 + 添加新建筑",
    addBuilding: "新建筑",
    editBuilding: "编辑建筑",
    newBuilding: "新建建筑",
    buildingCode: "编号 *",
    buildingName: "建筑名称 / 用途",
    posAndSize: "厂区地图位置与尺寸 (%)",
    addFloor: "新楼层",
    newFloorTitle: "添加新楼层",
    floorLabel: "楼层名称",
    addDesk: "添加工位",
    snapGrid: "网格吸附",
    undo: "撤销",
    all: "全部",
    free: "空闲",
    assigned: "已分配",
    flex: "共享",
    maintenance: "维护中",
    deskDetails: "工位详情与预订",
    selectDeskHint: "点击平面图中的任意工位，即可分配人员、切换状态、配置硬件设备或一键预订。",
    floorOverview: "本层工位清单",
    unassigned: "未分配",
    statusAvail: "状态与可用性",
    deskName: "工位编号 / 名称",
    assignedPerson: "当前人员 / 预订人",
    releaseDesk: "释放工位",
    bookForToday: "一键预订今日工位",
    bookedByMe: "今日已预订（Loop 同步）",
    fullName: "员工姓名",
    email: "企业邮箱",
    phone: "分机 / 电话",
    dept: "所属部门",
    amenities: "工位配置与区域标签",
    orientationSize: "旋转角度与尺寸",
    deleteDesk: "删除工位",
    save: "保存",
    cancel: "取消",
    delete: "删除",
    exportJson: "导出 JSON",
    importJson: "导入 JSON",
    exportCsv: "导出 CSV",
    copyLoopLink: "复制 Loop 链接",
    copyLoopTable: "复制 Loop 表格",
    copied: "已复制到剪贴板，可直接粘贴至 Microsoft Loop",
    loopMode: "LOOP 联动",
    autoSave: "实时保存 & Loop 同步中",
    touchHint: "单指/左键：平移 · 双指/Ctrl+滚轮：缩放",
    noFloorsInBuilding: "该建筑尚未添加楼层",
    createFirstFloor: "创建首个楼层",
    noFloorsDesc: "添加楼层后即可自由拖拽排布工位并分配人员。",
    selectedCount: "个工位已选中",
    multiSelectHint: "可使用上方工具栏进行对齐、复制或批量删除。",
    duplicate: "复制",
    amenityList: {
      standing: "升降桌",
      dualMonitor: "双屏显示器",
      quiet: "安静区",
      docking: "雷电拓展坞"
    }
  }
};

const DEFAULT_BUILDINGS = [
  { id: "G1", name: "G1 Einkauf & Verwaltung / Procurement & Admin", x: 38.2, y: 55.5, w: 20.3, h: 10.1 },
  { id: "G2", name: "G2 Konstruktion / Engineering", x: 38.2, y: 36, w: 20.3, h: 18.8 },
  { id: "G3", name: "G3 Produktion Süd / South Production", x: 29.7, y: 36.2, w: 8.1, h: 31.3 },
  { id: "G5", name: "G5 Logistik / Logistics", x: 27.5, y: 36, w: 2, h: 31 },
  { id: "H1", name: "H1 Montage / Assembly", x: 37, y: 25.5, w: 24, h: 5.1 },
  { id: "H2", name: "H2 Vorfertigung / Pre-Assembly", x: 34, y: 25.5, w: 3, h: 5.1 },
  { id: "H1.1", name: "H1.1 Prüfstand / Test Bay", x: 61, y: 25.5, w: 3.5, h: 5.1 },
  { id: "Z1", name: "Z1 Zentrale / HQ Hub", x: 4, y: 55, w: 15, h: 9.5 },
  { id: "F4", name: "F4 Fertigung / Manufacturing", x: 5.5, y: 70.5, w: 13, h: 20 },
  { id: "F2", name: "F2 Halle / Hall F2", x: 21.5, y: 70.4, w: 15.5, h: 12.5 },
  { id: "C1", name: "C1 Service / Customer Service", x: 67.5, y: 84.5, w: 10.5, h: 10 },
  { id: "A", name: "A Empfang / Reception", x: 83.6, y: 87.2, w: 5.5, h: 5 }
];

const INITIAL_DATA = {
  G1: [
    {
      id: "floor-g1-1",
      name: "1. Stock / Einkauf (1F)",
      desks: [
        {
          id: "desk-demo-1",
          name: "G1-101",
          x: 8, y: 14, w: 16, h: 13,
          rotation: 0,
          status: "assigned",
          amenities: ["standing", "dualMonitor", "docking"],
          person: { name: "Jianao Li", email: "jianao.li@ziegler.de", phone: "334", dept: "Einkauf / Procurement" }
        },
        {
          id: "desk-demo-2",
          name: "G1-102",
          x: 28, y: 14, w: 16, h: 13,
          rotation: 0,
          status: "available",
          amenities: ["standing", "docking"],
          person: null
        },
        {
          id: "desk-demo-3",
          name: "G1-103",
          x: 48, y: 14, w: 16, h: 13,
          rotation: 0,
          status: "flex",
          amenities: ["dualMonitor", "quiet"],
          person: { name: "Flex Spot #03", email: "flex@ziegler.de", phone: "-", dept: "Hybrid Pool" }
        }
      ]
    }
  ]
};

const STATUS_META = {
  available: {
    color: "bg-emerald-600",
    border: "border-emerald-600",
    badge: "bg-emerald-100 text-emerald-800",
    bar: "bg-emerald-500",
    icon: CheckCircle2
  },
  assigned: {
    color: "bg-blue-700",
    border: "border-blue-700",
    badge: "bg-blue-100 text-blue-800",
    bar: "bg-blue-600",
    icon: UserRound
  },
  flex: {
    color: "bg-amber-600",
    border: "border-amber-600",
    badge: "bg-amber-100 text-amber-800",
    bar: "bg-amber-500",
    icon: Clock
  },
  maintenance: {
    color: "bg-slate-600",
    border: "border-slate-600",
    badge: "bg-slate-200 text-slate-700",
    bar: "bg-slate-500",
    icon: Wrench
  }
};

const uid = () => crypto.randomUUID?.() || Math.random().toString(36).slice(2, 10);

function encodeLoopHash(payload) {
  try {
    const json = JSON.stringify(payload);
    const b64 = btoa(unescape(encodeURIComponent(json)));
    return `#loop=${encodeURIComponent(b64)}`;
  } catch {
    return "";
  }
}

function decodeLoopHash() {
  try {
    const hash = window.location.hash || "";
    const match = hash.match(/loop=([^&]+)/);
    if (!match) return null;
    const json = decodeURIComponent(escape(atob(decodeURIComponent(match[1]))));
    return JSON.parse(json);
  } catch {
    return null;
  }
}

export default function ZieglerCampusNavigator() {
  const [lang, setLang] = useState(() => {
    const saved = localStorage.getItem("ziegler-lang");
    if (saved && I18N[saved]) return saved;
    const nav = (navigator.language || "de").toLowerCase();
    if (nav.startsWith("zh")) return "zh";
    if (nav.startsWith("en")) return "en";
    return "de";
  });
  const t = I18N[lang] || I18N.de;

  const loopSeed = useMemo(() => decodeLoopHash(), []);

  const [buildings, setBuildings] = useState(() => {
    if (loopSeed?.buildings) return loopSeed.buildings;
    try { return JSON.parse(localStorage.getItem("ziegler-buildings-v3")) || DEFAULT_BUILDINGS; }
    catch { return DEFAULT_BUILDINGS; }
  });

  const [data, setData] = useState(() => {
    if (loopSeed?.data) return loopSeed.data;
    try { return JSON.parse(localStorage.getItem("ziegler-campus-v3")) || INITIAL_DATA; }
    catch { return INITIAL_DATA; }
  });

  const [history, setHistory] = useState([]);
  const [activeTab, setActiveTab] = useState(loopSeed?.tab || "map");
  const [selectedBuildingId, setSelectedBuildingId] = useState(loopSeed?.buildingId || null);
  const [floorId, setFloorId] = useState(loopSeed?.floorId || null);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [amenityFilter, setAmenityFilter] = useState("all");
  const [message, setMessage] = useState("");

  const containerRef = useRef(null);
  const channelRef = useRef(null);
  const [isCompact, setIsCompact] = useState(false);
  const [isEmbedded, setIsEmbedded] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const [floorZoom, setFloorZoom] = useState(1);
  const [mapZoom, setMapZoom] = useState(1);
  const [mapPan, setMapPan] = useState({ x: 0, y: 0 });
  const [floorPan, setFloorPan] = useState({ x: 0, y: 0 });
  const [snapToGrid, setSnapToGrid] = useState(true);

  const [selectedDeskIds, setSelectedDeskIds] = useState([]);
  const [showBuildingModal, setShowBuildingModal] = useState(false);
  const [editingBuilding, setEditingBuilding] = useState(null);
  const [showFloorModal, setShowFloorModal] = useState(false);
  const [newFloorName, setNewFloorName] = useState("");

  useEffect(() => {
    localStorage.setItem("ziegler-lang", lang);
  }, [lang]);

  useEffect(() => {
    setIsEmbedded(window.self !== window.top);
    const updateSize = () => {
      const width = containerRef.current?.offsetWidth || window.innerWidth;
      const height = containerRef.current?.offsetHeight || window.innerHeight;
      setIsCompact(width < 940);
      if (width < 1120) setSidebarOpen(false);
      try {
        window.parent?.postMessage({ type: "ZIEGLER_LOOP_RESIZE", width, height }, "*");
      } catch {}
    };
    updateSize();
    const ro = new ResizeObserver(updateSize);
    if (containerRef.current) ro.observe(containerRef.current);
    window.addEventListener("resize", updateSize);
    return () => { ro.disconnect(); window.removeEventListener("resize", updateSize); };
  }, []);

  useEffect(() => {
    try {
      const ch = new BroadcastChannel("ziegler-loop-sync");
      channelRef.current = ch;
      ch.onmessage = (ev) => {
        if (ev.data?.source === "remote") return;
        if (ev.data?.type === "STATE_UPDATE") {
          if (ev.data.data) setData(ev.data.data);
          if (ev.data.buildings) setBuildings(ev.data.buildings);
        }
      };
      return () => ch.close();
    } catch {}
  }, []);

  const broadcastState = (nextData, nextBuildings) => {
    try {
      channelRef.current?.postMessage({ type: "STATE_UPDATE", data: nextData, buildings: nextBuildings });
    } catch {}
  };

  useEffect(() => {
    localStorage.setItem("ziegler-campus-v3", JSON.stringify(data));
    broadcastState(data, buildings);
  }, [data]);

  useEffect(() => {
    localStorage.setItem("ziegler-buildings-v3", JSON.stringify(buildings));
    broadcastState(data, buildings);
  }, [buildings]);

  useEffect(() => {
    const hash = encodeLoopHash({
      tab: activeTab,
      buildingId: selectedBuildingId,
      floorId,
      buildings,
      data
    });
    if (hash && hash.length < 18000 && window.location.hash !== hash) {
      window.history.replaceState(null, "", hash);
    }
  }, [activeTab, selectedBuildingId, floorId, buildings, data]);

  const notify = (msg) => {
    setMessage(msg);
    setTimeout(() => setMessage((prev) => (prev === msg ? "" : prev)), 3200);
  };

  const commitData = (updater) => {
    setData((prev) => {
      setHistory((h) => [...h.slice(-20), prev]);
      return typeof updater === "function" ? updater(prev) : updater;
    });
  };

  const undo = () => {
    if (!history.length) return notify(t.undo);
    const last = history[history.length - 1];
    setHistory((h) => h.slice(0, -1));
    setData(last);
    notify(t.undo);
  };

  const activeBuilding = buildings.find((b) => b.id === selectedBuildingId);
  const floors = selectedBuildingId ? (data[selectedBuildingId] || []) : [];
  const floor = floors.find((f) => f.id === floorId) || floors[0];

  const allDesks = useMemo(() =>
    Object.entries(data).flatMap(([bId, fs]) =>
      fs.flatMap((f) => f.desks.map((d) => ({ ...d, building: bId, floorId: f.id, floorName: f.name })))
    ), [data]);

  const matches = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();
    return allDesks.filter((d) =>
      [d.name, d.building, d.floorName, d.person?.name, d.person?.email, d.person?.dept, d.person?.phone, ...(d.amenities || [])]
        .filter(Boolean).join(" ").toLowerCase().includes(q)
    );
  }, [allDesks, query]);

  const stats = useMemo(() => {
    const total = allDesks.length;
    const available = allDesks.filter((d) => (d.status || (d.person?.name ? "assigned" : "available")) === "available").length;
    const assigned = allDesks.filter((d) => (d.status || (d.person?.name ? "assigned" : "available")) === "assigned").length;
    const flex = allDesks.filter((d) => d.status === "flex").length;
    const occupied = assigned + flex;
    const rate = total ? Math.round((occupied / total) * 100) : 0;
    return { total, available, assigned, flex, occupied, rate };
  }, [allDesks]);

  const activeDesk = useMemo(() => {
    if (!floor || selectedDeskIds.length !== 1) return null;
    return floor.desks.find((d) => d.id === selectedDeskIds[0]) || null;
  }, [floor, selectedDeskIds]);

  const openBuilding = (id, targetFloorId = null, targetDeskId = null) => {
    setActiveTab("map");
    setSelectedBuildingId(id);
    const bFloors = data[id] || [];
    setFloorId(targetFloorId || bFloors[0]?.id || null);
    setQuery("");
    setFloorZoom(1);
    setFloorPan({ x: 0, y: 0 });
    setSelectedDeskIds(targetDeskId ? [targetDeskId] : []);
  };

  const saveBuilding = (form) => {
    const cleanId = form.id.trim().toUpperCase();
    if (!cleanId) return notify(t.buildingCode);
    if (editingBuilding) {
      setBuildings((bs) => bs.map((b) => (b.id === editingBuilding.id ? { ...b, ...form, id: editingBuilding.id } : b)));
      notify(`${t.save}: ${editingBuilding.id}`);
    } else {
      if (buildings.some((b) => b.id === cleanId)) return notify("ID exists");
      setBuildings((bs) => [...bs, { ...form, id: cleanId }]);
      notify(`${t.addBuilding}: ${cleanId}`);
    }
    setShowBuildingModal(false);
    setEditingBuilding(null);
  };

  const deleteBuilding = (id) => {
    setBuildings((bs) => bs.filter((b) => b.id !== id));
    commitData((d) => {
      const copy = { ...d };
      delete copy[id];
      return copy;
    });
    if (selectedBuildingId === id) setSelectedBuildingId(null);
    setShowBuildingModal(false);
    notify(`${t.delete}: ${id}`);
  };

  const handleCreateFloor = (e) => {
    e?.preventDefault();
    if (!newFloorName.trim() || !selectedBuildingId) return;
    const next = { id: uid(), name: newFloorName.trim(), desks: [] };
    commitData((d) => ({ ...d, [selectedBuildingId]: [...(d[selectedBuildingId] || []), next] }));
    setFloorId(next.id);
    setNewFloorName("");
    setShowFloorModal(false);
    notify(`${t.addFloor}: ${next.name}`);
  };

  const deleteFloor = (id) => {
    commitData((d) => ({ ...d, [selectedBuildingId]: (d[selectedBuildingId] || []).filter((f) => f.id !== id) }));
    if (floor?.id === id) setFloorId(null);
    notify(t.delete);
  };

  const addDesk = () => {
    if (!floor) return;
    const idx = floor.desks.length + 1;
    const desk = {
      id: uid(),
      name: `${selectedBuildingId}-${String(idx).padStart(2, "0")}`,
      x: 8 + ((idx - 1) % 4) * 20,
      y: 12 + Math.floor((idx - 1) / 4) * 18,
      w: 16,
      h: 12,
      rotation: 0,
      status: "available",
      amenities: ["standing", "docking"],
      person: null
    };
    commitData((d) => ({
      ...d,
      [selectedBuildingId]: d[selectedBuildingId].map((f) =>
        f.id === floor.id ? { ...f, desks: [...f.desks, desk] } : f
      )
    }));
    setSelectedDeskIds([desk.id]);
    notify(t.addDesk);
  };

  const updateDesk = (deskId, patch) => {
    setData((d) => ({
      ...d,
      [selectedBuildingId]: d[selectedBuildingId].map((f) =>
        f.id === floor.id
          ? { ...f, desks: f.desks.map((x) => (x.id === deskId ? { ...x, ...patch } : x)) }
          : f
      )
    }));
  };

  const deleteSelectedDesks = (idsToRemove = selectedDeskIds) => {
    if (!floor || !idsToRemove.length) return;
    commitData((d) => ({
      ...d,
      [selectedBuildingId]: d[selectedBuildingId].map((f) =>
        f.id === floor.id ? { ...f, desks: f.desks.filter((x) => !idsToRemove.includes(x.id)) } : f
      )
    }));
    setSelectedDeskIds([]);
    notify(`${t.delete} (${idsToRemove.length})`);
  };

  const duplicateDesks = () => {
    if (!floor || !selectedDeskIds.length) return notify(t.selectDeskHint);
    const copies = floor.desks
      .filter((d) => selectedDeskIds.includes(d.id))
      .map((d) => ({
        ...d,
        id: uid(),
        name: `${d.name}-2`,
        x: Math.min(100 - (d.w || 16), (d.x || 0) + 4),
        y: Math.min(100 - (d.h || 12), (d.y || 0) + 4),
        amenities: [...(d.amenities || [])],
        person: d.person ? { ...d.person } : null
      }));
    commitData((d) => ({
      ...d,
      [selectedBuildingId]: d[selectedBuildingId].map((f) =>
        f.id === floor.id ? { ...f, desks: [...f.desks, ...copies] } : f
      )
    }));
    setSelectedDeskIds(copies.map((d) => d.id));
    notify(`${t.duplicate} (${copies.length})`);
  };

  const alignDesks = (mode) => {
    if (!floor || selectedDeskIds.length < 2) return notify("2+");
    const chosen = floor.desks.filter((d) => selectedDeskIds.includes(d.id));
    const left = Math.min(...chosen.map((d) => d.x || 0));
    const right = Math.max(...chosen.map((d) => (d.x || 0) + (d.w || 16)));
    const top = Math.min(...chosen.map((d) => d.y || 0));
    const bottom = Math.max(...chosen.map((d) => (d.y || 0) + (d.h || 12)));
    const cx = (left + right) / 2;
    const cy = (top + bottom) / 2;

    commitData((d) => ({
      ...d,
      [selectedBuildingId]: d[selectedBuildingId].map((f) =>
        f.id === floor.id
          ? {
              ...f,
              desks: f.desks.map((desk) =>
                !selectedDeskIds.includes(desk.id)
                  ? desk
                  : {
                      ...desk,
                      x: mode === "left" ? left : mode === "hcenter" ? cx - (desk.w || 16) / 2 : mode === "right" ? right - (desk.w || 16) : desk.x,
                      y: mode === "top" ? top : mode === "vcenter" ? cy - (desk.h || 12) / 2 : mode === "bottom" ? bottom - (desk.h || 12) : desk.y
                    }
              )
            }
          : f
      )
    }));
    notify(t.save);
  };

  const copyLoopLink = () => {
    const url = window.location.href;
    navigator.clipboard?.writeText(url);
    notify(t.copied);
  };

  const copyLoopMarkdownTable = () => {
    const header = "| Building | Floor | Desk | Status | Person | Department | Amenities |\n|---|---|---|---|---|---|---|";
    const rows = allDesks.map((d) => {
      const st = d.status || (d.person?.name ? "assigned" : "available");
      const am = (d.amenities || []).map((k) => t.amenityList[k] || k).join(", ");
      return `| ${d.building} | ${d.floorName} | **${d.name}** | ${t[st] || st} | ${d.person?.name || "-"} | ${d.person?.dept || "-"} | ${am || "-"} |`;
    });
    navigator.clipboard?.writeText([header, ...rows].join("\n"));
    notify(t.copied);
  };

  const exportJSON = () => {
    const blob = new Blob([JSON.stringify({ buildings, data }, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `ziegler-space-os-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    notify(t.exportJson);
  };

  const exportCSV = () => {
    const lines = ["Building,Floor,Desk,Status,Person,Email,Phone,Department,Amenities"];
    allDesks.forEach((d) => {
      const st = d.status || (d.person?.name ? "assigned" : "available");
      const am = (d.amenities || []).join("|");
      const row = [
        d.building, d.floorName, d.name, st,
        d.person?.name || "", d.person?.email || "", d.person?.phone || "", d.person?.dept || "", am
      ].map((v) => `"${String(v).replace(/"/g, '""')}"`).join(",");
      lines.push(row);
    });
    const blob = new Blob(["\uFEFF" + lines.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `ziegler-desks-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    notify(t.exportCsv);
  };

  const importJSON = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(ev.target.result);
        if (parsed.buildings) setBuildings(parsed.buildings);
        if (parsed.data) commitData(parsed.data);
        notify(t.save);
      } catch {
        notify("JSON Error");
      }
    };
    reader.readAsText(file);
  };

  return (
    <div ref={containerRef} className="min-h-screen bg-[#f3f6fa] text-slate-900 pb-20 lg:pb-0">
      {/* Desktop Left Sidebar */}
      {!isCompact && (
        <aside className={`fixed inset-y-0 left-0 z-30 flex flex-col bg-[#071b33] text-white shadow-xl transition-all duration-300 ${sidebarOpen ? "w-64" : "w-20"}`}>
          <div className="flex h-16 items-center gap-3 border-b border-white/10 px-4">
            <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-red-500 to-red-700 shadow">
              <Building2 size={20} />
            </div>
            {sidebarOpen && (
              <div className="overflow-hidden">
                <div className="truncate font-bold text-sm">{t.appName}</div>
                <div className="truncate text-[10px] tracking-wider text-slate-400">{t.appSub}</div>
              </div>
            )}
            <button onClick={() => setSidebarOpen((v) => !v)} className="ml-auto rounded-lg p-1.5 text-slate-300 hover:bg-white/10">
              {sidebarOpen ? <PanelLeftClose size={17} /> : <PanelLeftOpen size={17} />}
            </button>
          </div>

          <nav className="space-y-1 p-3">
            <button
              onClick={() => { setActiveTab("map"); setSelectedBuildingId(null); }}
              className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition ${activeTab === "map" && !selectedBuildingId ? "bg-red-600 text-white shadow" : "text-slate-300 hover:bg-white/10"}`}
            >
              {sidebarOpen && <span>{t.campusMap}</span>}
            </button>
            <button
              onClick={() => { setActiveTab("map"); if (!selectedBuildingId && buildings[0]) openBuilding(buildings[0].id); }}
              className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition ${activeTab === "map" && selectedBuildingId ? "bg-red-600 text-white shadow" : "text-slate-300 hover:bg-white/10"}`}
            >
              <Layers3 size={18} className="shrink-0" />
              {sidebarOpen && <span className="truncate">{selectedBuildingId ? `${selectedBuildingId}` : t.floorsDesks}</span>}
            </button>
            <button
              onClick={() => { setActiveTab("analytics"); setSelectedBuildingId(null); }}
              className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition ${activeTab === "analytics" ? "bg-red-600 text-white shadow" : "text-slate-300 hover:bg-white/10"}`}
            >
              <BarChart3 size={18} className="shrink-0" />
              {sidebarOpen && <span>{t.analytics}</span>}
            </button>
          </nav>

          {sidebarOpen && (
            <div className="mx-3 mt-2 space-y-2 rounded-xl border border-white/10 bg-white/5 p-3.5 text-xs text-slate-300">
              <div className="flex items-center justify-between font-semibold text-white">
                <span>{t.occupancyRate}</span>
                <span className="text-emerald-400">{stats.rate}%</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
                <div className="h-full bg-emerald-400 transition-all" style={{ width: `${stats.rate}%` }} />
              </div>
              <div className="flex justify-between pt-1"><span>{t.freeDesks}</span><b className="text-emerald-400">{stats.available}</b></div>
              <div className="flex justify-between"><span>{t.assignedDesks}</span><b className="text-blue-300">{stats.assigned}</b></div>
              <div className="flex justify-between"><span>{t.flexDesks}</span><b className="text-amber-300">{stats.flex}</b></div>
            </div>
          )}

          {sidebarOpen && (
            <div className="mx-3 mt-3 space-y-1.5">
              <button onClick={copyLoopTable} className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-purple-600/90 py-2 text-xs font-medium text-white hover:bg-purple-600">
                <Share2 size={13} /> {t.copyLoopTable}
              </button>
              <div className="grid grid-cols-2 gap-1.5">
                <button onClick={exportCSV} className="flex items-center justify-center gap-1 rounded-lg border border-white/15 bg-white/5 py-1.5 text-[11px] hover:bg-white/10">
                  <FileSpreadsheet size={13} /> CSV
                </button>
                <button onClick={exportJSON} className="flex items-center justify-center gap-1 rounded-lg border border-white/15 bg-white/5 py-1.5 text-[11px] hover:bg-white/10">
                  <Download size={13} /> JSON
                </button>
              </div>
              <label className="flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-white/15 bg-white/5 py-1.5 text-[11px] hover:bg-white/10">
                <Upload size={13} /> {t.importJson}
                <input type="file" accept=".json" onChange={importJSON} className="hidden" />
              </label>
            </div>
          )}

          <div className="mt-auto border-t border-white/10 p-3 text-xs text-slate-400">
            <span className="mr-2 inline-block h-2 w-2 rounded-full bg-emerald-400" />
            {sidebarOpen && t.autoSave}
          </div>
        </aside>
      )}

      {/* Main Workspace */}
      <main className={`min-h-screen transition-all duration-300 ${!isCompact ? (sidebarOpen ? "ml-64" : "ml-20") : ""}`}>
        {/* Top Bar */}
        <header className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-2.5 border-b bg-white/95 px-3 py-2.5 backdrop-blur md:px-6">
          <div className="flex items-center gap-2">
            {selectedBuildingId && activeTab === "map" && (
              <Button variant="ghost" size="icon" onClick={() => setSelectedBuildingId(null)} className="h-8 w-8">
                <ChevronLeft size={19} />
              </Button>
            )}
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-sm font-bold md:text-lg">
                  {activeTab === "analytics"
                    ? t.analytics
                    : selectedBuildingId
                    ? `${activeBuilding?.name || selectedBuildingId}`
                    : t.appName}
                </h1>
                {isEmbedded && (
                  <span className="rounded bg-purple-100 px-1.5 py-0.5 text-[10px] font-bold text-purple-700">
                    {t.loopMode}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Search Bar */}
          <div className="relative flex-1 max-w-sm min-w-[170px]">
            <Search className="absolute left-2.5 top-2 text-slate-400" size={15} />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="h-8 w-full rounded-xl bg-slate-100 pl-8 pr-7 text-xs border-transparent focus:bg-white focus:border-slate-300"
              placeholder={t.searchPlaceholder}
            />
            {query && (
              <button onClick={() => setQuery("")} className="absolute right-2 top-2 text-slate-400 hover:text-slate-600">
                <X size={15} />
              </button>
            )}
            {query && (
              <Card className="absolute right-0 left-0 top-10 z-50 max-h-80 overflow-y-auto rounded-xl shadow-2xl border">
                <CardContent className="p-1.5">
                  {matches.length ? (
                    matches.map((p) => {
                      const stKey = p.status || (p.person?.name ? "assigned" : "available");
                      const st = STATUS_META[stKey];
                      return (
                        <button
                          key={p.id}
                          onClick={() => openBuilding(p.building, p.floorId, p.id)}
                          className="flex w-full items-center justify-between rounded-lg p-2 text-left hover:bg-slate-50"
                        >
                          <div className="truncate pr-2">
                            <div className="truncate text-xs font-bold text-slate-800">{p.person?.name || p.name}</div>
                            <div className="truncate text-[11px] text-slate-500">{p.building} · {p.floorName} · {p.name}</div>
                          </div>
                          <span className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold ${st.badge}`}>{t[stKey]}</span>
                        </button>
                      );
                    })
                  ) : (
                    <p className="p-3 text-center text-xs text-slate-500">{t.noMatches}</p>
                  )}
                </CardContent>
              </Card>
            )}
          </div>

          {/* Right Action Cluster: Loop Share + Trilingual Switcher (DE / EN / ZH) */}
          <div className="flex items-center gap-1.5">
            <Button
              size="sm"
              variant="outline"
              onClick={copyLoopLink}
              title={t.copyLoopLink}
              className="h-8 px-2.5 text-xs border-purple-200 text-purple-700 hover:bg-purple-50"
            >
              <Link2 size={14} className="sm:mr-1" />
              <span className="hidden sm:inline">Loop</span>
            </Button>

            <div className="flex items-center rounded-xl border bg-slate-100 p-0.5 text-[11px] font-bold">
              {[
                ["de", "DE"],
                ["en", "EN"],
                ["zh", "中文"]
              ].map(([code, label]) => (
                <button
                  key={code}
                  onClick={() => setLang(code)}
                  className={`rounded-lg px-2 py-1 transition ${
                    lang === code ? "bg-[#071b33] text-white shadow-xs" : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </header>

        <div className="p-3 md:p-5">
          <AnimatePresence mode="wait">
            {/* TAB: ANALYTICS & INSIGHTS */}
            {activeTab === "analytics" && (
              <motion.div key="analytics" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-4">
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  <StatPill label={t.freeDesks} value={stats.available} color="text-emerald-600" bg="bg-emerald-50" icon={CheckCircle2} />
                  <StatPill label={t.assignedDesks} value={stats.assigned} color="text-blue-600" bg="bg-blue-50" icon={Users} />
                  <StatPill label={t.flexDesks} value={stats.flex} color="text-amber-600" bg="bg-amber-50" icon={Clock} />
                  <StatPill label={t.occupancyRate} value={`${stats.rate}%`} color="text-purple-700" bg="bg-purple-50" icon={BarChart3} />
                </div>

                <Card className="rounded-2xl border shadow-sm">
                  <CardHeader className="flex flex-row items-center justify-between p-4 border-b">
                    <CardTitle className="text-base">{t.buildings} · {t.occupancyRate}</CardTitle>
                    <Button size="sm" onClick={copyLoopTable} className="bg-purple-600 hover:bg-purple-700 text-xs">
                      <Share2 size={14} className="mr-1.5" /> {t.copyLoopTable}
                    </Button>
                  </CardHeader>
                  <CardContent className="p-4 space-y-3">
                    {buildings.map((b) => {
                      const bDesks = (data[b.id] || []).flatMap((f) => f.desks);
                      const occ = bDesks.filter((d) => (d.status || (d.person?.name ? "assigned" : "available")) !== "available" && d.status !== "maintenance").length;
                      const pct = bDesks.length ? Math.round((occ / bDesks.length) * 100) : 0;
                      return (
                        <div key={b.id} className="space-y-1">
                          <div className="flex items-center justify-between text-xs">
                            <button onClick={() => openBuilding(b.id)} className="font-bold text-slate-800 hover:text-red-600">
                              {b.id} — {b.name || ""}
                            </button>
                            <span className="text-slate-600 font-medium">{occ} / {bDesks.length} ({pct}%)</span>
                          </div>
                          <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                            <div className="h-full bg-[#071b33] transition-all" style={{ width: `${pct}%` }} />
                          </div>
                        </div>
                      );
                    })}
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {/* TAB: CAMPUS MAP */}
            {activeTab === "map" && !selectedBuildingId && (
              <motion.div key="map" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-4">
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  <StatPill label={t.freeDesks} value={stats.available} color="text-emerald-600" bg="bg-emerald-50" icon={CheckCircle2} />
                  <StatPill label={t.assignedDesks} value={stats.assigned} color="text-blue-600" bg="bg-blue-50" icon={Users} />
                  <StatPill label={t.flexDesks} value={stats.flex} color="text-amber-600" bg="bg-amber-50" icon={Clock} />
                  <StatPill label={t.buildings} value={buildings.length} color="text-slate-700" bg="bg-white" icon={Building2} />
                </div>

                <Card className="overflow-hidden rounded-2xl border shadow-sm">
                  <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-2 p-3.5 md:p-4">
                    <div>
                      <CardTitle className="text-base md:text-lg">{t.interactiveMap}</CardTitle>
                      <p className="text-xs text-slate-500">{t.mapHint}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        size="sm"
                        onClick={() => { setEditingBuilding(null); setShowBuildingModal(true); }}
                        className="h-8 bg-red-600 text-white hover:bg-red-700 text-xs"
                      >
                        <Plus size={15} className="mr-1" /> {t.addBuilding}
                      </Button>
                      <div className="hidden sm:flex items-center gap-1">
                        <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => setMapZoom((z) => Math.max(0.4, +(z - 0.15).toFixed(2)))}><ZoomOut size={15} /></Button>
                        <Button variant="outline" size="sm" className="h-8 px-2 text-xs" onClick={() => { setMapZoom(1); setMapPan({ x: 0, y: 0 }); }}>{Math.round(mapZoom * 100)}%</Button>
                        <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => setMapZoom((z) => Math.min(3.5, +(z + 0.15).toFixed(2)))}><ZoomIn size={15} /></Button>
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent className="p-3 pt-0 md:p-4 md:pt-0">
                    <CameraViewport
                      zoom={mapZoom}
                      setZoom={setMapZoom}
                      pan={mapPan}
                      setPan={setMapPan}
                      touchHint={t.touchHint}
                      className="h-[54vh] min-h-[360px] md:h-[62vh]"
                      contentWidth={1100}
                      contentHeight={742}
                    >
                      <div
                        className="relative overflow-hidden rounded-xl border bg-slate-100"
                        style={{
                          width: "1100px",
                          height: "742px",
                          backgroundImage: "linear-gradient(#dbe3eb 1px, transparent 1px), linear-gradient(90deg, #dbe3eb 1px, transparent 1px)",
                          backgroundSize: "24px 24px"
                        }}
                      >
                        <div className="absolute left-4 top-4 rounded-lg bg-white/90 px-3 py-1.5 text-xs font-bold text-slate-600 shadow-sm">
                          WERK GIENGEN · {t.campusMap.toUpperCase()}
                        </div>
                        {buildings.map((b) => {
                          const bFloors = data[b.id] || [];
                          const bDesks = bFloors.reduce((acc, f) => acc + f.desks.length, 0);
                          return (
                            <div
                              key={b.id}
                              style={{ left: `${b.x}%`, top: `${b.y}%`, width: `${b.w}%`, height: `${b.h}%` }}
                              className="group absolute"
                            >
                              <button
                                onClick={() => openBuilding(b.id)}
                                title={b.name || b.id}
                                className={`grid h-full w-full place-items-center rounded-md border-2 shadow-sm transition hover:z-10 hover:scale-[1.03] hover:border-red-600 ${
                                  bFloors.length ? "border-emerald-700 bg-emerald-100/90" : "border-slate-500 bg-white/95"
                                }`}
                              >
                                <div className="flex flex-col items-center">
                                  <span className="rounded bg-[#071b33] px-1.5 py-0.5 text-[11px] font-bold text-white shadow">
                                    {b.id}
                                  </span>
                                  {bDesks > 0 && (
                                    <span className="mt-0.5 rounded bg-emerald-700 px-1 text-[9px] font-bold text-white">
                                      {bDesks}
                                    </span>
                                  )}
                                </div>
                              </button>
                              <button
                                onClick={(e) => { e.stopPropagation(); setEditingBuilding(b); setShowBuildingModal(true); }}
                                title={t.editBuilding}
                                className="absolute -right-2 -top-2 hidden h-5 w-5 items-center justify-center rounded-full bg-slate-800 text-white shadow group-hover:flex"
                              >
                                <Edit3 size={10} />
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    </CameraViewport>
                  </CardContent>
                </Card>

                {/* Quick Building Grid */}
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                  {buildings.map((b) => {
                    const count = (data[b.id] || []).reduce((s, f) => s + f.desks.length, 0);
                    return (
                      <button
                        key={b.id}
                        onClick={() => openBuilding(b.id)}
                        className="flex items-center justify-between rounded-xl border bg-white p-3 text-left shadow-xs transition hover:border-red-500"
                      >
                        <div className="truncate pr-2">
                          <div className="font-bold text-sm text-slate-900">{b.id}</div>
                          <div className="truncate text-[11px] text-slate-500">{b.name || t.buildings}</div>
                        </div>
                        <span className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold ${count ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-500"}`}>
                          {count}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {/* TAB: BUILDING FLOORS & DESK PLANNER */}
            {activeTab === "map" && selectedBuildingId && (
              <motion.div key={selectedBuildingId} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-3">
                {/* Floor Tabs */}
                <div className="flex items-center gap-2 overflow-x-auto pb-1">
                  {floors.map((f) => (
                    <div
                      key={f.id}
                      className={`flex shrink-0 items-center rounded-xl border transition ${
                        floor?.id === f.id
                          ? "border-red-600 bg-red-600 text-white shadow-sm"
                          : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      <button
                        onClick={() => { setFloorId(f.id); setSelectedDeskIds([]); }}
                        className="px-3.5 py-2 text-xs font-bold md:text-sm"
                      >
                        {f.name} <span className="ml-1 opacity-75">({f.desks.length})</span>
                      </button>
                      {floor?.id === f.id && (
                        <button
                          onClick={() => deleteFloor(f.id)}
                          title={t.delete}
                          className="mr-1.5 rounded-lg p-1 hover:bg-red-700"
                        >
                          <Trash2 size={13} />
                        </button>
                      )}
                    </div>
                  ))}
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setShowFloorModal(true)}
                    className="shrink-0 rounded-xl border-dashed border-slate-400 bg-white text-xs font-bold"
                  >
                    <Plus size={15} className="mr-1" /> {t.addFloor}
                  </Button>
                </div>

                {floor ? (
                  <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_330px]">
                    <Card className="overflow-hidden rounded-2xl border shadow-sm">
                      {/* Toolbar */}
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b bg-slate-50/90 p-2.5">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <Button size="sm" onClick={addDesk} className="h-8 bg-red-600 text-xs hover:bg-red-700">
                            <Plus size={15} className="mr-1" /> {t.addDesk}
                          </Button>
                          <Button
                            size="sm"
                            variant={snapToGrid ? "secondary" : "outline"}
                            onClick={() => setSnapToGrid((v) => !v)}
                            className="h-8 text-xs"
                          >
                            <Grid3X3 size={14} className="mr-1" /> {t.snapGrid}
                          </Button>
                          <Button size="icon" variant="outline" onClick={undo} className="h-8 w-8" title={t.undo}>
                            <Undo2 size={14} />
                          </Button>
                        </div>

                        {/* Status Filter */}
                        <div className="flex items-center gap-1 overflow-x-auto">
                          {[
                            ["all", t.all],
                            ["available", t.free],
                            ["assigned", t.assigned],
                            ["flex", t.flex]
                          ].map(([key, label]) => (
                            <button
                              key={key}
                              onClick={() => setStatusFilter(key)}
                              className={`rounded-lg px-2.5 py-1 text-xs font-medium transition ${
                                statusFilter === key ? "bg-slate-900 text-white" : "bg-white text-slate-600 border hover:bg-slate-100"
                              }`}
                            >
                              {label}
                            </button>
                          ))}
                        </div>

                        {/* Amenity Filter + Multi-select + Zoom */}
                        <div className="flex flex-wrap items-center gap-1">
                          <select
                            value={amenityFilter}
                            onChange={(e) => setAmenityFilter(e.target.value)}
                            className="h-8 rounded-lg border bg-white px-2 text-xs text-slate-700"
                          >
                            <option value="all">{t.amenities}: {t.all}</option>
                            {Object.entries(t.amenityList).map(([k, lbl]) => (
                              <option key={k} value={k}>{lbl}</option>
                            ))}
                          </select>

                          {selectedDeskIds.length > 0 && (
                            <>
                              <Button size="icon" variant="outline" onClick={duplicateDesks} className="h-8 w-8" title={t.duplicate}><Copy size={14} /></Button>
                              <Button size="icon" variant="outline" onClick={() => deleteSelectedDesks()} className="h-8 w-8 text-red-600" title={t.delete}><Trash2 size={14} /></Button>
                            </>
                          )}
                          {selectedDeskIds.length >= 2 && (
                            <div className="hidden sm:flex items-center gap-0.5 border-l pl-1">
                              {[
                                ["left", AlignLeft], ["hcenter", AlignCenterHorizontal], ["right", AlignRight],
                                ["top", AlignStartVertical], ["vcenter", AlignCenterVertical], ["bottom", AlignEndVertical]
                              ].map(([m, Icon]) => (
                                <Button key={m} size="icon" variant="ghost" onClick={() => alignDesks(m)} className="h-7 w-7"><Icon size={13} /></Button>
                              ))}
                            </div>
                          )}
                          <div className="flex items-center gap-1 border-l pl-1">
                            <Button size="icon" variant="outline" className="h-8 w-8" onClick={() => setFloorZoom((z) => Math.max(0.4, +(z - 0.15).toFixed(2)))}><ZoomOut size={14} /></Button>
                            <Button size="sm" variant="outline" className="h-8 px-2 text-xs" onClick={() => { setFloorZoom(1); setFloorPan({ x: 0, y: 0 }); }}>{Math.round(floorZoom * 100)}%</Button>
                            <Button size="icon" variant="outline" className="h-8 w-8" onClick={() => setFloorZoom((z) => Math.min(3.5, +(z + 0.15).toFixed(2)))}><ZoomIn size={14} /></Button>
                          </div>
                        </div>
                      </div>

                      <FloorPlan
                        building={activeBuilding}
                        desks={floor.desks}
                        statusFilter={statusFilter}
                        amenityFilter={amenityFilter}
                        snapToGrid={snapToGrid}
                        zoom={floorZoom}
                        setZoom={setFloorZoom}
                        pan={floorPan}
                        setPan={setFloorPan}
                        selectedIds={selectedDeskIds}
                        setSelectedIds={setSelectedDeskIds}
                        onMove={(id, x, y) => updateDesk(id, { x, y })}
                        onChange={updateDesk}
                        t={t}
                        touchHint={t.touchHint}
                      />
                    </Card>

                    {/* Right / Bottom Inspector Panel */}
                    <Card className="h-fit rounded-2xl border shadow-sm">
                      <CardHeader className="border-b p-4">
                        <CardTitle className="flex items-center justify-between text-base">
                          <span>{activeDesk ? `${activeDesk.name}` : t.deskDetails}</span>
                          {activeDesk && (
                            <Button size="icon" variant="ghost" className="h-7 w-7" onClick={() => setSelectedDeskIds([])}>
                              <X size={16} />
                            </Button>
                          )}
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="p-4">
                        {activeDesk ? (
                          <DeskInspector
                            desk={activeDesk}
                            t={t}
                            onChange={(patch) => updateDesk(activeDesk.id, patch)}
                            onDelete={() => deleteSelectedDesks([activeDesk.id])}
                            onNotify={notify}
                          />
                        ) : selectedDeskIds.length > 1 ? (
                          <div className="space-y-3 text-center py-6">
                            <div className="font-bold text-slate-800">{selectedDeskIds.length} {t.selectedCount}</div>
                            <p className="text-xs text-slate-500">{t.multiSelectHint}</p>
                            <div className="flex justify-center gap-2">
                              <Button size="sm" variant="outline" onClick={duplicateDesks}><Copy size={14} className="mr-1" /> {t.duplicate}</Button>
                              <Button size="sm" variant="destructive" onClick={() => deleteSelectedDesks()}><Trash2 size={14} className="mr-1" /> {t.delete}</Button>
                            </div>
                          </div>
                        ) : (
                          <div className="space-y-4">
                            <p className="text-xs text-slate-500">{t.selectDeskHint}</p>
                            <div className="space-y-2">
                              <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                                {t.floorOverview} ({floor.desks.length})
                              </div>
                              <div className="max-h-72 space-y-1.5 overflow-y-auto pr-1">
                                {floor.desks.map((d) => {
                                  const stKey = d.status || (d.person?.name ? "assigned" : "available");
                                  const st = STATUS_META[stKey];
                                  return (
                                    <button
                                      key={d.id}
                                      onClick={() => setSelectedDeskIds([d.id])}
                                      className="flex w-full items-center justify-between rounded-xl border p-2.5 text-left text-xs hover:bg-slate-50"
                                    >
                                      <div>
                                        <div className="font-bold text-slate-800">{d.name}</div>
                                        <div className="text-slate-500">{d.person?.name || t.unassigned}</div>
                                      </div>
                                      <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${st.badge}`}>{t[stKey]}</span>
                                    </button>
                                  );
                                })}
                              </div>
                            </div>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  </div>
                ) : (
                  <Card className="rounded-2xl border-dashed p-10 text-center">
                    <Layers3 size={40} className="mx-auto text-slate-300" />
                    <h3 className="mt-3 font-bold text-slate-800">{t.noFloorsInBuilding} ({selectedBuildingId})</h3>
                    <p className="mt-1 text-xs text-slate-500">{t.noFloorsDesc}</p>
                    <Button onClick={() => setShowFloorModal(true)} className="mt-4 bg-red-600 hover:bg-red-700">
                      <Plus size={16} className="mr-1" /> {t.createFirstFloor}
                    </Button>
                  </Card>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      {/* Mobile / Loop Bottom Navigation */}
      {isCompact && (
        <nav className="fixed inset-x-0 bottom-0 z-30 flex h-16 items-center justify-around border-t bg-white/95 px-2 backdrop-blur shadow-lg">
          <button
            onClick={() => { setActiveTab("map"); setSelectedBuildingId(null); }}
            className={`flex flex-col items-center gap-1 px-2 py-1 text-[11px] font-medium ${activeTab === "map" && !selectedBuildingId ? "text-red-600" : "text-slate-500"}`}
          >
            <span>{t.campusMap}</span>
          </button>
          <button
            onClick={() => { setActiveTab("map"); if (!selectedBuildingId && buildings[0]) openBuilding(buildings[0].id); }}
            className={`flex flex-col items-center gap-1 px-2 py-1 text-[11px] font-medium ${activeTab === "map" && selectedBuildingId ? "text-red-600" : "text-slate-500"}`}
          >
            <Layers3 size={19} />
            <span>{t.floorsDesks}</span>
          </button>
          <button
            onClick={() => setActiveTab("analytics")}
            className={`flex flex-col items-center gap-1 px-2 py-1 text-[11px] font-medium ${activeTab === "analytics" ? "text-red-600" : "text-slate-500"}`}
          >
            <BarChart3 size={19} />
            <span>{t.analytics}</span>
          </button>
          <button
            onClick={copyLoopTable}
            className="flex flex-col items-center gap-1 px-2 py-1 text-[11px] font-medium text-purple-700"
          >
            <Share2 size={19} />
            <span>Loop</span>
          </button>
        </nav>
      )}

      {/* Modal: Create/Edit Building */}
      <AnimatePresence>
        {showBuildingModal && (
          <BuildingEditorModal
            building={editingBuilding}
            t={t}
            onClose={() => { setShowBuildingModal(false); setEditingBuilding(null); }}
            onSave={saveBuilding}
            onDelete={editingBuilding ? () => deleteBuilding(editingBuilding.id) : null}
          />
        )}
      </AnimatePresence>

      {/* Modal: Create Floor */}
      <AnimatePresence>
        {showFloorModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs">
            <motion.form
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onSubmit={handleCreateFloor}
              className="w-full max-w-sm rounded-2xl bg-white p-5 shadow-2xl space-y-4"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-lg">{t.newFloorTitle} ({selectedBuildingId})</h3>
                <button type="button" onClick={() => setShowFloorModal(false)}><X size={18} /></button>
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-600">{t.floorLabel}</label>
                <Input
                  autoFocus
                  value={newFloorName}
                  onChange={(e) => setNewFloorName(e.target.value)}
                  placeholder="EG / 1. OG / 2. OG"
                  className="mt-1"
                />
              </div>
              <div className="flex flex-wrap gap-1.5">
                {["EG / Erdgeschoss", "1. OG / 1st Floor", "2. OG / 2nd Floor", "3. OG / 3rd Floor"].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setNewFloorName(preset)}
                    className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs hover:bg-slate-200"
                  >
                    {preset}
                  </button>
                ))}
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <Button type="button" variant="ghost" onClick={() => setShowFloorModal(false)}>{t.cancel}</Button>
                <Button type="submit" className="bg-red-600 hover:bg-red-700">{t.save}</Button>
              </div>
            </motion.form>
          </div>
        )}
      </AnimatePresence>

      {/* Toast Notification */}
      <AnimatePresence>
        {message && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="fixed bottom-20 right-4 z-50 flex items-center gap-2 rounded-xl bg-[#071b33] px-4 py-2.5 text-xs font-medium text-white shadow-2xl lg:bottom-6"
          >
            <Save size={15} className="text-emerald-400" />
            <span>{message}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function StatPill({ label, value, color, bg, icon: Icon }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border bg-white p-3 shadow-xs">
      <div className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl ${bg} ${color}`}>
        <Icon size={18} />
      </div>
      <div>
        <div className="text-lg font-black leading-none text-slate-900">{value}</div>
        <div className="mt-1 text-[11px] text-slate-500">{label}</div>
      </div>
    </div>
  );
}

function DeskInspector({ desk, t, onChange, onDelete, onNotify }) {
  const currentStatus = desk.status || (desk.person?.name ? "assigned" : "available");
  const person = desk.person || { name: "", email: "", phone: "", dept: "" };
  const amenities = desk.amenities || [];

  const rotate = (dir) => {
    const w = desk.w || 16, h = desk.h || 12;
    onChange({ w: h, h: w, rotation: ((desk.rotation || 0) + dir * 90 + 360) % 360 });
  };

  const toggleAmenity = (key) => {
    const next = amenities.includes(key) ? amenities.filter((x) => x !== key) : [...amenities, key];
    onChange({ amenities: next });
  };

  const quickBookToday = () => {
    onChange({
      status: "flex",
      person: {
        name: person.name || "Booked Today (Loop)",
        email: person.email || "",
        phone: person.phone || "",
        dept: person.dept || "Hot-Desk"
      }
    });
    onNotify(t.bookedByMe);
  };

  return (
    <div className="space-y-4 text-xs">
      <Button
        onClick={quickBookToday}
        className="w-full h-9 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-xs"
      >
        <CalendarCheck size={15} className="mr-1.5" /> {t.bookForToday}
      </Button>

      <div className="rounded-xl bg-slate-50 p-3 border">
        <div className="mb-2 font-bold text-slate-700">{t.statusAvail}</div>
        <div className="grid grid-cols-2 gap-1.5">
          {Object.entries(STATUS_META).map(([key, meta]) => {
            const Icon = meta.icon;
            return (
              <button
                key={key}
                onClick={() => onChange({ status: key })}
                className={`flex items-center gap-1.5 rounded-lg border p-2 text-left font-medium transition ${
                  currentStatus === key ? "border-slate-900 bg-slate-900 text-white" : "bg-white text-slate-700 hover:bg-slate-100"
                }`}
              >
                <Icon size={13} />
                <span className="truncate">{t[key]}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-1.5">
        <label className="font-bold text-slate-700">{t.deskName}</label>
        <Input value={desk.name} onChange={(e) => onChange({ name: e.target.value })} className="h-8 text-xs" />
      </div>

      <div className="space-y-1.5 border-t pt-3">
        <label className="font-bold text-slate-700">{t.amenities}</label>
        <div className="flex flex-wrap gap-1.5">
          {Object.entries(t.amenityList).map(([key, label]) => {
            const active = amenities.includes(key);
            return (
              <button
                key={key}
                type="button"
                onClick={() => toggleAmenity(key)}
                className={`rounded-lg border px-2.5 py-1 text-[11px] font-medium transition ${
                  active ? "border-blue-700 bg-blue-50 text-blue-800 font-bold" : "bg-white text-slate-600 hover:bg-slate-50"
                }`}
              >
                {active ? "✓ " : "+ "}{label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-2 border-t pt-3">
        <div className="flex items-center justify-between">
          <span className="font-bold text-slate-700">{t.assignedPerson}</span>
          {person.name && (
            <button
              onClick={() => { onChange({ person: null, status: "available" }); onNotify(t.releaseDesk); }}
              className="text-[11px] text-red-600 hover:underline"
            >
              {t.releaseDesk}
            </button>
          )}
        </div>
        <Input
          placeholder={t.fullName}
          value={person.name}
          onChange={(e) => onChange({
            person: { ...person, name: e.target.value },
            status: e.target.value ? (currentStatus === "available" ? "assigned" : currentStatus) : "available"
          })}
          className="h-8 text-xs"
        />
        <Input
          placeholder={t.email}
          value={person.email}
          onChange={(e) => onChange({ person: { ...person, email: e.target.value } })}
          className="h-8 text-xs"
        />
        <div className="grid grid-cols-2 gap-2">
          <Input
            placeholder={t.phone}
            value={person.phone}
            onChange={(e) => onChange({ person: { ...person, phone: e.target.value } })}
            className="h-8 text-xs"
          />
          <Input
            placeholder={t.dept}
            value={person.dept || ""}
            onChange={(e) => onChange({ person: { ...person, dept: e.target.value } })}
            className="h-8 text-xs"
          />
        </div>
      </div>

      <div className="space-y-2 border-t pt-3">
        <span className="font-bold text-slate-700">{t.orientationSize}</span>
        <div className="flex items-center gap-2">
          <Button size="sm" variant="outline" className="flex-1 h-8 text-xs" onClick={() => rotate(-1)}>
            <RotateCcw size={13} className="mr-1" /> -90°
          </Button>
          <Button size="sm" variant="outline" className="flex-1 h-8 text-xs" onClick={() => rotate(1)}>
            <RotateCw size={13} className="mr-1" /> +90°
          </Button>
        </div>
      </div>

      <div className="border-t pt-3">
        <Button size="sm" variant="destructive" className="w-full h-8 text-xs" onClick={onDelete}>
          <Trash2 size={13} className="mr-1.5" /> {t.deleteDesk}
        </Button>
      </div>
    </div>
  );
}

function BuildingEditorModal({ building, t, onClose, onSave, onDelete }) {
  const [form, setForm] = useState(
    building || { id: "", name: "", x: 45, y: 45, w: 8, h: 6 }
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs">
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        className="w-full max-w-md rounded-2xl bg-white p-5 shadow-2xl space-y-4"
      >
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-lg">{building ? `${t.editBuilding} (${building.id})` : t.newBuilding}</h3>
          <button onClick={onClose}><X size={18} /></button>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div>
            <label className="text-xs font-semibold text-slate-600">{t.buildingCode}</label>
            <Input
              disabled={!!building}
              value={form.id}
              onChange={(e) => setForm({ ...form, id: e.target.value })}
              placeholder="M1"
              className="mt-1"
            />
          </div>
          <div className="col-span-2">
            <label className="text-xs font-semibold text-slate-600">{t.buildingName}</label>
            <Input
              value={form.name || ""}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="M1 Hub"
              className="mt-1"
            />
          </div>
        </div>

        <div className="rounded-xl bg-slate-50 p-3 border space-y-2">
          <div className="text-xs font-bold text-slate-700">{t.posAndSize}</div>
          <div className="grid grid-cols-4 gap-2 text-xs">
            {[
              ["X (%)", "x"],
              ["Y (%)", "y"],
              ["W (%)", "w"],
              ["H (%)", "h"]
            ].map(([label, key]) => (
              <div key={key}>
                <label className="text-slate-500">{label}</label>
                <Input
                  type="number"
                  step="0.5"
                  min="1"
                  max="95"
                  value={form[key]}
                  onChange={(e) => setForm({ ...form, [key]: parseFloat(e.target.value) || 0 })}
                  className="mt-0.5 h-8 text-xs"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between pt-2">
          {onDelete ? (
            <Button type="button" variant="destructive" size="sm" onClick={onDelete}>
              <Trash2 size={14} className="mr-1" /> {t.delete}
            </Button>
          ) : <div />}
          <div className="flex gap-2">
            <Button type="button" variant="ghost" onClick={onClose}>{t.cancel}</Button>
            <Button type="button" onClick={() => onSave(form)} className="bg-red-600 hover:bg-red-700">{t.save}</Button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function CameraViewport({ zoom, setZoom, pan, setPan, contentWidth, contentHeight, touchHint, className = "", children }) {
  const pinchRef = useRef(null);

  const startPan = (e) => {
    const interactive = e.target.closest("button,input,select,[data-desk-card]");
    if (interactive && e.button === 0) return;
    if (e.button !== 0 && e.button !== 1) return;
    e.preventDefault();
    const sx = e.clientX, sy = e.clientY, origin = { ...pan };
    const move = (ev) => setPan({ x: origin.x + ev.clientX - sx, y: origin.y + ev.clientY - sy });
    const stop = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", stop);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", stop);
  };

  const handleTouchStart = (e) => {
    if (e.touches.length === 2) {
      const dist = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY
      );
      pinchRef.current = { dist, zoom };
    }
  };

  const handleTouchMove = (e) => {
    if (e.touches.length === 2 && pinchRef.current) {
      const dist = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY
      );
      const scale = dist / pinchRef.current.dist;
      setZoom(Math.max(0.35, Math.min(3.5, +(pinchRef.current.zoom * scale).toFixed(2))));
    }
  };

  const wheel = (e) => {
    e.preventDefault();
    const rect = e.currentTarget.getBoundingClientRect();
    if (e.ctrlKey || e.metaKey) {
      const next = Math.max(0.35, Math.min(3.5, +(zoom + (e.deltaY < 0 ? 0.12 : -0.12)).toFixed(2)));
      const px = e.clientX - rect.left, py = e.clientY - rect.top;
      const worldX = (px - pan.x) / zoom, worldY = (py - pan.y) / zoom;
      setPan({ x: px - worldX * next, y: py - worldY * next });
      setZoom(next);
    } else {
      setPan((v) => ({ x: v.x - e.deltaX, y: v.y - e.deltaY }));
    }
  };

  return (
    <div
      onPointerDown={startPan}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onWheel={wheel}
      className={`relative overflow-hidden rounded-xl bg-slate-200/80 cursor-grab active:cursor-grabbing select-none ${className}`}
      style={{ touchAction: "none" }}
    >
      <div className="pointer-events-none absolute left-2.5 bottom-2.5 z-30 rounded-lg bg-slate-900/75 px-2.5 py-1 text-[10px] text-white backdrop-blur-xs">
        {touchHint}
      </div>
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: contentWidth,
          height: contentHeight,
          transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
          transformOrigin: "0 0"
        }}
      >
        {children}
      </div>
    </div>
  );
}

function FloorPlan({ building, desks, statusFilter, amenityFilter, snapToGrid, zoom, setZoom, pan, setPan, selectedIds, setSelectedIds, onMove, onChange, t, touchHint }) {
  const ratio = Math.max(1.2, Math.min(3.2, building ? building.w / building.h : 1.7));

  const beginDrag = (event, desk) => {
    event.stopPropagation();
    event.preventDefault();
    event.currentTarget.setPointerCapture?.(event.pointerId);
    const area = event.currentTarget.closest("[data-floor-area]");
    const rect = area.getBoundingClientRect();
    const startX = event.clientX, startY = event.clientY;
    const startLeft = desk.x ?? 8, startTop = desk.y ?? 12;
    const w = desk.w || 16, h = desk.h || 12;

    const move = (e) => {
      let nx = startLeft + ((e.clientX - startX) / rect.width) * 100;
      let ny = startTop + ((e.clientY - startY) / rect.height) * 100;
      if (snapToGrid) {
        nx = Math.round(nx / 2) * 2;
        ny = Math.round(ny / 2) * 2;
      }
      onMove(desk.id, Math.max(0, Math.min(100 - w, nx)), Math.max(0, Math.min(100 - h, ny)));
    };
    const stop = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", stop);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", stop);
  };

  const beginResize = (event, d) => {
    event.preventDefault();
    event.stopPropagation();
    const area = event.currentTarget.closest("[data-floor-area]");
    const rect = area.getBoundingClientRect();
    const startX = event.clientX, startY = event.clientY;
    const startW = d.w || 16, startH = d.h || 12;

    const move = (e) => {
      let nw = Math.max(6, Math.min(50, startW + ((e.clientX - startX) / rect.width) * 100));
      let nh = Math.max(6, Math.min(50, startH + ((e.clientY - startY) / rect.height) * 100));
      if (snapToGrid) {
        nw = Math.round(nw / 2) * 2;
        nh = Math.round(nh / 2) * 2;
      }
      onChange(d.id, { w: Math.min(nw, 100 - (d.x || 0)), h: Math.min(nh, 100 - (d.y || 0)) });
    };
    const stop = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", stop);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", stop);
  };

  return (
    <CameraViewport
      zoom={zoom}
      setZoom={setZoom}
      pan={pan}
      setPan={setPan}
      touchHint={touchHint}
      className="h-[55vh] min-h-[420px] md:h-[62vh]"
      contentWidth={1400}
      contentHeight={1400 / ratio}
    >
      <div
        data-floor-area
        onClick={() => setSelectedIds([])}
        className="relative overflow-hidden border-2 border-slate-400 bg-white shadow-inner"
        style={{
          width: "1400px",
          height: `${1400 / ratio}px`,
          backgroundImage: "linear-gradient(#eef2f6 1px, transparent 1px), linear-gradient(90deg, #eef2f6 1px, transparent 1px)",
          backgroundSize: "28px 28px"
        }}
      >
        {desks.map((d) => {
          const stKey = d.status || (d.person?.name ? "assigned" : "available");
          const st = STATUS_META[stKey] || STATUS_META.available;
          const isSelected = selectedIds.includes(d.id);
          const matchStatus = statusFilter === "all" || statusFilter === stKey;
          const matchAmenity = amenityFilter === "all" || (d.amenities || []).includes(amenityFilter);
          const isDimmed = !(matchStatus && matchAmenity);

          return (
            <div
              key={d.id}
              data-desk-card
              onClick={(e) => {
                e.stopPropagation();
                setSelectedIds((ids) =>
                  e.ctrlKey || e.metaKey
                    ? ids.includes(d.id) ? ids.filter((x) => x !== d.id) : [...ids, d.id]
                    : [d.id]
                );
              }}
              style={{
                left: `${d.x ?? 8}%`,
                top: `${d.y ?? 12}%`,
                width: `${d.w || 16}%`,
                height: `${d.h || 12}%`
              }}
              className={`absolute z-10 flex flex-col overflow-hidden rounded-xl border-2 bg-white shadow-md transition-opacity ${
                isSelected ? "border-orange-500 ring-4 ring-orange-300/60 z-20" : st.border
              } ${isDimmed ? "opacity-20" : "opacity-100"}`}
            >
              <div
                onPointerDown={(e) => beginDrag(e, d)}
                className={`flex cursor-move items-center justify-between gap-1 px-2 py-1 text-[11px] font-bold text-white ${st.color}`}
              >
                <span className="flex items-center gap-1 truncate">
                  <Grip size={12} className="shrink-0 opacity-80" />
                  <span className="truncate">{d.name}</span>
                </span>
                <span className="shrink-0 rounded bg-black/20 px-1 text-[9px]">{t[stKey]}</span>
              </div>

              <div className="flex flex-1 flex-col justify-center px-2 py-1 text-xs">
                {d.person?.name ? (
                  <>
                    <div className="truncate font-bold text-slate-900">{d.person.name}</div>
                    <div className="truncate text-[10px] text-slate-500">
                      {d.person.dept || d.person.email || (d.person.phone ? `Tel. ${d.person.phone}` : "")}
                    </div>
                  </>
                ) : (
                  <div className="flex items-center gap-1 font-medium text-emerald-700 text-[11px]">
                    <CheckCircle2 size={12} className="shrink-0" />
                    <span className="truncate">{stKey === "maintenance" ? t.maintenance : t.free}</span>
                  </div>
                )}
                {(d.amenities?.length > 0) && (
                  <div className="mt-1 flex flex-wrap gap-1">
                    {d.amenities.slice(0, 2).map((a) => (
                      <span key={a} className="rounded bg-slate-100 px-1 py-0.2 text-[9px] text-slate-600">
                        {t.amenityList[a] || a}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {isSelected && (
                <button
                  onPointerDown={(e) => beginResize(e, d)}
                  title={t.orientationSize}
                  className="absolute bottom-0 right-0 h-5 w-5 cursor-nwse-resize rounded-tl-lg bg-orange-500 text-white shadow"
                />
              )}
            </div>
          );
        })}
      </div>
    </CameraViewport>
  );
}
