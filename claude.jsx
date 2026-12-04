import React, { useEffect, useMemo, useRef, useState } from "react";
import { Building2, ChevronLeft, Plus, Trash2, Search, X, ZoomIn, ZoomOut, Maximize2, RotateCw, Copy, ImagePlus, Download, Upload, Pencil, Eye, Check, Layers3, CalendarDays, Share2, Link2, Table2, Braces, MessageSquare, Phone, Undo2, Redo2, Sparkles, AlignLeft, AlignCenterHorizontal, AlignRight, AlignStartVertical, AlignCenterVertical, AlignEndVertical } from "lucide-react";

/* ---------- i18n: [en, de, zh] ---------- */
const L = {
  campus: ["Ziegler Campus", "Ziegler Campus", "Ziegler 园区"], building: ["Building", "Gebäude", "楼栋"], desks: ["desks", "Arbeitsplätze", "工位"], people: ["people", "Mitarbeiter", "员工"],
  search: ["Search people or desks", "Mitarbeiter oder Tisch suchen", "搜索员工或工位"], none: ["No results", "Keine Treffer", "无结果"], noname: ["No name", "Ohne Name", "未命名"],
  floor: ["Floor", "Etage", "楼层"], floorPh: ["e.g. Ground floor", "z. B. Erdgeschoss", "例如:一层"], delFloor: ["Delete floor", "Etage löschen", "删除楼层"], sure: ["Really delete?", "Wirklich löschen?", "确认删除?"],
  noFloor: ["No floor yet", "Noch keine Etage", "还没有楼层"], noFloorH: ["Tap “Floor” above to add the first plan.", "Tippen Sie oben auf „Etage“, um den ersten Grundriss anzulegen.", "点击上方“楼层”添加第一个平面。"],
  view: ["View", "Ansicht", "查看"], edit: ["Edit", "Bearbeiten", "编辑"], desk: ["Desk", "Tisch", "工位"], multi: ["Multi-select", "Mehrfach", "多选"], plan: ["Floor plan", "Grundriss", "平面图"], noPlan: ["Remove plan", "Ohne Plan", "移除平面图"],
  free: ["Free", "Frei", "空闲"], booked: ["Booked", "Gebucht", "已预订"], fixed: ["Assigned", "Fest", "固定"],
  deskName: ["Desk name", "Tischname", "工位名称"], person: ["Employee", "Mitarbeiter", "员工"], email: ["Email", "E-Mail", "邮箱"], phone: ["Phone", "Telefon", "电话"], rmPerson: ["Remove employee", "Mitarbeiter entfernen", "移除员工"],
  copy: ["Duplicate", "Kopieren", "复制"], del: ["Delete", "Löschen", "删除"], book: ["Book", "Buchen", "预订"], unbook: ["Cancel booking", "Stornieren", "取消预订"],
  today: ["Today", "Heute", "今天"], share: ["Share & more", "Teilen & mehr", "分享与更多"], link: ["Copy link", "Link kopieren", "复制链接"],
  table: ["Copy as table (paste into Loop)", "Als Tabelle kopieren (in Loop einfügen)", "复制为表格(粘贴到 Loop)"], card: ["Copy Adaptive Card JSON", "Adaptive-Card-JSON kopieren", "复制 Adaptive Card JSON"],
  chat: ["Chat in Teams", "Chat in Teams", "Teams 聊天"], call: ["Call in Teams", "Anruf in Teams", "Teams 通话"], exp: ["Export JSON", "JSON exportieren", "导出 JSON"], imp: ["Import JSON", "JSON importieren", "导入 JSON"],
  done: ["Imported", "Importiert", "已导入"], bad: ["Invalid file", "Ungültige Datei", "文件无效"], copied: ["Copied", "Kopiert", "已复制"], copyFail: ["Copy blocked by the browser", "Kopieren vom Browser blockiert", "浏览器阻止了复制"],
  full: ["Storage full – export your plan", "Speicher voll – bitte Plan exportieren", "存储已满,请先导出"], profile: ["Your profile (for bookings)", "Ihr Profil (für Buchungen)", "我的资料(用于预订)"], yourName: ["Your name", "Ihr Name", "姓名"],
  needMe: ["Enter your name in the Share menu first", "Bitte zuerst im Menü Ihren Namen eintragen", "请先在菜单中填写姓名"], already: ["You already have a desk on this day", "Sie haben an diesem Tag schon einen Platz", "您当天已预订其他工位"],
  find: ["Find free desk", "Freien Platz finden", "找空位"], noFree: ["No free desk", "Kein freier Platz", "没有空位"],
  h1: ["Many free", "Viele frei", "空位多"], h2: ["Few free", "Wenige frei", "空位少"], h3: ["Almost full", "Fast voll", "几乎满员"], of: ["free", "frei", "空闲"],
};
const IDX = { en: 0, de: 1, zh: 2 };
const pickLang = () => { const p = (new URLSearchParams(location.search).get("lang") || localStorage.getItem("zcn-lang") || navigator.language || "en").toLowerCase(); return p.startsWith("zh") ? "zh" : p.startsWith("de") ? "de" : "en"; };

