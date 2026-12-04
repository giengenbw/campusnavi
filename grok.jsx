import React, { useEffect, useMemo, useState, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Building2, ChevronLeft, Layers3, Plus, Trash2, UserRound,
  Mail, Phone, MapPin, Search, X, LayoutDashboard, Users,
  Save, Map, BriefcaseBusiness, Move, PanelLeftClose, PanelLeftOpen,
  ZoomIn, ZoomOut, Maximize2, RotateCcw, RotateCw, Grip, Copy,
  AlignLeft, AlignCenterHorizontal, AlignRight, AlignStartVertical,
  AlignCenterVertical, AlignEndVertical, Grid3X3, Sparkles, ArrowRight,
  Activity, DoorOpen, MousePointer2, Menu, Home, Edit3, Check,
  Circle, Square, MoreVertical, Info, Smartphone, Monitor
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

// ---------------------------------------------------------------------------
// Initial schematic campus layout (percentage-based for responsiveness)
// ---------------------------------------------------------------------------
const DEFAULT_BUILDINGS = [
  { id: "G1", name: "G1 Einkauf", x: 38.2, y: 55.5, w: 20.3, h: 10.1, color: "#10b981" },
  { id: "G2", name: "G2", x: 38.2, y: 36, w: 20.3, h: 18.8, color: "#10b981" },
  { id: "G3", name: "G3", x: 29.7, y: 36.2, w: 8.1, h: 31.3, color: "#64748b" },
  { id: "G5", name: "G5", x: 27.5, y: 36, w: 2, h: 31, color: "#64748b" },
  { id: "H1", name: "H1", x: 37, y: 25.5, w: 24, h: 5.1, color: "#64748b" },
  { id: "H2", name: "H2", x: 34, y: 25.5, w: 3, h: 5.1, color: "#64748b" },
  { id: "H1.1", name: "H1.1", x: 61, y: 25.5, w: 3.5, h: 5.1, color: "#64748b" },
  { id: "Z1", name: "Z1", x: 4, y: 55, w: 15, h: 9.5, color: "#64748b" },
  { id: "Z2", name: "Z2", x: 17.2, y: 45.7, w: 2.5, h: 4.2, color: "#64748b" },
  { id: "Z3", name: "Z3", x: 8, y: 45.7, w: 9, h: 4.2, color: "#64748b" },
  { id: "Z4", name: "Z4", x: 4, y: 45.7, w: 3.2, h: 4.2, color: "#64748b" },
  { id: "F4", name: "F4", x: 5.5, y: 70.5, w: 13, h: 20, color: "#64748b" },
  { id: "F2", name: "F2", x: 21.5, y: 70.4, w: 15.5, h: 12.5, color: "#64748b" },
  { id: "F1", name: "F1", x: 37.5, y: 70.8, w: 7.7, h: 12.2, color: "#64748b" },
  { id: "F3", name: "F3", x: 45.5, y: 72.4, w: 2.5, h: 8.5, color: "#64748b" },
  { id: "D5", name: "D5", x: 21.5, y: 83, w: 12, h: 5.2, color: "#64748b" },
  { id: "D4", name: "D4", x: 46.8, y: 88.5, w: 6.5, h: 6, color: "#64748b" },
  { id: "D3", name: "D3", x: 53, y: 76.8, w: 10.8, h: 6, color: "#64748b" },
  { id: "D1", name: "D1", x: 53, y: 83.1, w: 10.8, h: 5.8, color: "#64748b" },
  { id: "D2", name: "D2", x: 53, y: 89, w: 10.8, h: 5.5, color: "#64748b" },
  { id: "E3", name: "E3", x: 48.2, y: 76.8, w: 4.1, h: 6.5, color: "#64748b" },
  { id: "E2", name: "E2", x: 48, y: 69.5, w: 10.5, h: 5, color: "#64748b" },
  { id: "E1", name: "E1", x: 58.7, y: 69.5, w: 5, h: 5, color: "#64748b" },
  { id: "K", name: "K", x: 64.2, y: 62.2, w: 4, h: 11, color: "#64748b" },
  { id: "L", name: "L", x: 70, y: 65, w: 2.5, h: 7.3, color: "#64748b" },
  { id: "I", name: "I", x: 62.7, y: 54.3, w: 2, h: 5, color: "#64748b" },
  { id: "C3", name: "C3", x: 67.5, y: 76.6, w: 6.7, h: 7.4, color: "#64748b" },
  { id: "C2", name: "C2", x: 74.5, y: 76.8, w: 3.3, h: 7.2, color: "#64748b" },
  { id: "C1", name: "C1", x: 67.5, y: 84.5, w: 10.5, h: 10, color: "#64748b" },
  { id: "B", name: "B", x: 79.4, y: 87, w: 3.5, h: 7.5, color: "#64748b" },
  { id: "A", name: "A", x: 83.6, y: 87.2, w: 5.5, h: 5, color: "#64748b" },
  { id: "N1", name: "N1", x: 82.5, y: 62.5, w: 3.2, h: 9, color: "#64748b" },
  { id: "N2", name: "N2", x: 81.3, y: 57, w: 4, h: 4.5, color: "#64748b" },
  { id: "N3", name: "N3", x: 85.5, y: 57, w: 4, h: 4.5, color: "#64748b" },
  { id: "O", name: "O", x: 86.3, y: 62.5, w: 3, h: 9, color: "#64748b" },
];

const INITIAL_DATA = {
  G1: [
    {
      id: "floor-g1-1",
      name: "1. Stock / Einkauf",
      desks: [
        {
          id: "desk-demo",
          name: "Desk 01",
          x: 8,
          y: 12,
          w: 18,
          h: 14,
          rotation: 0,
          status: "occupied",
          person: {
            name: "Jianao Li",
            email: "jianao.li@ziegler.de",
            phone: "334",
          },
        },
      ],
    },
  ],
};

const uid = () =>
  typeof crypto !== "undefined" && crypto.randomUUID
    ? crypto.randomUUID()
    : Math.random().toString(36).slice(2) + Date.now().toString(36);

// ---------------------------------------------------------------------------
// Main Component – optimised for desktop web (Microsoft Loop / browser)
// and mobile (touch, responsive layout, bottom navigation)
// ---------------------------------------------------------------------------
export default function ZieglerCampusNavigator() {
  const [buildings, setBuildings] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("ziegler-buildings"));
      return Array.isArray(saved) && saved.length ? saved : DEFAULT_BUILDINGS;
    } catch {
      return DEFAULT_BUILDINGS;
    }
  });

  const [data, setData] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("ziegler-campus")) || INITIAL_DATA;
    } catch {
      return INITIAL_DATA;
    }
  });

  const [selected, setSelected] = useState(null);
  const [floorId, setFloorId] = useState(null);
  const [query, setQuery] = useState("");
  const [message, setMessage] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const [floorZoom, setFloorZoom] = useState(1);
  const [mapZoom, setMapZoom] = useState(1);
  const [mapPan, setMapPan] = useState({ x: 0, y: 0 });
  const [floorPan, setFloorPan] = useState({ x: 0, y: 0 });
  const [selectedDeskIds, setSelectedDeskIds] = useState([]);
  const [editingPerson, setEditingPerson] = useState(null);

  useEffect(() => {
    const check = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      if (mobile) setSidebarOpen(false);
    };
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  useEffect(() => {
    localStorage.setItem("ziegler-campus", JSON.stringify(data));
  }, [data]);

  useEffect(() => {
    localStorage.setItem("ziegler-buildings", JSON.stringify(buildings));
  }, [buildings]);

  useEffect(() => {
    if (!message) return;
    const t = setTimeout(() => setMessage(""), 3200);
    return () => clearTimeout(t);
  }, [message]);

  const floors = selected ? data[selected] || [] : [];
  const floor = floors.find((f) => f.id === floorId) || floors[0];

  const people = useMemo(
    () =>
      Object.entries(data).flatMap(([building, fs]) =>
        fs.flatMap((f) =>
          f.desks
            .filter((d) => d.person)
            .map((d) => ({
              ...d.person,
              building,
              floor: f.name,
              desk: d.name,
              status: d.status || "occupied",
            }))
        )
      ),
    [data]
  );

  const matches = useMemo(
    () =>
      query.trim()
        ? people.filter((p) =>
            Object.values(p)
              .join(" ")
              .toLowerCase()
              .includes(query.toLowerCase())
          )
        : [],
    [people, query]
  );

  const deskCount = useMemo(
    () => Object.values(data).flat().reduce((sum, f) => sum + f.desks.length, 0),
    [data]
  );

  const openBuilding = useCallback(
    (id) => {
      setSelected(id);
      setFloorId((data[id] || [])[0]?.id || null);
      setQuery("");
      setFloorZoom(1);
      setFloorPan({ x: 0, y: 0 });
      setSelectedDeskIds([]);
      setMobileMenuOpen(false);
    },
    [data]
  );

  const addBuilding = () => {
    const id = prompt("Gebäude-ID (z.B. G4, X1):");
    if (!id || !id.trim()) return;
    const cleanId = id.trim().toUpperCase();
    if (buildings.some((b) => b.id === cleanId)) {
      setMessage("Diese ID existiert bereits");
      return;
    }
    const name = prompt("Anzeigename (optional):", cleanId) || cleanId;
    const newB = {
      id: cleanId,
      name: name.trim(),
      x: 40 + Math.random() * 15,
      y: 40 + Math.random() * 15,
      w: 8,
      h: 6,
      color: "#3b82f6",
    };
    setBuildings((b) => [...b, newB]);
    setData((d) => ({ ...d, [cleanId]: [] }));
    setMessage(`Gebäude ${cleanId} hinzugefügt – jetzt Etagen anlegen`);
    openBuilding(cleanId);
  };

  const updateBuilding = (id, patch) => {
    setBuildings((bs) => bs.map((b) => (b.id === id ? { ...b, ...patch } : b)));
  };

  const deleteBuilding = (id) => {
    if (!confirm(`Gebäude ${id} und alle zugehörigen Etagen/Tische unwiderruflich löschen?`))
      return;
    setBuildings((bs) => bs.filter((b) => b.id !== id));
    setData((d) => {
      const next = { ...d };
      delete next[id];
      return next;
    });
    if (selected === id) setSelected(null);
    setMessage(`Gebäude ${id} gelöscht`);
  };

  const addFloor = () => {
    const name = prompt("Name der Etage, z. B. Erdgeschoss / 1. OG");
    if (!name) return;
    const next = { id: uid(), name: name.trim(), desks: [] };
    setData((d) => ({
      ...d,
      [selected]: [...(d[selected] || []), next],
    }));
    setFloorId(next.id);
    setMessage("Etage hinzugefügt");
  };

  const renameFloor = (id) => {
    const f = floors.find((x) => x.id === id);
    if (!f) return;
    const name = prompt("Neuer Etagenname:", f.name);
    if (!name) return;
    setData((d) => ({
      ...d,
      [selected]: d[selected].map((fl) =>
        fl.id === id ? { ...fl, name: name.trim() } : fl
      ),
    }));
  };

  const deleteFloor = (id) => {
    if (!confirm("Etage inklusive aller Tische und Mitarbeiter löschen?")) return;
    setData((d) => ({
      ...d,
      [selected]: (d[selected] || []).filter((f) => f.id !== id),
    }));
    setFloorId(null);
  };

  const addDesk = () => {
    if (!floor) return;
    const desk = {
      id: uid(),
      name: `Desk ${String(floor.desks.length + 1).padStart(2, "0")}`,
      x: 8 + (floor.desks.length % 4) * 21,
      y: 10 + Math.floor(floor.desks.length / 4) * 20,
      w: 16,
      h: 12,
      rotation: 0,
      status: "free",
      person: null,
    };
    setData((d) => ({
      ...d,
      [selected]: d[selected].map((f) =>
        f.id === floor.id ? { ...f, desks: [...f.desks, desk] } : f
      ),
    }));
  };

  const updateDesk = (deskId, patch) =>
    setData((d) => ({
      ...d,
      [selected]: d[selected].map((f) =>
        f.id === floor.id
          ? {
              ...f,
              desks: f.desks.map((x) =>
                x.id === deskId ? { ...x, ...patch } : x
              ),
            }
          : f
      ),
    }));

  const deleteDesk = (id) => {
    if (!confirm("Tisch löschen?")) return;
    setData((d) => ({
      ...d,
      [selected]: d[selected].map((f) =>
        f.id === floor.id
          ? { ...f, desks: f.desks.filter((x) => x.id !== id) }
          : f
      ),
    }));
    setSelectedDeskIds((ids) => ids.filter((x) => x !== id));
  };

  const moveDesk = (deskId, x, y) => updateDesk(deskId, { x, y });

  const duplicateDesks = () => {
    if (!floor || !selectedDeskIds.length) {
      setMessage("Bitte zuerst einen oder mehrere Tische auswählen");
      return;
    }
    const copies = floor.desks
      .filter((d) => selectedDeskIds.includes(d.id))
      .map((d) => ({
        ...d,
        id: uid(),
        name: `${d.name} Kopie`,
        x: Math.min(100 - (d.w || 16), (d.x || 0) + 4),
        y: Math.min(100 - (d.h || 12), (d.y || 0) + 4),
        person: d.person ? { ...d.person } : null,
      }));
    setData((data) => ({
      ...data,
      [selected]: data[selected].map((f) =>
        f.id === floor.id ? { ...f, desks: [...f.desks, ...copies] } : f
      ),
    }));
    setSelectedDeskIds(copies.map((d) => d.id));
    setMessage(`${copies.length} Tisch(e) kopiert`);
  };

  const alignDesks = (mode) => {
    if (!floor || selectedDeskIds.length < 2) {
      setMessage("Für die Ausrichtung mindestens zwei Tische auswählen");
      return;
    }
    const chosen = floor.desks.filter((d) => selectedDeskIds.includes(d.id));
    const left = Math.min(...chosen.map((d) => d.x || 0));
    const right = Math.max(...chosen.map((d) => (d.x || 0) + (d.w || 16)));
    const top = Math.min(...chosen.map((d) => d.y || 0));
    const bottom = Math.max(...chosen.map((d) => (d.y || 0) + (d.h || 12)));
    const cx = (left + right) / 2;
    const cy = (top + bottom) / 2;

    setData((data) => ({
      ...data,
      [selected]: data[selected].map((f) =>
        f.id === floor.id
          ? {
              ...f,
              desks: f.desks.map((d) =>
                !selectedDeskIds.includes(d.id)
                  ? d
                  : {
                      ...d,
                      x:
                        mode === "left"
                          ? left
                          : mode === "hcenter"
                          ? cx - (d.w || 16) / 2
                          : mode === "right"
                          ? right - (d.w || 16)
                          : d.x,
                      y:
                        mode === "top"
                          ? top
                          : mode === "vcenter"
                          ? cy - (d.h || 12) / 2
                          : mode === "bottom"
                          ? bottom - (d.h || 12)
                          : d.y,
                    }
              ),
            }
          : f
      ),
    }));
    setMessage("Tische ausgerichtet");
  };

  const openPersonEditor = (desk) => {
    setEditingPerson({
      deskId: desk.id,
      person: desk.person
        ? { ...desk.person }
        : { name: "", email: "", phone: "" },
      status: desk.status || "free",
    });
  };

  const savePerson = () => {
    if (!editingPerson) return;
    const { deskId, person, status } = editingPerson;
    const hasName = person.name?.trim();
    updateDesk(deskId, {
      person: hasName
        ? {
            name: person.name.trim(),
            email: (person.email || "").trim(),
            phone: (person.phone || "").trim(),
          }
        : null,
      status: hasName ? status || "occupied" : "free",
    });
    setEditingPerson(null);
    setMessage(hasName ? "Mitarbeiter gespeichert" : "Mitarbeiter entfernt");
  };

  return (
    <div className="min-h-screen bg-[#f4f7fb] text-slate-900 antialiased">
      {/* Desktop Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-30 hidden bg-[#071b33] text-white shadow-xl transition-all duration-300 md:flex md:flex-col ${
          sidebarOpen ? "w-64" : "w-[72px]"
        }`}
      >
        <div className="flex h-16 shrink-0 items-center gap-3 border-b border-white/10 px-3">
          <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-red-500 to-red-700">
            <Building2 size={20} />
          </div>
          {sidebarOpen && (
            <div className="min-w-0 flex-1">
              <div className="truncate font-bold leading-tight">ZIEGLER Campus</div>
              <div className="truncate text-[10px] text-slate-400">
                WERK GIENGEN NAVIGATOR
              </div>
            </div>
          )}
          <button
            onClick={() => setSidebarOpen((v) => !v)}
            className="rounded-lg p-2 text-slate-300 hover:bg-white/10"
            aria-label="Sidebar umschalten"
          >
            {sidebarOpen ? <PanelLeftClose size={18} /> : <PanelLeftOpen size={18} />}
          </button>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto p-2">
          <button
            onClick={() => setSelected(null)}
            className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition ${
              !selected
                ? "bg-red-600 text-white shadow"
                : "text-slate-300 hover:bg-white/10"
            }`}
          >
            <Map size={18} className="shrink-0" />
            {sidebarOpen && <span>Lageplan</span>}
          </button>

          <button
            className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm ${
              selected ? "bg-red-600/80 text-white" : "text-slate-400"
            }`}
          >
            <Building2 size={18} className="shrink-0" />
            {sidebarOpen && (
              <span className="truncate">
                {selected ? `Gebäude ${selected}` : "Gebäude"}
              </span>
            )}
          </button>

          {sidebarOpen && selected && (
            <div className="mt-2 space-y-1 border-t border-white/10 pt-2">
              <button
                onClick={addFloor}
                className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-xs text-slate-300 hover:bg-white/10"
              >
                <Plus size={14} /> Etage hinzufügen
              </button>
              <button
                onClick={() => deleteBuilding(selected)}
                className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-xs text-red-300 hover:bg-red-900/40"
              >
                <Trash2 size={14} /> Gebäude löschen
              </button>
            </div>
          )}
        </nav>

        {sidebarOpen && (
          <div className="mx-2 mb-2 rounded-xl border border-white/10 bg-white/5 p-3 text-xs text-slate-300">
            <div className="mb-2 flex items-center justify-between">
              <span>Gebäude</span>
              <b className="text-white">{buildings.length}</b>
            </div>
            <div className="mb-2 flex items-center justify-between">
              <span>Arbeitsplätze</span>
              <b className="text-white">{deskCount}</b>
            </div>
            <div className="flex items-center justify-between">
              <span>Mitarbeiter</span>
              <b className="text-white">{people.length}</b>
            </div>
          </div>
        )}

        <div
          className={`border-t border-white/10 p-3 text-[11px] text-slate-400 ${
            sidebarOpen ? "" : "text-center"
          }`}
        >
          <span className="mr-1.5 inline-block h-2 w-2 rounded-full bg-emerald-400" />
          {sidebarOpen && "Automatisch gespeichert"}
        </div>
      </aside>

      {/* Mobile Top Bar */}
      <header className="sticky top-0 z-40 flex h-14 items-center justify-between border-b bg-white/95 px-3 backdrop-blur md:hidden">
        <button
          onClick={() => setMobileMenuOpen(true)}
          className="rounded-lg p-2 text-slate-700 hover:bg-slate-100"
          aria-label="Menü öffnen"
        >
          <Menu size={22} />
        </button>
        <div className="min-w-0 flex-1 px-2 text-center">
          <div className="truncate text-sm font-bold">
            {selected ? `Gebäude ${selected}` : "ZIEGLER Campus"}
          </div>
          <div className="truncate text-[10px] text-slate-500">Werk Giengen</div>
        </div>
        <button
          onClick={() => setSelected(null)}
          className="rounded-lg p-2 text-slate-700 hover:bg-slate-100"
          aria-label="Zum Lageplan"
        >
          <Home size={20} />
        </button>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/40 md:hidden"
              onClick={() => setMobileMenuOpen(false)}
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 320 }}
              className="fixed inset-y-0 left-0 z-50 flex w-[min(85vw,300px)] flex-col bg-[#071b33] text-white shadow-2xl md:hidden"
            >
              <div className="flex h-14 items-center justify-between border-b border-white/10 px-4">
                <div className="flex items-center gap-2">
                  <div className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-br from-red-500 to-red-700">
                    <Building2 size={18} />
                  </div>
                  <span className="font-bold">ZIEGLER Campus</span>
                </div>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-lg p-2 hover:bg-white/10"
                >
                  <X size={20} />
                </button>
              </div>
              <nav className="flex-1 space-y-1 overflow-y-auto p-3">
                <button
                  onClick={() => {
                    setSelected(null);
                    setMobileMenuOpen(false);
                  }}
                  className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm ${
                    !selected ? "bg-red-600" : "hover:bg-white/10"
                  }`}
                >
                  <Map size={18} /> Lageplan
                </button>
                {selected && (
                  <>
                    <div className="px-3 py-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Gebäude {selected}
                    </div>
                    <button
                      onClick={() => {
                        addFloor();
                        setMobileMenuOpen(false);
                      }}
                      className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm hover:bg-white/10"
                    >
                      <Plus size={18} /> Etage hinzufügen
                    </button>
                  </>
                )}
                <button
                  onClick={() => {
                    addBuilding();
                    setMobileMenuOpen(false);
                  }}
                  className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm hover:bg-white/10"
                >
                  <Building2 size={18} /> Gebäude hinzufügen
                </button>
              </nav>
              <div className="border-t border-white/10 p-4 text-xs text-slate-400">
                <div className="flex justify-between">
                  <span>Gebäude</span>
                  <b className="text-white">{buildings.length}</b>
                </div>
                <div className="mt-1 flex justify-between">
                  <span>Arbeitsplätze</span>
                  <b className="text-white">{deskCount}</b>
                </div>
                <div className="mt-1 flex justify-between">
                  <span>Mitarbeiter</span>
                  <b className="text-white">{people.length}</b>
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main
        className={`min-h-screen transition-all duration-300 ${
          sidebarOpen ? "md:ml-64" : "md:ml-[72px]"
        }`}
      >
        {/* Desktop Header */}
        <header className="sticky top-0 z-20 hidden h-16 items-center justify-between border-b bg-white/90 px-5 backdrop-blur md:flex lg:px-7">
          <div className="min-w-0">
            <h1 className="truncate text-lg font-bold lg:text-xl">
              {selected ? `Gebäude ${selected}` : "Interaktiver Lageplan"}
            </h1>
            <p className="truncate text-xs text-slate-500 lg:text-sm">
              Albert Ziegler GmbH · Werk Giengen
            </p>
          </div>

          <div className="relative ml-4 hidden lg:block">
            <Search className="absolute left-3 top-2.5 text-slate-400" size={17} />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-72 rounded-xl bg-slate-50 pl-9 pr-9 lg:w-80"
              placeholder="Mitarbeiter, E-Mail, Telefon suchen"
            />
            {query && (
              <button
                onClick={() => setQuery("")}
                className="absolute right-3 top-2.5 text-slate-400"
              >
                <X size={17} />
              </button>
            )}
            {query && (
              <Card className="absolute right-0 top-12 z-50 w-96 rounded-xl shadow-2xl">
                <CardContent className="max-h-72 overflow-y-auto p-2">
                  {matches.length ? (
                    matches.map((p, i) => (
                      <button
                        key={i}
                        onClick={() => openBuilding(p.building)}
                        className="block w-full rounded-lg p-3 text-left hover:bg-slate-50"
                      >
                        <b>{p.name || "Ohne Name"}</b>
                        <span className="block text-xs text-slate-500">
                          {p.building} · {p.floor} · {p.desk}
                        </span>
                      </button>
                    ))
                  ) : (
                    <p className="p-3 text-sm text-slate-500">Keine Treffer</p>
                  )}
                </CardContent>
              </Card>
            )}
          </div>
        </header>

        {/* Mobile Search */}
        <div className="border-b bg-white px-3 py-2 md:hidden">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 text-slate-400" size={16} />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="h-10 rounded-xl bg-slate-50 pl-9 pr-9 text-sm"
              placeholder="Mitarbeiter suchen…"
            />
            {query && (
              <button
                onClick={() => setQuery("")}
                className="absolute right-3 top-2.5 text-slate-400"
              >
                <X size={16} />
              </button>
            )}
          </div>
          {query && matches.length > 0 && (
            <div className="mt-2 max-h-48 overflow-y-auto rounded-xl border bg-white shadow-lg">
              {matches.map((p, i) => (
                <button
                  key={i}
                  onClick={() => openBuilding(p.building)}
                  className="block w-full border-b p-3 text-left text-sm last:border-0 active:bg-slate-50"
                >
                  <b>{p.name || "Ohne Name"}</b>
                  <span className="block text-xs text-slate-500">
                    {p.building} · {p.floor} · {p.desk}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="p-3 sm:p-5 lg:p-7">
          <AnimatePresence mode="wait">
            {/* CAMPUS MAP VIEW */}
            {!selected && (
              <motion.div
                key="map"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="space-y-4 sm:space-y-5"
              >
                <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#071b33] via-[#0b3158] to-[#9b111e] p-5 text-white shadow-xl sm:rounded-3xl sm:p-8">
                  <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-red-500/20 blur-3xl sm:h-72 sm:w-72" />
                  <div className="relative grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:items-center lg:gap-8">
                    <div>
                      <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] sm:mb-4 sm:text-xs">
                        <Sparkles size={13} /> DIGITAL WORKPLACE MAP
                      </div>
                      <h2 className="max-w-2xl text-2xl font-black leading-tight sm:text-3xl lg:text-4xl">
                        Arbeitsplätze im Werk Giengen einfach planen.
                      </h2>
                      <p className="mt-3 max-w-xl text-sm leading-6 text-blue-100 sm:mt-4">
                        Gebäude öffnen, Etagen anlegen, Tische frei positionieren und
                        Mitarbeiter schnell finden. Alle Änderungen werden automatisch
                        gespeichert – optimiert für Desktop &amp; Smartphone.
                      </p>
                      <div className="mt-5 flex flex-wrap gap-2 sm:mt-6 sm:gap-3">
                        <Button
                          onClick={() => openBuilding("G1")}
                          className="bg-red-600 text-white hover:bg-red-700"
                        >
                          G1 Einkauf öffnen
                          <ArrowRight size={16} className="ml-2" />
                        </Button>
                        <Button
                          variant="outline"
                          onClick={addBuilding}
                          className="border-white/30 bg-white/10 text-white hover:bg-white/20"
                        >
                          <Plus size={16} className="mr-1.5" />
                          Gebäude hinzufügen
                        </Button>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2 sm:gap-3">
                      {[
                        [buildings.length, "Gebäude", Building2],
                        [deskCount, "Arbeitsplätze", BriefcaseBusiness],
                        [people.length, "Mitarbeiter", Users],
                        [Object.values(data).flat().length, "Etagen", Layers3],
                      ].map(([v, l, I]) => (
                        <div
                          key={l}
                          className="rounded-xl border border-white/15 bg-white/10 p-3 backdrop-blur sm:rounded-2xl sm:p-4"
                        >
                          <I size={18} className="text-red-300" />
                          <div className="mt-2 text-2xl font-black sm:mt-3 sm:text-3xl">
                            {v}
                          </div>
                          <div className="text-[11px] text-blue-100 sm:text-xs">{l}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <Card className="rounded-2xl border-0 shadow-sm">
                    <CardContent className="flex items-center gap-3 p-4 sm:gap-4 sm:p-5">
                      <div className="grid h-10 w-10 place-items-center rounded-xl bg-emerald-50 text-emerald-700">
                        <Activity size={18} />
                      </div>
                      <div>
                        <b className="text-sm">System bereit</b>
                        <p className="text-xs text-slate-500">Lokale Speicherung aktiv</p>
                      </div>
                    </CardContent>
                  </Card>
                  <Card className="rounded-2xl border-0 shadow-sm">
                    <CardContent className="flex items-center gap-3 p-4 sm:gap-4 sm:p-5">
                      <div className="grid h-10 w-10 place-items-center rounded-xl bg-blue-50 text-blue-700">
                        <MousePointer2 size={18} />
                      </div>
                      <div>
                        <b className="text-sm">Interaktive Planung</b>
                        <p className="text-xs text-slate-500">
                          Drag · Zoom · Drehen · Ausrichten
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                  <Card className="rounded-2xl border-0 shadow-sm">
                    <CardContent className="flex items-center gap-3 p-4 sm:gap-4 sm:p-5">
                      <div className="grid h-10 w-10 place-items-center rounded-xl bg-violet-50 text-violet-700">
                        {isMobile ? <Smartphone size={18} /> : <Monitor size={18} />}
                      </div>
                      <div>
                        <b className="text-sm">
                          {isMobile ? "Mobile optimiert" : "Desktop & Loop ready"}
                        </b>
                        <p className="text-xs text-slate-500">
                          Touch &amp; Maus unterstützt
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <Card
                  id="campus-map"
                  className="overflow-hidden rounded-2xl border-0 shadow-sm"
                >
                  <CardHeader className="flex flex-col gap-3 space-y-0 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <CardTitle className="text-base sm:text-lg">
                        Werkplan Giengen
                      </CardTitle>
                      <p className="text-xs text-slate-500 sm:text-sm">
                        Gebäude antippen / anklicken. Zoom mit Pinch oder Strg+Mausrad.
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-9 w-9"
                        onClick={() =>
                          setMapZoom((z) => Math.max(0.35, +(z - 0.1).toFixed(2)))
                        }
                      >
                        <ZoomOut size={16} />
                      </Button>
                      <Button
                        variant="outline"
                        className="h-9 min-w-[4rem] text-xs"
                        onClick={() => {
                          setMapZoom(1);
                          setMapPan({ x: 0, y: 0 });
                        }}
                      >
                        {Math.round(mapZoom * 100)}%
                      </Button>
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-9 w-9"
                        onClick={() =>
                          setMapZoom((z) => Math.min(4, +(z + 0.1).toFixed(2)))
                        }
                      >
                        <ZoomIn size={16} />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="ml-1 h-9"
                        onClick={addBuilding}
                      >
                        <Plus size={15} className="mr-1" />
                        <span className="hidden sm:inline">Gebäude</span>
                      </Button>
                    </div>
                  </CardHeader>

                  <CardContent className="p-3 pt-0 sm:p-5 sm:pt-0">
                    <CameraViewport
                      zoom={mapZoom}
                      setZoom={setMapZoom}
                      pan={mapPan}
                      setPan={setMapPan}
                      className="h-[55vh] min-h-[380px] sm:h-[65vh] sm:min-h-[520px]"
                      contentWidth={1100}
                      contentHeight={742.5}
                    >
                      <div
                        className="relative overflow-hidden rounded-xl border bg-slate-100"
                        style={{
                          width: "1100px",
                          height: "742.5px",
                          backgroundImage:
                            "linear-gradient(#dbe3eb 1px, transparent 1px), linear-gradient(90deg, #dbe3eb 1px, transparent 1px)",
                          backgroundSize: "24px 24px",
                        }}
                      >
                        <div className="absolute left-[3%] top-[6%] rounded-lg bg-white/85 px-3 py-1.5 text-[11px] font-semibold text-slate-500 shadow-sm sm:text-xs">
                          WERK GIENGEN · SCHEMATISCHER LAGEPLAN
                        </div>

                        <div className="absolute inset-0">
                          {buildings.map((b) => {
                            const hasData = (data[b.id] || []).length > 0;
                            return (
                              <button
                                key={b.id}
                                aria-label={`Gebäude ${b.id}`}
                                onClick={() => openBuilding(b.id)}
                                title={`${b.name || b.id}${hasData ? " · Daten vorhanden" : ""}`}
                                className={`group absolute grid place-items-center rounded-md border-2 shadow-sm transition active:scale-[0.98] hover:z-10 hover:scale-[1.03] hover:border-red-600 ${
                                  hasData
                                    ? "border-emerald-600 bg-emerald-100"
                                    : "border-slate-500 bg-white"
                                }`}
                                style={{
                                  left: `${b.x}%`,
                                  top: `${b.y}%`,
                                  width: `${b.w}%`,
                                  height: `${b.h}%`,
                                }}
                              >
                                <span className="rounded bg-[#071b33] px-1.5 py-0.5 text-[10px] font-bold text-white shadow sm:px-2 sm:py-1 sm:text-xs">
                                  {b.id}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </CameraViewport>

                    <div className="mt-3 flex flex-wrap gap-4 text-[11px] text-slate-500 sm:mt-4 sm:text-xs">
                      <span className="flex items-center gap-1.5">
                        <i className="inline-block h-3 w-3 rounded border-2 border-red-600" />
                        Klickbares Gebäude
                      </span>
                      <span className="flex items-center gap-1.5">
                        <i className="inline-block h-3 w-3 rounded border-2 border-emerald-600 bg-emerald-100" />
                        Daten vorhanden
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {/* BUILDING / FLOOR VIEW */}
            {selected && (
              <motion.div
                key={selected}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="space-y-4 sm:space-y-5"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setSelected(null)}
                    className="-ml-2"
                  >
                    <ChevronLeft size={18} className="mr-1" />
                    Zum Lageplan
                  </Button>
                </div>

                <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                  <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-red-600 text-white sm:h-14 sm:w-14">
                    <Building2 size={24} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] font-bold tracking-widest text-red-600 sm:text-xs">
                      GEBÄUDE
                    </p>
                    <h2 className="truncate text-2xl font-bold sm:text-3xl">
                      {selected}
                    </h2>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Button
                      onClick={addFloor}
                      className="bg-red-600 hover:bg-red-700"
                      size={isMobile ? "sm" : "default"}
                    >
                      <Plus size={16} className="mr-1.5" />
                      Etage
                    </Button>
                    <Button
                      variant="outline"
                      size={isMobile ? "sm" : "default"}
                      onClick={() => {
                        const name = prompt(
                          "Gebäude umbenennen:",
                          buildings.find((b) => b.id === selected)?.name || selected
                        );
                        if (name) updateBuilding(selected, { name: name.trim() });
                      }}
                    >
                      <Edit3 size={15} className="mr-1.5" />
                      Name
                    </Button>
                  </div>
                </div>

                <Card className="overflow-hidden rounded-2xl border-0 shadow-sm">
                  <CardContent className="grid min-h-[480px] p-0 lg:min-h-[570px] lg:grid-cols-[240px_1fr]">
                    <aside className="border-b bg-slate-50 p-3 lg:border-b-0 lg:border-r lg:p-4">
                      <div className="mb-2 flex items-center gap-2 px-1 font-bold text-sm">
                        <Layers3 size={16} />
                        Etagen
                      </div>
                      <div className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-x-visible lg:pb-0">
                        {floors.map((f) => (
                          <div
                            key={f.id}
                            className={`flex min-w-[140px] shrink-0 rounded-xl lg:min-w-0 ${
                              floor?.id === f.id ? "bg-white shadow-sm" : "bg-transparent"
                            }`}
                          >
                            <button
                              onClick={() => {
                                setFloorId(f.id);
                                setSelectedDeskIds([]);
                                setFloorZoom(1);
                                setFloorPan({ x: 0, y: 0 });
                              }}
                              className="flex-1 p-2.5 text-left sm:p-3"
                            >
                              <b className="block truncate text-sm">{f.name}</b>
                              <span className="text-xs text-slate-500">
                                {f.desks.length} Tische
                              </span>
                            </button>
                            <div className="flex flex-col justify-center gap-0.5 pr-1">
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-7 w-7"
                                onClick={() => renameFloor(f.id)}
                              >
                                <Edit3 size={13} />
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-7 w-7 text-red-600"
                                onClick={() => deleteFloor(f.id)}
                              >
                                <Trash2 size={13} />
                              </Button>
                            </div>
                          </div>
                        ))}
                        {!floors.length && (
                          <p className="p-2 text-sm text-slate-500">
                            Noch keine Etage angelegt.
                          </p>
                        )}
                      </div>
                    </aside>

                    <div className="p-3 sm:p-5 lg:p-6">
                      {floor ? (
                        <>
                          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                            <div>
                              <p className="text-[10px] font-bold text-red-600 sm:text-xs">
                                {selected}
                              </p>
                              <h3 className="text-xl font-bold sm:text-2xl">
                                {floor.name}
                              </h3>
                            </div>
                            <Button
                              onClick={addDesk}
                              className="bg-red-600 hover:bg-red-700"
                              size={isMobile ? "sm" : "default"}
                            >
                              <Plus size={16} className="mr-1.5" />
                              Tisch
                            </Button>
                          </div>

                          <div className="mb-3 space-y-2 rounded-xl border bg-slate-50 p-2">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <div className="flex items-center gap-2 text-xs text-slate-600 sm:text-sm">
                                <Maximize2 size={14} />
                                <span>
                                  Zoom {Math.round(floorZoom * 100)}% ·{" "}
                                  {selectedDeskIds.length} ausgewählt
                                </span>
                              </div>
                              <div className="flex gap-1">
                                <Button
                                  variant="outline"
                                  size="icon"
                                  className="h-8 w-8"
                                  onClick={() =>
                                    setFloorZoom((z) =>
                                      Math.max(0.35, +(z - 0.1).toFixed(2))
                                    )
                                  }
                                >
                                  <ZoomOut size={15} />
                                </Button>
                                <Button
                                  variant="outline"
                                  className="h-8 min-w-[3.5rem] text-xs"
                                  onClick={() => {
                                    setFloorZoom(1);
                                    setFloorPan({ x: 0, y: 0 });
                                  }}
                                >
                                  100%
                                </Button>
                                <Button
                                  variant="outline"
                                  size="icon"
                                  className="h-8 w-8"
                                  onClick={() =>
                                    setFloorZoom((z) =>
                                      Math.min(4, +(z + 0.1).toFixed(2))
                                    )
                                  }
                                >
                                  <ZoomIn size={15} />
                                </Button>
                              </div>
                            </div>

                            <div className="flex flex-wrap gap-1 border-t pt-2">
                              <Button
                                variant="outline"
                                size="sm"
                                className="h-8 text-xs"
                                onClick={duplicateDesks}
                              >
                                <Copy size={13} className="mr-1" />
                                Kopieren
                              </Button>
                              {[
                                ["left", AlignLeft, "Links"],
                                ["hcenter", AlignCenterHorizontal, "H-Mitte"],
                                ["right", AlignRight, "Rechts"],
                                ["top", AlignStartVertical, "Oben"],
                                ["vcenter", AlignCenterVertical, "V-Mitte"],
                                ["bottom", AlignEndVertical, "Unten"],
                              ].map(([m, I, label]) => (
                                <Button
                                  key={m}
                                  title={label}
                                  variant="outline"
                                  size="icon"
                                  className="h-8 w-8"
                                  onClick={() => alignDesks(m)}
                                >
                                  <I size={14} />
                                </Button>
                              ))}
                              <Button
                                variant="ghost"
                                size="sm"
                                className="h-8 text-xs"
                                onClick={() => setSelectedDeskIds([])}
                              >
                                Auswahl aufheben
                              </Button>
                            </div>
                          </div>

                          <FloorPlan
                            building={buildings.find((b) => b.id === selected)}
                            desks={floor.desks}
                            zoom={floorZoom}
                            setZoom={setFloorZoom}
                            pan={floorPan}
                            setPan={setFloorPan}
                            selectedIds={selectedDeskIds}
                            setSelectedIds={setSelectedDeskIds}
                            onMove={moveDesk}
                            onChange={updateDesk}
                            onDelete={deleteDesk}
                            onEditPerson={openPersonEditor}
                            isMobile={isMobile}
                          />

                          {!floor.desks.length && (
                            <div className="pointer-events-none -mt-64 sm:-mt-72">
                              <Empty text="Fügen Sie den ersten Tisch dieser Etage hinzu." />
                            </div>
                          )}
                        </>
                      ) : (
                        <Empty text="Legen Sie zuerst eine Etage an." />
                      )}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      {/* Person Editor Modal */}
      <AnimatePresence>
        {editingPerson && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[60] bg-black/40"
              onClick={() => setEditingPerson(null)}
            />
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 40 }}
              className="fixed inset-x-3 bottom-3 z-[70] mx-auto max-w-md rounded-2xl bg-white p-5 shadow-2xl sm:inset-auto sm:left-1/2 sm:top-1/2 sm:w-full sm:-translate-x-1/2 sm:-translate-y-1/2 sm:bottom-auto"
            >
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-lg font-bold">Mitarbeiter / Status</h3>
                <button
                  onClick={() => setEditingPerson(null)}
                  className="rounded-lg p-1.5 hover:bg-slate-100"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="space-y-3">
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-500">
                    Name
                  </label>
                  <Input
                    value={editingPerson.person.name}
                    onChange={(e) =>
                      setEditingPerson((p) => ({
                        ...p,
                        person: { ...p.person, name: e.target.value },
                      }))
                    }
                    placeholder="Vor- und Nachname"
                    className="h-11"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-500">
                    E-Mail
                  </label>
                  <Input
                    value={editingPerson.person.email}
                    onChange={(e) =>
                      setEditingPerson((p) => ({
                        ...p,
                        person: { ...p.person, email: e.target.value },
                      }))
                    }
                    placeholder="name@firma.de"
                    type="email"
                    className="h-11"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-500">
                    Telefon / Durchwahl
                  </label>
                  <Input
                    value={editingPerson.person.phone}
                    onChange={(e) =>
                      setEditingPerson((p) => ({
                        ...p,
                        person: { ...p.person, phone: e.target.value },
                      }))
                    }
                    placeholder="z. B. 334"
                    className="h-11"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-500">
                    Status
                  </label>
                  <div className="flex gap-2">
                    {[
                      { id: "free", label: "Frei", color: "bg-emerald-500" },
                      { id: "occupied", label: "Belegt", color: "bg-blue-600" },
                      { id: "reserved", label: "Reserviert", color: "bg-amber-500" },
                    ].map((s) => (
                      <button
                        key={s.id}
                        onClick={() =>
                          setEditingPerson((p) => ({ ...p, status: s.id }))
                        }
                        className={`flex flex-1 items-center justify-center gap-1.5 rounded-xl border-2 py-2.5 text-xs font-medium transition ${
                          editingPerson.status === s.id
                            ? "border-slate-800 bg-slate-50"
                            : "border-transparent bg-slate-100"
                        }`}
                      >
                        <span className={`h-2.5 w-2.5 rounded-full ${s.color}`} />
                        {s.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-5 flex gap-2">
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={() => {
                    updateDesk(editingPerson.deskId, {
                      person: null,
                      status: "free",
                    });
                    setEditingPerson(null);
                    setMessage("Mitarbeiter entfernt");
                  }}
                >
                  Entfernen
                </Button>
                <Button className="flex-1 bg-red-600 hover:bg-red-700" onClick={savePerson}>
                  <Check size={16} className="mr-1.5" />
                  Speichern
                </Button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Toast */}
      <AnimatePresence>
        {message && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="fixed bottom-20 left-3 right-3 z-50 flex items-center gap-2 rounded-xl bg-[#071b33] px-4 py-3 text-sm text-white shadow-2xl sm:bottom-6 sm:left-auto sm:right-6 sm:max-w-sm md:bottom-6"
          >
            <Save size={16} className="shrink-0 text-emerald-400" />
            <span className="flex-1">{message}</span>
            <button onClick={() => setMessage("")} className="ml-1 shrink-0 opacity-70">
              ×
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="h-16 md:hidden" />
    </div>
  );
}

// ---------------------------------------------------------------------------
// CameraViewport – pan + zoom (mouse + touch / pinch friendly)
// ---------------------------------------------------------------------------
function CameraViewport({
  zoom,
  setZoom,
  pan,
  setPan,
  contentWidth,
  contentHeight,
  className = "",
  children,
}) {
  const lastPinchDist = useRef(null);

  const startPan = (e) => {
    const interactive = e.target.closest(
      "button, input, [data-desk], [data-interactive]"
    );
    if (interactive && e.button === 0) return;
    if (e.button !== 0 && e.button !== 1) return;

    e.preventDefault();
    const sx = e.clientX;
    const sy = e.clientY;
    const origin = { ...pan };

    const move = (ev) =>
      setPan({
        x: origin.x + ev.clientX - sx,
        y: origin.y + ev.clientY - sy,
      });
    const stop = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", stop);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", stop);
  };

  const wheel = (e) => {
    e.preventDefault();
    const rect = e.currentTarget.getBoundingClientRect();

    if (e.ctrlKey || e.metaKey) {
      const next = Math.max(
        0.35,
        Math.min(4, +(zoom + (e.deltaY < 0 ? 0.12 : -0.12)).toFixed(2))
      );
      const px = e.clientX - rect.left;
      const py = e.clientY - rect.top;
      const worldX = (px - pan.x) / zoom;
      const worldY = (py - pan.y) / zoom;
      setPan({ x: px - worldX * next, y: py - worldY * next });
      setZoom(next);
    } else {
      setPan((v) => ({ x: v.x - e.deltaX, y: v.y - e.deltaY }));
    }
  };

  const onTouchStart = (e) => {
    if (e.touches.length === 2) {
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      lastPinchDist.current = Math.hypot(dx, dy);
    }
  };

  const onTouchMove = (e) => {
    if (e.touches.length === 2 && lastPinchDist.current != null) {
      e.preventDefault();
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      const dist = Math.hypot(dx, dy);
      const scale = dist / lastPinchDist.current;
      lastPinchDist.current = dist;
      setZoom((z) => Math.max(0.35, Math.min(4, +(z * scale).toFixed(2))));
    }
  };

  const onTouchEnd = () => {
    lastPinchDist.current = null;
  };

  return (
    <div
      onPointerDown={startPan}
      onWheel={wheel}
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
      className={`relative overflow-hidden rounded-2xl border bg-slate-300 cursor-grab active:cursor-grabbing ${className}`}
      style={{ touchAction: "none" }}
    >
      <div className="pointer-events-none absolute bottom-2 left-2 z-40 rounded-lg bg-slate-900/80 px-2.5 py-1.5 text-[10px] text-white shadow sm:bottom-3 sm:left-3 sm:px-3 sm:py-2 sm:text-[11px]">
        Pinch / Strg+Mausrad: Zoom · Ziehen: Verschieben
      </div>
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: contentWidth,
          height: contentHeight,
          transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
          transformOrigin: "0 0",
          transition: "transform 60ms linear",
        }}
      >
        {children}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// FloorPlan
// ---------------------------------------------------------------------------
function FloorPlan({
  building,
  desks,
  zoom,
  setZoom,
  pan,
  setPan,
  selectedIds,
  setSelectedIds,
  onMove,
  onChange,
  onDelete,
  onEditPerson,
  isMobile,
}) {
  const ratio = Math.max(1.15, Math.min(4, building ? building.w / building.h : 1.8));

  const beginDrag = (event, desk) => {
    event.preventDefault();
    event.stopPropagation();
    event.currentTarget.setPointerCapture?.(event.pointerId);

    const area = event.currentTarget.closest("[data-floor-area]");
    const rect = area.getBoundingClientRect();
    const startX = event.clientX;
    const startY = event.clientY;
    const startLeft = desk.x ?? 8;
    const startTop = desk.y ?? 12;
    const turned = Math.abs((desk.rotation || 0) % 180) === 90;
    const footW = turned ? desk.h || 12 : desk.w || 16;
    const footH = turned ? desk.w || 16 : desk.h || 12;

    const move = (e) => {
      const dx = ((e.clientX - startX) / rect.width) * 100;
      const dy = ((e.clientY - startY) / rect.height) * 100;
      onMove(
        desk.id,
        Math.max(0, Math.min(100 - footW, startLeft + dx)),
        Math.max(0, Math.min(100 - footH, startTop + dy))
      );
    };
    const stop = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", stop);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", stop);
  };

  const rotateDesk = (d, direction) => {
    const w = d.w || 16;
    const h = d.h || 12;
    const cx = (d.x ?? 8) + w / 2;
    const cy = (d.y ?? 12) + h / 2;
    const nw = h;
    const nh = w;
    onChange(d.id, {
      w: nw,
      h: nh,
      x: Math.max(0, Math.min(100 - nw, cx - nw / 2)),
      y: Math.max(0, Math.min(100 - nh, cy - nh / 2)),
      rotation: ((d.rotation || 0) + direction * 90 + 360) % 360,
    });
  };

  const resizeDesk = (d, factor) => {
    const w = d.w || 16;
    const h = d.h || 12;
    const cx = (d.x ?? 8) + w / 2;
    const cy = (d.y ?? 12) + h / 2;
    const nw = Math.max(8, Math.min(45, w * factor));
    const nh = Math.max(7, Math.min(40, h * factor));
    onChange(d.id, {
      w: nw,
      h: nh,
      x: Math.max(0, Math.min(100 - nw, cx - nw / 2)),
      y: Math.max(0, Math.min(100 - nh, cy - nh / 2)),
    });
  };

  const beginResize = (event, d) => {
    event.preventDefault();
    event.stopPropagation();
    const area = event.currentTarget.closest("[data-floor-area]");
    const rect = area.getBoundingClientRect();
    const startX = event.clientX;
    const startY = event.clientY;
    const startW = d.w || 16;
    const startH = d.h || 12;

    const move = (e) => {
      const nw = Math.max(
        5,
        Math.min(60, startW + ((e.clientX - startX) / rect.width) * 100)
      );
      const nh = Math.max(
        5,
        Math.min(60, startH + ((e.clientY - startY) / rect.height) * 100)
      );
      onChange(d.id, {
        w: Math.min(nw, 100 - (d.x || 0)),
        h: Math.min(nh, 100 - (d.y || 0)),
      });
    };
    const stop = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", stop);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", stop);
  };

  const statusColor = (status) => {
    if (status === "free") return "border-emerald-600 bg-emerald-50";
    if (status === "reserved") return "border-amber-500 bg-amber-50";
    return "border-blue-700 bg-white";
  };

  return (
    <CameraViewport
      zoom={zoom}
      setZoom={setZoom}
      pan={pan}
      setPan={setPan}
      className="h-[52vh] min-h-[360px] sm:h-[60vh] sm:min-h-[480px] lg:h-[68vh] lg:min-h-[560px]"
      contentWidth={1600}
      contentHeight={1600 / ratio}
    >
      <div
        data-floor-area
        onClick={() => setSelectedIds([])}
        className="relative overflow-hidden rounded-2xl border-4 border-slate-700 bg-slate-100 shadow-inner"
        style={{
          width: "1600px",
          height: `${1600 / ratio}px`,
          backgroundImage:
            "linear-gradient(#d9e0e7 1px, transparent 1px), linear-gradient(90deg, #d9e0e7 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      >
        <div className="absolute left-3 top-3 rounded bg-slate-800 px-2.5 py-1 text-[10px] font-bold text-white sm:text-xs">
          Grundriss · Pinch/Zoom · Tisch ziehen &amp; drehen
        </div>

        {desks.map((d) => {
          const selected = selectedIds.includes(d.id);
          return (
            <motion.div
              key={d.id}
              layout
              data-desk
              onClick={(e) => {
                e.stopPropagation();
                setSelectedIds((ids) =>
                  e.ctrlKey || e.metaKey
                    ? ids.includes(d.id)
                      ? ids.filter((x) => x !== d.id)
                      : [...ids, d.id]
                    : [d.id]
                );
              }}
              className={`absolute z-10 rounded-xl border-2 shadow-lg transition-shadow ${
                selected
                  ? "border-orange-500 ring-4 ring-orange-300/50"
                  : statusColor(d.status || (d.person ? "occupied" : "free"))
              }`}
              style={{
                left: `${d.x ?? 8}%`,
                top: `${d.y ?? 12}%`,
                width: `${d.w || 16}%`,
                height: `${d.h || 12}%`,
                touchAction: "none",
              }}
            >
              <button
                onPointerDown={(e) => beginDrag(e, d)}
                className="flex w-full cursor-move items-center gap-1.5 rounded-t-[10px] bg-slate-800 px-2 py-1.5 text-left text-[10px] font-bold text-white sm:gap-2 sm:px-3 sm:py-2 sm:text-xs"
              >
                <Grip size={12} className="shrink-0 opacity-70" />
                <span className="truncate">{d.name}</span>
                <span className="ml-auto hidden text-[9px] opacity-60 sm:inline">
                  Ziehen
                </span>
              </button>

              <div className="p-1.5 text-[10px] sm:p-2 sm:text-xs">
                {d.person ? (
                  <>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onEditPerson(d);
                      }}
                      className="block w-full truncate text-left font-bold leading-tight"
                    >
                      {d.person.name || "Mitarbeiter"}
                    </button>
                    {!isMobile && (
                      <>
                        <div className="mt-0.5 truncate text-slate-500">
                          {d.person.email}
                        </div>
                        <div className="truncate text-slate-500">
                          Tel. {d.person.phone}
                        </div>
                      </>
                    )}
                  </>
                ) : (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onEditPerson(d);
                    }}
                    className="flex items-center gap-1 text-blue-700"
                  >
                    <Plus size={12} />
                    <span>Mitarbeiter</span>
                  </button>
                )}
              </div>

              {selected && (
                <div className="absolute -top-9 left-0 right-0 flex justify-center gap-0.5">
                  <button
                    title="90° links"
                    onPointerDown={(e) => e.stopPropagation()}
                    onClick={(e) => {
                      e.stopPropagation();
                      rotateDesk(d, -1);
                    }}
                    className="rounded-md bg-slate-800 p-1.5 text-white shadow hover:bg-slate-700"
                  >
                    <RotateCcw size={13} />
                  </button>
                  <button
                    title="90° rechts"
                    onPointerDown={(e) => e.stopPropagation()}
                    onClick={(e) => {
                      e.stopPropagation();
                      rotateDesk(d, 1);
                    }}
                    className="rounded-md bg-slate-800 p-1.5 text-white shadow hover:bg-slate-700"
                  >
                    <RotateCw size={13} />
                  </button>
                  <button
                    title="Umbenennen"
                    onPointerDown={(e) => e.stopPropagation()}
                    onClick={(e) => {
                      e.stopPropagation();
                      const name = prompt("Tischname", d.name);
                      if (name) onChange(d.id, { name });
                    }}
                    className="rounded-md bg-slate-800 p-1.5 text-white shadow hover:bg-slate-700"
                  >
                    <Edit3 size={13} />
                  </button>
                  <button
                    title="Mitarbeiter"
                    onPointerDown={(e) => e.stopPropagation()}
                    onClick={(e) => {
                      e.stopPropagation();
                      onEditPerson(d);
                    }}
                    className="rounded-md bg-blue-600 p-1.5 text-white shadow hover:bg-blue-500"
                  >
                    <UserRound size={13} />
                  </button>
                  <button
                    title="Löschen"
                    onPointerDown={(e) => e.stopPropagation()}
                    onClick={(e) => {
                      e.stopPropagation();
                      onDelete(d.id);
                    }}
                    className="rounded-md bg-red-600 p-1.5 text-white shadow hover:bg-red-500"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              )}

              {selected && (
                <>
                  <div className="absolute bottom-1 right-8 flex gap-0.5 rounded bg-white/90 p-0.5 shadow">
                    <button
                      title="Verkleinern"
                      onClick={(e) => {
                        e.stopPropagation();
                        resizeDesk(d, 0.85);
                      }}
                      className="grid h-6 w-6 place-items-center rounded border text-slate-700"
                    >
                      <ZoomOut size={12} />
                    </button>
                    <button
                      title="Vergrößern"
                      onClick={(e) => {
                        e.stopPropagation();
                        resizeDesk(d, 1.15);
                      }}
                      className="grid h-6 w-6 place-items-center rounded border text-slate-700"
                    >
                      <ZoomIn size={12} />
                    </button>
                  </div>
                  <button
                    title="Frei skalieren"
                    onPointerDown={(e) => beginResize(e, d)}
                    className="absolute -bottom-1.5 -right-1.5 z-30 h-5 w-5 cursor-nwse-resize rounded-sm border-2 border-white bg-orange-500 shadow"
                  />
                </>
              )}
            </motion.div>
          );
        })}
      </div>
    </CameraViewport>
  );
}

// ---------------------------------------------------------------------------
// Empty state
// ---------------------------------------------------------------------------
function Empty({ text }) {
  return (
    <div className="flex min-h-64 flex-col items-center justify-center text-slate-500 sm:min-h-80">
      <MapPin size={40} className="text-slate-300 sm:size-12" />
      <h3 className="mt-3 font-bold text-slate-700 sm:mt-4">Noch keine Daten</h3>
      <p className="mt-1 max-w-xs text-center text-sm">{text}</p>
    </div>
  );
}