/* ---------- data ---------- */
const BUILDINGS = [
  {id:"G1",x:38.2,y:55.5,w:20.3,h:10.1},{id:"G2",x:38.2,y:36,w:20.3,h:18.8},{id:"G3",x:29.7,y:36.2,w:8.1,h:31.3},{id:"G5",x:27.5,y:36,w:2,h:31},
  {id:"H1",x:37,y:25.5,w:24,h:5.1},{id:"H2",x:34,y:25.5,w:3,h:5.1},{id:"H1.1",x:61,y:25.5,w:3.5,h:5.1},
  {id:"Z1",x:4,y:55,w:15,h:9.5},{id:"Z2",x:17.2,y:45.7,w:2.5,h:4.2},{id:"Z3",x:8,y:45.7,w:9,h:4.2},{id:"Z4",x:4,y:45.7,w:3.2,h:4.2},
  {id:"F4",x:5.5,y:70.5,w:13,h:20},{id:"F2",x:21.5,y:70.4,w:15.5,h:12.5},{id:"F1",x:37.5,y:70.8,w:7.7,h:12.2},{id:"F3",x:45.5,y:72.4,w:2.5,h:8.5},
  {id:"D5",x:21.5,y:83,w:12,h:5.2},{id:"D4",x:46.8,y:88.5,w:6.5,h:6},{id:"D3",x:53,y:76.8,w:10.8,h:6},{id:"D1",x:53,y:83.1,w:10.8,h:5.8},{id:"D2",x:53,y:89,w:10.8,h:5.5},
  {id:"E3",x:48.2,y:76.8,w:4.1,h:6.5},{id:"E2",x:48,y:69.5,w:10.5,h:5},{id:"E1",x:58.7,y:69.5,w:5,h:5},
  {id:"K",x:64.2,y:62.2,w:4,h:11},{id:"L",x:70,y:65,w:2.5,h:7.3},{id:"I",x:62.7,y:54.3,w:2,h:5},
  {id:"C3",x:67.5,y:76.6,w:6.7,h:7.4},{id:"C2",x:74.5,y:76.8,w:3.3,h:7.2},{id:"C1",x:67.5,y:84.5,w:10.5,h:10},
  {id:"B",x:79.4,y:87,w:3.5,h:7.5},{id:"A",x:83.6,y:87.2,w:5.5,h:5},{id:"N1",x:82.5,y:62.5,w:3.2,h:9},{id:"N2",x:81.3,y:57,w:4,h:4.5},{id:"N3",x:85.5,y:57,w:4,h:4.5},{id:"O",x:86.3,y:62.5,w:3,h:9}
];
const INIT = {G1:[{id:"floor-g1-1",name:"1. Stock / Einkauf",desks:[{id:"desk-demo",name:"Desk 01",x:8,y:12,w:15,h:11,rotation:0,person:{name:"Jianao Li",email:"jianao.li@ziegler.de",phone:"334"}}]}]};
const KEY = "ziegler-campus", W = 1600;
const CH = { free: { c: "border-emerald-700 bg-emerald-50", h: "bg-emerald-700", b: "bg-emerald-100 text-emerald-800", d: "bg-emerald-500" }, booked: { c: "border-amber-600 bg-amber-50", h: "bg-amber-600", b: "bg-amber-100 text-amber-900", d: "bg-amber-500" }, fixed: { c: "border-blue-800 bg-white", h: "bg-blue-800", b: "bg-blue-100 text-blue-900", d: "bg-blue-800" } };
const BTN = "flex shrink-0 items-center gap-1.5 rounded-lg border bg-white px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 active:scale-95";
const cl = (v, a, b) => Math.max(a, Math.min(b, v)), r5 = v => Math.round(v * 2) / 2;
const uid = () => crypto.randomUUID?.() || Math.random().toString(36).slice(2);
const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || INIT; } catch { return INIT; } };
const today = () => new Date(Date.now() - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
const esc = s => String(s ?? "").replace(/[&<>]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
const ratioOf = (bid, f) => f?.ratio || cl((b => b ? b.w / b.h : 1.8)(BUILDINGS.find(x => x.id === bid)), 1.15, 4);
const loadImg = file => new Promise(res => { const r = new FileReader(); r.onload = () => { const im = new Image(); im.onload = () => { const k = Math.min(1, W / im.width), c = document.createElement("canvas"); c.width = im.width * k; c.height = im.height * k; c.getContext("2d").drawImage(im, 0, 0, c.width, c.height); res({ bg: c.toDataURL("image/jpeg", .8), ratio: im.width / im.height }); }; im.src = r.result; }; r.readAsDataURL(file); });

/* ---------- small components ---------- */
const Tb = ({ icon: I, on, danger, children, ...p }) => <button {...p} className={`flex shrink-0 items-center gap-1.5 rounded-lg border px-3 py-2 text-sm active:scale-95 ${on ? "border-[#071b33] bg-[#071b33] text-white" : danger ? "border-red-300 bg-red-50 text-red-700" : "bg-white text-slate-700 hover:bg-slate-50"}`}>{I && <I size={16} />}{children}</button>;
const F = ({ l, v, on, type = "text" }) => <label className="block text-xs text-slate-500">{l}<input type={type} value={v || ""} onChange={e => on(e.target.value)} className="mt-0.5 w-full rounded-lg border px-2.5 py-2 text-base text-slate-900 sm:text-sm" /></label>;
const Item = ({ icon: I, children, ...p }) => <button {...p} className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm hover:bg-slate-50"><I size={17} className="shrink-0 text-slate-500" />{children}</button>;
const Bar = ({ s }) => <div className="flex h-2 w-24 shrink-0 overflow-hidden rounded-full bg-slate-200">{["fixed", "booked", "free"].map(k => <i key={k} className={CH[k].d} style={{ width: `${s.n ? s[k] / s.n * 100 : 0}%` }} />)}</div>;

function Camera({ w, h, fitKey, focus, onTap, children }) {
  const ref = useRef(), pts = useRef(new Map()), moved = useRef(false);
  const [v, setV] = useState({ x: 0, y: 0, z: 1 });
  const zoomBy = (cx, cy, f) => setV(v => { const z = cl(v.z * f, .12, 4), k = z / v.z; return { z, x: cx - (cx - v.x) * k, y: cy - (cy - v.y) * k }; });
  const mid = f => { const r = ref.current.getBoundingClientRect(); zoomBy(r.width / 2, r.height / 2, f); };
  const fit = () => { const r = ref.current.getBoundingClientRect(), z = Math.min(r.width / w, r.height / h) * .97; setV({ z, x: (r.width - w * z) / 2, y: (r.height - h * z) / 2 }); };
  useEffect(() => { fit(); }, [fitKey, w, h]);
  useEffect(() => { if (!focus) return; const r = ref.current.getBoundingClientRect(); setV(v => { const z = Math.max(v.z, .7); return { z, x: r.width / 2 - focus.x * z, y: r.height / 2 - focus.y * z }; }); }, [focus]);
  useEffect(() => {
    const el = ref.current, f = e => { e.preventDefault(); const r = el.getBoundingClientRect(); (e.ctrlKey || e.metaKey) ? zoomBy(e.clientX - r.left, e.clientY - r.top, e.deltaY < 0 ? 1.12 : .89) : setV(v => ({ ...v, x: v.x - e.deltaX, y: v.y - e.deltaY })); };
    el.addEventListener("wheel", f, { passive: false }); return () => el.removeEventListener("wheel", f);
  }, []);
  const down = e => { pts.current.set(e.pointerId, { x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY }); if (pts.current.size === 1) moved.current = false; };
  const move = e => {
    const m = pts.current, p = m.get(e.pointerId); if (!p) return;
    const o = m.size === 2 ? [...m.entries()].find(([i]) => i !== e.pointerId)[1] : null;
    if (o) { const r = ref.current.getBoundingClientRect(); zoomBy((e.clientX + o.x) / 2 - r.left, (e.clientY + o.y) / 2 - r.top, Math.hypot(e.clientX - o.x, e.clientY - o.y) / (Math.hypot(p.x - o.x, p.y - o.y) || 1)); moved.current = true; }
    else if (m.size === 1) { if (Math.hypot(e.clientX - p.sx, e.clientY - p.sy) > 6) moved.current = true; if (moved.current) setV(v => ({ ...v, x: v.x + e.clientX - p.x, y: v.y + e.clientY - p.y })); }
    m.set(e.pointerId, { ...p, x: e.clientX, y: e.clientY });
  };
  const up = e => { const m = pts.current; if (m.delete(e.pointerId) && !m.size && !moved.current) onTap?.(); };
  return <div ref={ref} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onClickCapture={e => { if (moved.current) { e.stopPropagation(); moved.current = false; } }} className="relative h-full w-full touch-none select-none overflow-hidden bg-slate-200">
    <div className="absolute left-0 top-0" style={{ width: w, height: h, transform: `translate(${v.x}px,${v.y}px) scale(${v.z})`, transformOrigin: "0 0" }}>{children(v.z)}</div>
    <div onPointerDown={e => e.stopPropagation()} className="absolute bottom-3 right-3 z-40 flex flex-col overflow-hidden rounded-xl border bg-white shadow-lg">
      {[[ZoomIn, () => mid(1.3)], [ZoomOut, () => mid(.77)], [Maximize2, fit]].map(([I, f], i) => <button key={i} onClick={f} className="grid h-11 w-11 place-items-center border-b text-slate-700 last:border-0 active:bg-slate-100"><I size={18} /></button>)}
    </div>
  </div>;
}

/* ---------- app ---------- */
export default function ZieglerCampusNavigator() {
  const [lang, setLang] = useState(pickLang), t = k => L[k]?.[IDX[lang]] ?? k;
  const embed = useMemo(() => new URLSearchParams(location.search).get("embed") === "1", []);
  const [data, setData] = useState(load), [sel, setSel] = useState(null), [floorId, setFloorId] = useState(null), [q, setQ] = useState(""), [date, setDate] = useState(today);
  const [edit, setEdit] = useState(false), [multi, setMulti] = useState(false), [ids, setIds] = useState([]), [focus, setFocus] = useState(null);
  const [newFloor, setNewFloor] = useState(null), [arm, setArm] = useState(null), [msg, setMsg] = useState(""), [menu, setMenu] = useState(false);
  const [me, setMe] = useState(() => { try { const s = JSON.parse(localStorage.getItem("zcn-me")); if (s) return s; } catch {} const u = new URLSearchParams(location.search).get("upn") || ""; return { name: u.split("@")[0].replace(/[._]/g, " "), email: u }; });
  const past = useRef([]), fut = useRef([]);

  useEffect(() => { localStorage.setItem("zcn-lang", lang); document.documentElement.lang = lang; }, [lang]);
  useEffect(() => { try { localStorage.setItem("zcn-me", JSON.stringify(me)); } catch {} }, [me]);
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(data)); } catch { setMsg(t("full")); } }, [data]);
  useEffect(() => { if (!msg) return; const x = setTimeout(() => setMsg(""), 2500); return () => clearTimeout(x); }, [msg]);
  useEffect(() => { const f = e => { if (e.key === KEY) setData(load()); }; addEventListener("storage", f); return () => removeEventListener("storage", f); }, []);

  const floors = sel ? data[sel] || [] : [], floor = floors.find(f => f.id === floorId) || floors[0];
  const ratio = ratioOf(sel, floor), H = W / ratio;
  const sd = ids.length === 1 ? floor?.desks.find(d => d.id === ids[0]) : null;
  const all = useMemo(() => Object.entries(data).flatMap(([bid, fs]) => fs.flatMap(f => f.desks.map(d => ({ bid, f, d })))), [data]);
  const st = d => d.person ? "fixed" : d.bookings?.[date] ? "booked" : "free";
  const stat = list => { const c = { n: list.length, free: 0, booked: 0, fixed: 0 }; list.forEach(d => c[st(d)]++); return c; };
  const heat = bid => { const s = stat((data[bid] || []).flatMap(f => f.desks)); if (!s.n) return null; const r = s.free / s.n; return r > .5 ? 1 : r > .2 ? 2 : 3; };
  const who = useMemo(() => all.flatMap(({ bid, f, d }) => [d.person && { ...d.person, kind: "fixed" }, d.bookings?.[date] && { ...d.bookings[date], kind: "booked" }].filter(Boolean).map(p => ({ ...p, bid, f, d }))), [all, date]);
  const matches = useMemo(() => q.trim() ? who.filter(p => [p.name, p.email, p.phone, p.d.name, p.bid, p.f.name].join(" ").toLowerCase().includes(q.toLowerCase())).slice(0, 8) : [], [who, q]);
  const sum = stat(sel ? (floor ? floor.desks : []) : all.map(x => x.d));
  const mine = b => b && (b.email || b.name) === (me.email || me.name);

  const snap = () => { past.current = [...past.current.slice(-40), data]; fut.current = []; };
  const undo = () => { const p = past.current.pop(); if (!p) return; fut.current.push(data); setData(p); };
  const redo = () => { const n = fut.current.pop(); if (!n) return; past.current.push(data); setData(n); };
  const open = (bid, f = null, d = null) => {
    setSel(bid); setFloorId(f?.id || (data[bid] || [])[0]?.id || null); setIds(d ? [d.id] : []); setQ(""); setEdit(false); setNewFloor(null);
    setFocus(d ? { x: (d.x + d.w / 2) / 100 * W, y: (d.y + d.h / 2) / 100 * (W / ratioOf(bid, f)), t: Date.now() } : null);
  };
  const patch = fn => setData(d => ({ ...d, [sel]: d[sel].map(f => f.id === floor.id ? fn(f) : f) }));
  const upd = (id, p) => patch(f => ({ ...f, desks: f.desks.map(x => x.id === id ? { ...x, ...p } : x) }));
  const setP = (k, v) => upd(sd.id, { person: { name: "", email: "", phone: "", ...sd.person, [k]: v } });
  const addFloor = () => { const name = (newFloor || "").trim(); if (!name) return; snap(); const f = { id: uid(), name, desks: [] }; setData(d => ({ ...d, [sel]: [...(d[sel] || []), f] })); setFloorId(f.id); setIds([]); setNewFloor(null); };
  const delFloor = () => { snap(); setData(d => ({ ...d, [sel]: d[sel].filter(f => f.id !== floor.id) })); setFloorId(null); setIds([]); };
  const addDesk = () => { snap(); const n = floor.desks.length, d = { id: uid(), name: `${t("desk")} ${String(n + 1).padStart(2, "0")}`, x: 5 + (n % 5) * 18, y: Math.min(85, 8 + Math.floor(n / 5) * 16), w: 15, h: 11, rotation: 0, person: null }; patch(f => ({ ...f, desks: [...f.desks, d] })); setIds([d.id]); };
  const dup = () => { snap(); const cs = floor.desks.filter(d => ids.includes(d.id)).map(d => ({ ...d, id: uid(), name: d.name + " 2", bookings: {}, x: cl(d.x + 3, 0, 100 - d.w), y: cl(d.y + 3, 0, 100 - d.h), person: d.person && { ...d.person } })); patch(f => ({ ...f, desks: [...f.desks, ...cs] })); setIds(cs.map(d => d.id)); };
  const del = () => { snap(); patch(f => ({ ...f, desks: f.desks.filter(d => !ids.includes(d.id)) })); setIds([]); };
  const rot = d => { snap(); const k = 1 / ratio, nw = d.h * k, nh = d.w / k; upd(d.id, { w: nw, h: nh, x: cl(d.x + d.w / 2 - nw / 2, 0, 100 - nw), y: cl(d.y + d.h / 2 - nh / 2, 0, 100 - nh), rotation: ((d.rotation || 0) + 90) % 360 }); };
  const scale = (d, f) => { snap(); const nw = cl(d.w * f, 3, 60), nh = cl(d.h * f, 3, 60); upd(d.id, { w: nw, h: nh, x: cl(d.x + d.w / 2 - nw / 2, 0, 100 - nw), y: cl(d.y + d.h / 2 - nh / 2, 0, 100 - nh) }); };
  const align = m => {
    snap(); const c = floor.desks.filter(d => ids.includes(d.id)), L0 = Math.min(...c.map(d => d.x)), R = Math.max(...c.map(d => d.x + d.w)), T = Math.min(...c.map(d => d.y)), B = Math.max(...c.map(d => d.y + d.h));
    const f = { left: () => ({ x: L0 }), hcenter: d => ({ x: (L0 + R) / 2 - d.w / 2 }), right: d => ({ x: R - d.w }), top: () => ({ y: T }), vcenter: d => ({ y: (T + B) / 2 - d.h / 2 }), bottom: d => ({ y: B - d.h }) }[m];
    patch(fl => ({ ...fl, desks: fl.desks.map(d => ids.includes(d.id) ? { ...d, ...f(d) } : d) }));
  };
  const upBg = async e => { const file = e.target.files[0]; if (!file) return; snap(); const r = await loadImg(file); patch(f => ({ ...f, ...r })); e.target.value = ""; };
  const book = d => {
    if (!(me.email || me.name)) return setMsg(t("needMe"));
    const o = all.find(x => mine(x.d.bookings?.[date])); if (o && o.d.id !== d.id) return setMsg(t("already"));
    snap(); upd(d.id, { bookings: { ...d.bookings, [date]: { name: me.name, email: me.email } } });
  };
  const unbook = d => { snap(); const b = { ...d.bookings }; delete b[date]; upd(d.id, { bookings: b }); };
  const findFree = () => { const o = all.find(x => x.bid === sel && x.f.id === floor?.id && st(x.d) === "free") || all.find(x => x.bid === sel && st(x.d) === "free"); o ? open(sel, o.f, o.d) : setMsg(t("noFree")); };
  const pick = (e, d) => setIds(s => multi || e.shiftKey || e.ctrlKey || e.metaKey ? (s.includes(d.id) ? s.filter(x => x !== d.id) : [...s, d.id]) : [d.id]);
  const drag = (e, d, z, size) => {
    e.stopPropagation(); if (!size) pick(e, d); if (!edit) return; snap();
    const sx = e.clientX, sy = e.clientY;
    const mv = ev => { const dx = (ev.clientX - sx) / z / W * 100, dy = (ev.clientY - sy) / z / H * 100; upd(d.id, size ? { w: cl(r5(d.w + dx), 3, 100 - d.x), h: cl(r5(d.h + dy), 3, 100 - d.y) } : { x: cl(r5(d.x + dx), 0, 100 - d.w), y: cl(r5(d.y + dy), 0, 100 - d.h) }); };
    const up = () => { removeEventListener("pointermove", mv); removeEventListener("pointerup", up); removeEventListener("pointercancel", up); };
    addEventListener("pointermove", mv); addEventListener("pointerup", up); addEventListener("pointercancel", up);
  };
  const confirm2 = (k, fn) => ({ onClick: () => arm === k ? (setArm(null), fn()) : setArm(k), onBlur: () => setArm(null) });

  /* ---- Loop / Teams sharing ---- */
  const link = () => { const p = new URLSearchParams(); if (sel) { p.set("b", sel); floor && p.set("f", floor.id); sd && p.set("d", sd.id); } p.set("date", date); return location.origin + location.pathname + location.search + "#" + p; };
  const chatUrl = (e, k = "chat") => `https://teams.microsoft.com/l/${k}/0/0?users=${encodeURIComponent(e)}`;
  const copy = async (text, html) => { try { html && window.ClipboardItem ? await navigator.clipboard.write([new ClipboardItem({ "text/plain": new Blob([text], { type: "text/plain" }), "text/html": new Blob([html], { type: "text/html" }) })]) : await navigator.clipboard.writeText(text); setMsg(t("copied")); } catch { setMsg(t("copyFail")); } setMenu(false); };
  const copyTable = () => {
    const src = sel && floor ? all.filter(x => x.f.id === floor.id) : all, head = [t("building"), t("floor"), t("desk"), "Status", t("person"), t("email"), t("phone")];
    const rows = src.map(({ bid, f, d }) => { const b = d.bookings?.[date]; return [bid, f.name, d.name, t(st(d)), d.person?.name || b?.name || "", d.person?.email || b?.email || "", d.person?.phone || ""]; });
    copy([head, ...rows].map(r => r.join("\t")).join("\n"), `<table><tr>${head.map(h => `<th>${esc(h)}</th>`).join("")}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</table>`);
  };
  const copyCard = () => {
    if (!sd) return; const b = sd.bookings?.[date], p = sd.person || b, s = st(sd);
    const facts = [{ title: t("date"), value: date }, { title: "Status", value: t(s) }, p && { title: t("person"), value: p.name || p.email }].filter(Boolean);
    copy(JSON.stringify({ type: "AdaptiveCard", $schema: "http://adaptivecards.io/schemas/adaptive-card.json", version: "1.5", refresh: { action: { type: "Action.Execute", verb: "refreshDesk", data: { b: sel, f: floor.id, d: sd.id } } }, body: [{ type: "TextBlock", text: `${sel} · ${floor.name} · ${sd.name}`, weight: "Bolder", size: "Medium", wrap: true }, { type: "FactSet", facts }], actions: [{ type: "Action.OpenUrl", title: "Open", url: link() }, ...(p?.email ? [{ type: "Action.OpenUrl", title: "Teams", url: chatUrl(p.email) }] : [])] }, null, 2));
  };
  const exp = () => { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([JSON.stringify(data)], { type: "application/json" })); a.download = "ziegler-campus.json"; a.click(); setMenu(false); };
  const imp = async e => { try { snap(); setData(JSON.parse(await e.target.files[0].text())); setMsg(t("done")); } catch { setMsg(t("bad")); } e.target.value = ""; setMenu(false); };

  useEffect(() => {
    const go = () => { const p = new URLSearchParams(location.hash.slice(1)), b = p.get("b"); if (p.get("date")) setDate(p.get("date")); if (b && BUILDINGS.some(x => x.id === b)) { const f = (data[b] || []).find(x => x.id === p.get("f")); open(b, f, f?.desks.find(x => x.id === p.get("d"))); } };
    go(); addEventListener("hashchange", go); return () => removeEventListener("hashchange", go);
  }, []);
  useEffect(() => { const p = new URLSearchParams(); if (sel) { p.set("b", sel); floor && p.set("f", floor.id); ids.length === 1 && p.set("d", ids[0]); } p.set("date", date); try { history.replaceState(null, "", "#" + p); } catch {} }, [sel, floor?.id, ids, date]);
  useEffect(() => {
    const k = e => { if (/INPUT|TEXTAREA/.test(e.target.tagName)) return; const m = e.ctrlKey || e.metaKey; if (m && e.key === "z") { e.preventDefault(); e.shiftKey ? redo() : undo(); } else if (m && e.key === "y") redo(); else if (e.key === "Escape") setIds([]); else if (e.key === "Delete" && edit && ids.length && floor) del(); };
    addEventListener("keydown", k); return () => removeEventListener("keydown", k);
  });

  const langBtns = <div className="flex overflow-hidden rounded-lg border text-xs font-semibold">{[["en", "EN"], ["de", "DE"], ["zh", "中"]].map(([k, l]) => <button key={k} onClick={() => setLang(k)} className={`px-2.5 py-2 ${lang === k ? "bg-[#071b33] text-white" : "bg-white text-slate-600"}`}>{l}</button>)}</div>;

  return <div className="flex h-[100dvh] flex-col bg-slate-50 text-slate-900" style={{ fontFamily: "'IBM Plex Sans','PingFang SC','Microsoft YaHei',system-ui,sans-serif" }}>
    <header className="z-30 flex items-center gap-2 border-b bg-white px-3 py-2 sm:px-5">
      {sel ? <button onClick={() => { setSel(null); setIds([]); }} aria-label={t("campus")} className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border"><ChevronLeft size={20} /></button> : !embed && <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#c8102e] text-white"><Building2 size={20} /></div>}
      <div className="min-w-0 leading-tight"><h1 className="truncate font-bold">{sel ? `${t("building")} ${sel}` : t("campus")}</h1><p className="hidden truncate text-xs text-slate-500 sm:block">{all.length} {t("desks")} · {who.filter(p => p.kind === "fixed").length} {t("people")}</p></div>
      <div className="relative ml-auto min-w-0 flex-1 sm:max-w-sm">
        <Search className="absolute left-3 top-3 text-slate-400" size={16} />
        <input value={q} onChange={e => setQ(e.target.value)} placeholder={t("search")} className="w-full rounded-xl border bg-slate-50 py-2.5 pl-9 pr-9 text-base sm:text-sm" />
        {q && <button onClick={() => setQ("")} className="absolute right-3 top-3 text-slate-400"><X size={16} /></button>}
        {q && <div className="absolute right-0 top-12 z-50 w-[min(24rem,calc(100vw-1.5rem))] rounded-xl border bg-white p-1 shadow-2xl">{matches.length ? matches.map((p, i) => <button key={i} onClick={() => open(p.bid, p.f, p.d)} className="flex w-full items-center gap-2 rounded-lg p-3 text-left hover:bg-slate-50"><span className={`h-2.5 w-2.5 shrink-0 rounded-full ${CH[p.kind].d}`} /><span className="min-w-0"><b className="block truncate">{p.name || t("noname")}</b><span className="block truncate text-xs text-slate-500">{p.bid} · {p.f.name} · {p.d.name}</span></span></button>) : <p className="p-3 text-sm text-slate-500">{t("none")}</p>}</div>}
      </div>
      <div className="hidden sm:block">{langBtns}</div>
      <div className="relative shrink-0">
        <button onClick={() => setMenu(v => !v)} aria-label={t("share")} className="grid h-10 w-10 place-items-center rounded-xl border bg-white"><Share2 size={17} /></button>
        {menu && <><div className="fixed inset-0 z-40" onClick={() => setMenu(false)} /><div className="absolute right-0 top-12 z-50 max-h-[80dvh] w-[min(20rem,calc(100vw-1.5rem))] space-y-0.5 overflow-y-auto rounded-xl border bg-white p-2 shadow-2xl">
          <Item icon={Link2} onClick={() => copy(link())}>{t("link")}</Item>
          <Item icon={Table2} onClick={copyTable}>{t("table")}</Item>
          {sd && <Item icon={Braces} onClick={copyCard}>{t("card")}</Item>}
          {(sd?.person?.email || sd?.bookings?.[date]?.email) && <a className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm hover:bg-slate-50" target="_blank" rel="noreferrer" href={chatUrl(sd.person?.email || sd.bookings[date].email)}><MessageSquare size={17} className="text-slate-500" />{t("chat")}</a>}
          <Item icon={Download} onClick={exp}>{t("exp")}</Item>
          <label className="flex w-full cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm hover:bg-slate-50"><Upload size={17} className="text-slate-500" />{t("imp")}<input type="file" accept="application/json" hidden onChange={imp} /></label>
          <div className="space-y-2 border-t p-3"><p className="text-xs font-semibold text-slate-500">{t("profile")}</p><F l={t("yourName")} v={me.name} on={v => setMe({ ...me, name: v })} /><F l={t("email")} type="email" v={me.email} on={v => setMe({ ...me, email: v })} /><div className="sm:hidden">{langBtns}</div></div>
        </div></>}
      </div>
    </header>

    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 border-b bg-white px-3 py-1.5 text-sm">
      <CalendarDays size={16} className="text-slate-400" />
      <input type="date" value={date} onChange={e => e.target.value && setDate(e.target.value)} className="rounded-lg border px-2 py-1 text-base sm:text-sm" />
      <button onClick={() => setDate(today())} className="rounded-lg border px-2.5 py-1 text-slate-600">{t("today")}</button>
      <div className="ml-auto flex items-center gap-2"><Bar s={sum} /><span className="text-xs text-slate-600">{sum.free}/{sum.n} {t("of")}</span></div>
      <div className="hidden w-full gap-4 text-xs text-slate-500 sm:flex sm:w-auto">{sel || embed ? ["free", "booked", "fixed"].map(k => <span key={k} className="flex items-center gap-1.5"><i className={`h-2.5 w-2.5 rounded-full ${CH[k].d}`} />{t(k)}</span>) : [["bg-emerald-500", "h1"], ["bg-amber-500", "h2"], ["bg-red-500", "h3"]].map(([c, k]) => <span key={k} className="flex items-center gap-1.5"><i className={`h-2.5 w-2.5 rounded-full ${c}`} />{t(k)}</span>)}</div>
    </div>

    <main className="relative min-h-0 flex-1">
      {!sel ? <Camera w={1100} h={742.5} fitKey="map">{z => <div className="relative h-full w-full" style={{ backgroundColor: "#eef2f6", backgroundImage: "linear-gradient(#dbe3eb 1px,transparent 1px),linear-gradient(90deg,#dbe3eb 1px,transparent 1px)", backgroundSize: "24px 24px" }}>
        {BUILDINGS.map(b => { const h = heat(b.id); return <button key={b.id} aria-label={`${t("building")} ${b.id}`} onClick={() => open(b.id)} className={`absolute grid place-items-center rounded border-2 hover:border-[#c8102e] ${[ "border-slate-500 bg-white", "border-emerald-700 bg-emerald-100", "border-amber-600 bg-amber-100", "border-red-600 bg-red-100"][h || 0]}`} style={{ left: `${b.x}%`, top: `${b.y}%`, width: `${b.w}%`, height: `${b.h}%` }}><span className="whitespace-nowrap rounded bg-[#071b33] px-1.5 font-bold leading-snug text-white" style={{ fontSize: Math.min(26, 11 / z) }}>{b.id}</span></button>; })}
      </div>}</Camera>
        : <div className="flex h-full flex-col">
          <div className="flex items-center gap-2 overflow-x-auto border-b bg-white px-3 py-2">
            <Layers3 size={17} className="shrink-0 text-slate-400" />
            {floors.map(f => { const s = stat(f.desks); return <button key={f.id} onClick={() => { setFloorId(f.id); setIds([]); }} className={`shrink-0 rounded-full border px-3.5 py-1.5 text-sm ${f.id === floor?.id ? "border-[#c8102e] bg-[#c8102e] text-white" : "bg-white"}`}>{f.name} <span className="opacity-70">{s.free}/{s.n}</span></button>; })}
            {newFloor === null ? <Tb icon={Plus} onClick={() => setNewFloor("")}>{t("floor")}</Tb>
              : <form onSubmit={e => { e.preventDefault(); addFloor(); }} className="flex shrink-0 gap-1"><input autoFocus value={newFloor} onChange={e => setNewFloor(e.target.value)} placeholder={t("floorPh")} className="w-40 rounded-full border px-3 py-1.5 text-base sm:text-sm" /><button className="grid h-9 w-9 place-items-center rounded-full bg-[#c8102e] text-white"><Check size={16} /></button><button type="button" onClick={() => setNewFloor(null)} className="grid h-9 w-9 place-items-center rounded-full border"><X size={16} /></button></form>}
          </div>
          {floor && <div className="flex items-center gap-2 overflow-x-auto border-b bg-slate-50 px-3 py-1.5">
            <Tb on={edit} icon={edit ? Pencil : Eye} onClick={() => setEdit(v => !v)}>{edit ? t("edit") : t("view")}</Tb>
            {!edit && <Tb icon={Sparkles} onClick={findFree}>{t("find")}</Tb>}
            {edit && <>
              <Tb icon={Plus} onClick={addDesk}>{t("desk")}</Tb>
              <Tb icon={Undo2} onClick={undo} aria-label="Undo" /><Tb icon={Redo2} onClick={redo} aria-label="Redo" />
              <Tb on={multi} onClick={() => setMulti(v => !v)}>{t("multi")}</Tb>
              <label className={`${BTN} cursor-pointer`}><ImagePlus size={16} />{t("plan")}<input type="file" accept="image/*" hidden onChange={upBg} /></label>
              {floor.bg && <Tb icon={X} onClick={() => { snap(); patch(f => ({ ...f, bg: null, ratio: null })); }}>{t("noPlan")}</Tb>}
              <Tb danger icon={Trash2} {...confirm2("f", delFloor)}>{arm === "f" ? t("sure") : t("delFloor")}</Tb>
            </>}
          </div>}
          <div className="flex min-h-0 flex-1 flex-col lg:flex-row">
            <div className="min-h-0 flex-1">{floor
              ? <Camera w={W} h={H} fitKey={floor.id + (floor.ratio || "")} focus={focus} onTap={() => setIds([])}>{z => <div className="relative h-full w-full overflow-hidden border-4 border-slate-600 bg-white" style={{ backgroundImage: floor.bg ? `url(${floor.bg})` : "linear-gradient(#d9e0e7 1px,transparent 1px),linear-gradient(90deg,#d9e0e7 1px,transparent 1px)", backgroundSize: floor.bg ? "100% 100%" : "28px 28px" }}>
                {floor.desks.map(d => { const on = ids.includes(d.id), s = st(d), b = d.bookings?.[date], sz = Math.min(70, 26 / z); return <div key={d.id} onPointerDown={e => drag(e, d, z)} className={`absolute overflow-hidden rounded-lg border-2 shadow-lg ${CH[s].c} ${on ? "z-20 ring-4 ring-[#071b33]/60" : "z-10"} ${edit ? "cursor-move" : "cursor-pointer"}`} style={{ left: `${d.x}%`, top: `${d.y}%`, width: `${d.w}%`, height: `${d.h}%`, touchAction: "none" }}>
                  <div className={`truncate px-2 py-0.5 text-[15px] font-bold text-white ${CH[s].h}`}>{d.name}</div>
                  <div className="truncate px-2 pt-1 text-[15px] font-semibold">{s === "free" ? <span className="font-normal text-emerald-700">{t("free")}</span> : (d.person || b).name || t("noname")}</div>
                  {(d.person || b)?.email && <div className="truncate px-2 text-[13px] text-slate-500">{(d.person || b).email}</div>}
                  {edit && on && ids.length === 1 && <div onPointerDown={e => drag(e, d, z, true)} className="absolute bottom-0 right-0 cursor-nwse-resize rounded-tl-lg bg-[#071b33]" style={{ width: sz, height: sz }} />}
                </div>; })}
              </div>}</Camera>
              : <div className="grid h-full place-items-center p-6 text-center text-slate-500"><div><Layers3 size={40} className="mx-auto text-slate-300" /><p className="mt-3 font-semibold text-slate-700">{t("noFloor")}</p><p className="text-sm">{t("noFloorH")}</p></div></div>}</div>

            {floor && ids.length > 0 && <aside className="max-h-[48%] shrink-0 space-y-3 overflow-y-auto border-t bg-white p-3 pb-[max(.75rem,env(safe-area-inset-bottom))] lg:max-h-none lg:w-80 lg:border-l lg:border-t-0">
              <div className="flex items-center"><b>{sd ? sd.name : `${ids.length} ${t("desks")}`}</b><button onClick={() => setIds([])} className="ml-auto grid h-9 w-9 place-items-center rounded-lg border"><X size={16} /></button></div>
              {sd && (() => { const s = st(sd), b = sd.bookings?.[date], p = sd.person || b; return <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${CH[s].b}`}>{t(s)}</span>
                  {s === "free" && <Tb icon={CalendarDays} onClick={() => book(sd)}>{t("book")}</Tb>}
                  {s === "booked" && mine(b) && <Tb danger onClick={() => unbook(sd)}>{t("unbook")}</Tb>}
                </div>
                {!edit && p && <div className="space-y-1 text-sm"><p className="text-lg font-bold">{p.name || t("noname")}</p>
                  {p.email && <a className="block text-blue-700 underline" href={`mailto:${p.email}`}>{p.email}</a>}
                  {p.phone && <a className="block text-blue-700 underline" href={`tel:${p.phone}`}>{p.phone}</a>}
                  {p.email && <div className="flex gap-2 pt-1"><a className={BTN} target="_blank" rel="noreferrer" href={chatUrl(p.email)}><MessageSquare size={16} />{t("chat")}</a><a className={BTN} target="_blank" rel="noreferrer" href={chatUrl(p.email, "call")}><Phone size={16} />{t("call")}</a></div>}</div>}
                {edit && <div className="space-y-2">
                  <F l={t("deskName")} v={sd.name} on={v => upd(sd.id, { name: v })} />
                  <F l={t("person")} v={sd.person?.name} on={v => setP("name", v)} />
                  <F l={t("email")} type="email" v={sd.person?.email} on={v => setP("email", v)} />
                  <F l={t("phone")} type="tel" v={sd.person?.phone} on={v => setP("phone", v)} />
                  {sd.person && <button onClick={() => { snap(); upd(sd.id, { person: null }); }} className="text-sm text-red-700">{t("rmPerson")}</button>}
                </div>}
              </div>; })()}
              {edit && <div className="flex flex-wrap gap-2">
                {sd && <><Tb icon={RotateCw} onClick={() => rot(sd)}>90°</Tb><Tb icon={ZoomOut} onClick={() => scale(sd, .85)} aria-label="−" /><Tb icon={ZoomIn} onClick={() => scale(sd, 1.15)} aria-label="+" /></>}
                <Tb icon={Copy} onClick={dup}>{t("copy")}</Tb>
                <Tb danger icon={Trash2} {...confirm2("d", del)}>{arm === "d" ? t("sure") : t("del")}</Tb>
                {ids.length > 1 && <div className="flex w-full gap-1">{[["left", AlignLeft], ["hcenter", AlignCenterHorizontal], ["right", AlignRight], ["top", AlignStartVertical], ["vcenter", AlignCenterVertical], ["bottom", AlignEndVertical]].map(([m, I]) => <button key={m} onClick={() => align(m)} aria-label={m} className="grid h-10 flex-1 place-items-center rounded-lg border"><I size={17} /></button>)}</div>}
              </div>}
            </aside>}
          </div>
        </div>}
    </main>
    {msg && <div className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2 rounded-xl bg-[#071b33] px-4 py-3 text-sm text-white shadow-2xl">{msg}</div>}
  </div>;
}
