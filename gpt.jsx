
import React, { useState, useEffect, useMemo } from "react";

const INITIAL = {
  buildings: [
    {
      id: "G1",
      name: "Administration",
      floors: [{
        id: "G1-1",
        name: "1. Stock / Einkauf",
        seats: [{
          id: "G1-001",
          name: "Desk 01",
          status: "assigned",
          x: 8, y: 12, w: 22, h: 20,
          person: {
            name: "Jianao Li",
            email: "jianao.li@ziegler.de",
            phone: "334",
            department: "Procurement"
          }
        }]
      }]
    },
    { id: "G2", name: "Production", floors: [] },
    { id: "H1", name: "Logistics", floors: [] }
  ]
};

const TEXT = {
  zh: {
    title: "ZIEGLER Workplace OS",
    subtitle: "园区办公空间管理系统",
    buildings: "建筑物",
    floors: "楼层",
    seats: "工位",
    people: "员工",
    addBuilding: "新增建筑",
    addFloor: "新增楼层",
    addSeat: "新增工位",
    search: "搜索员工、工位、邮箱...",
    available: "空闲",
    assigned: "已分配",
    maintenance: "停用",
    name: "名称",
    email: "邮箱",
    phone: "电话",
    department: "部门",
    save: "保存",
    delete: "删除",
    export: "导出数据",
    import: "导入数据",
    empty: "请先创建楼层",
    select: "选择建筑和楼层",
    employee: "员工信息",
    all: "全部",
    cancel: "取消"
  },
  de: {
    title: "ZIEGLER Workplace OS",
    subtitle: "Digitales Arbeitsplatzmanagement",
    buildings: "Gebäude",
    floors: "Etagen",
    seats: "Arbeitsplätze",
    people: "Mitarbeitende",
    addBuilding: "Gebäude hinzufügen",
    addFloor: "Etage hinzufügen",
    addSeat: "Arbeitsplatz hinzufügen",
    search: "Personen, Plätze, E-Mail suchen...",
    available: "Frei",
    assigned: "Belegt",
    maintenance: "Gesperrt",
    name: "Name",
    email: "E-Mail",
    phone: "Telefon",
    department: "Abteilung",
    save: "Speichern",
    delete: "Löschen",
    export: "Daten exportieren",
    import: "Daten importieren",
    empty: "Bitte zuerst eine Etage erstellen",
    select: "Gebäude und Etage auswählen",
    employee: "Mitarbeiterdaten",
    all: "Alle",
    cancel: "Abbrechen"
  },
  en: {
    title: "ZIEGLER Workplace OS",
    subtitle: "Digital Workplace Management",
    buildings: "Buildings",
    floors: "Floors",
    seats: "Workstations",
    people: "Employees",
    addBuilding: "Add building",
    addFloor: "Add floor",
    addSeat: "Add workstation",
    search: "Search people, seats, email...",
    available: "Available",
    assigned: "Assigned",
    maintenance: "Maintenance",
    name: "Name",
    email: "Email",
    phone: "Phone",
    department: "Department",
    save: "Save",
    delete: "Delete",
    export: "Export data",
    import: "Import data",
    empty: "Create a floor first",
    select: "Select a building and floor",
    employee: "Employee information",
    all: "All",
    cancel: "Cancel"
  }
};

const uid = () => Math.random().toString(36).slice(2, 11);

export default function ZieglerWorkplaceOS() {
  const [lang, setLang] = useState("zh");
  const t = TEXT[lang];

  const [data, setData] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem("ziegler-workplace-os")
      ) || INITIAL;
    } catch {
      return INITIAL;
    }
  });

  const [buildingId, setBuildingId] = useState("G1");
  const [floorId, setFloorId] = useState("G1-1");
  const [selected, setSelected] = useState(null);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    localStorage.setItem(
      "ziegler-workplace-os",
      JSON.stringify(data)
    );
  }, [data]);

  const building = data.buildings.find(
    b => b.id === buildingId
  );

  const floor = building?.floors.find(
    f => f.id === floorId
  ) || building?.floors[0];

  const allSeats = data.buildings.flatMap(b =>
    b.floors.flatMap(f =>
      f.seats.map(s => ({
        ...s,
        building: b.id,
        floor: f.name
      }))
    )
  );

  const employees = allSeats.filter(s => s.person);

  const update = fn => {
    setData(old => {
      const next = structuredClone(old);
      fn(next);
      return next;
    });
  };

  const addBuilding = () => {
    const name = prompt(t.addBuilding);
    if (!name) return;

    const id = "B-" + uid();

    update(d => d.buildings.push({
      id,
      name,
      floors: []
    }));

    setBuildingId(id);
    setFloorId("");
    setSelected(null);
  };

  const addFloor = () => {
    if (!building) return;

    const name = prompt(t.floors);
    if (!name) return;

    const id = uid();

    update(d => {
      d.buildings.find(
        b => b.id === buildingId
      ).floors.push({
        id,
        name,
        seats: []
      });
    });

    setFloorId(id);
  };

  const addSeat = () => {
    if (!floor) return;

    const id = uid();

    update(d => {
      const f = d.buildings
        .find(b => b.id === buildingId)
        .floors.find(f => f.id === floor.id);

      f.seats.push({
        id,
        name: "Desk " + (f.seats.length + 1),
        status: "available",
        x: 5 + (f.seats.length % 5) * 18,
        y: 10 + Math.floor(f.seats.length / 5) * 22,
        w: 16,
        h: 18,
        person: null
      });
    });

    setSelected(id);
  };

  const updateSeat = (id, patch) => {
    update(d => {
      const f = d.buildings
        .find(b => b.id === buildingId)
        .floors.find(f => f.id === floor.id);

      const seat = f.seats.find(s => s.id === id);
      Object.assign(seat, patch);
    });
  };

  const deleteSeat = id => {
    if (!confirm(t.delete + "?")) return;

    update(d => {
      const f = d.buildings
        .find(b => b.id === buildingId)
        .floors.find(f => f.id === floor.id);

      f.seats = f.seats.filter(s => s.id !== id);
    });

    setSelected(null);
  };

  const exportData = () => {
    const blob = new Blob(
      [JSON.stringify(data, null, 2)],
      { type: "application/json" }
    );

    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "ziegler-workplace.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  const importData = event => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onload = () => {
      try {
        const result = JSON.parse(reader.result);

        if (!Array.isArray(result.buildings)) {
          throw Error("Invalid");
        }

        setData(result);
        setBuildingId(result.buildings[0]?.id || "");
        setFloorId(
          result.buildings[0]?.floors[0]?.id || ""
        );
        setSelected(null);
      } catch {
        alert("Invalid JSON file");
      }
    };

    reader.readAsText(file);
  };

  const filtered = allSeats.filter(s => {
    const match =
      !query ||
      [
        s.name,
        s.person?.name,
        s.person?.email,
        s.person?.department,
        s.building,
        s.floor
      ].join(" ").toLowerCase().includes(query.toLowerCase());

    return match &&
      (filter === "all" || s.status === filter);
  });

  const card = {
    background: "white",
    border: "1px solid #e3e9f0",
    borderRadius: 14,
    padding: 18,
    marginBottom: 16
  };

  const button = {
    border: 0,
    borderRadius: 9,
    padding: "10px 14px",
    background: "#c91f32",
    color: "white",
    cursor: "pointer",
    fontWeight: 700
  };

  const input = {
    width: "100%",
    padding: 10,
    border: "1px solid #dce3eb",
    borderRadius: 8,
    boxSizing: "border-box"
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "#f3f6fa",
      color: "#152b45",
      fontFamily: "Arial, sans-serif",
      padding: 16
    }}>

      {/* HEADER */}

      <header style={{
        ...card,
        background: "#071b33",
        color: "white",
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 12
      }}>
        <div>
          <h2 style={{ margin: 0 }}>{t.title}</h2>
          <small>{t.subtitle}</small>
        </div>

        <select
          value={lang}
          onChange={e => setLang(e.target.value)}
        >
          <option value="zh">中文</option>
          <option value="de">Deutsch</option>
          <option value="en">English</option>
        </select>
      </header>

      {/* STATISTICS */}

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit,minmax(130px,1fr))",
        gap: 10
      }}>
        {[
          [t.buildings, data.buildings.length],
          [t.floors, data.buildings.reduce(
            (n,b) => n + b.floors.length, 0
          )],
          [t.seats, allSeats.length],
          [t.people, employees.length]
        ].map(([label, value]) => (
          <div key={label} style={card}>
            <small>{label}</small>
            <h2 style={{ marginBottom: 0 }}>{value}</h2>
          </div>
        ))}
      </div>

      {/* BUILDINGS */}

      <section style={card}>
        <h3>{t.buildings}</h3>

        <div style={{
          display: "flex",
          flexWrap: "wrap",
          gap: 8
        }}>
          {data.buildings.map(b => (
            <button
              key={b.id}
              onClick={() => {
                setBuildingId(b.id);
                setFloorId(b.floors[0]?.id || "");
                setSelected(null);
              }}
              style={{
                ...button,
                background:
                  buildingId === b.id
                    ? "#c91f32"
                    : "#173653"
              }}
            >
              {b.id} · {b.name}
            </button>
          ))}

          <button
            onClick={addBuilding}
            style={button}
          >
            + {t.addBuilding}
          </button>
        </div>
      </section>

      {/* FLOORS */}

      <section style={card}>
        <h3>{t.floors}</h3>

        {building?.floors.map(f => (
          <button
            key={f.id}
            onClick={() => {
              setFloorId(f.id);
              setSelected(null);
            }}
            style={{
              ...button,
              margin: 4,
              background:
                floor?.id === f.id
                  ? "#c91f32"
                  : "#173653"
            }}
          >
            {f.name} ({f.seats.length})
          </button>
        ))}

        <button
          onClick={addFloor}
          style={{ ...button, background: "#16845c" }}
        >
          + {t.addFloor}
        </button>
      </section>

      {/* SEARCH */}

      <section style={card}>
        <input
          style={input}
          placeholder={t.search}
          value={query}
          onChange={e => setQuery(e.target.value)}
        />

        <div style={{
          display: "flex",
          flexWrap: "wrap",
          gap: 8,
          marginTop: 10
        }}>
          {["all", "available", "assigned", "maintenance"].map(v => (
            <button
              key={v}
              onClick={() => setFilter(v)}
              style={{
                ...button,
                background: filter === v ? "#c91f32" : "#64748b"
              }}
            >
              {v === "all" ? t.all : t[v]}
            </button>
          ))}
        </div>
      </section>

      {/* FLOOR PLAN */}

      <section style={card}>
        <h3>{building?.id} · {floor?.name || t.empty}</h3>

        <button
          onClick={addSeat}
          style={button}
        >
          + {t.addSeat}
        </button>

        {floor ? (
          <div style={{
            position: "relative",
            marginTop: 15,
            height: "min(65vh,600px)",
            minHeight: 350,
            overflow: "auto",
            backgroundColor: "#f8fafc",
            backgroundImage:
              "linear-gradient(#e2e8f0 1px,transparent 1px),linear-gradient(90deg,#e2e8f0 1px,transparent 1px)",
            backgroundSize: "24px 24px",
            border: "1px solid #dce3eb",
            borderRadius: 12
          }}>
            {floor.seats.filter(s =>
              filtered.some(x => x.id === s.id)
            ).map(s => (
              <button
                key={s.id}
                onClick={() => setSelected(s.id)}
                style={{
                  position: "absolute",
                  left: s.x + "%",
                  top: s.y + "%",
                  width: s.w + "%",
                  height: s.h + "%",
                  borderRadius: 9,
                  border: selected === s.id
                    ? "3px solid #e59b26"
                    : "2px solid #16845c",
                  background: s.status === "maintenance"
                    ? "#fff0d6"
                    : s.status === "assigned"
                    ? "#e5f5ec"
                    : "white",
                  color: "#173653",
                  cursor: "pointer",
                  overflow: "hidden",
                  fontSize: 11
                }}
              >
                <b>{s.name}</b>
                <br/>
                {s.person?.name || t[s.status]}
              </button>
            ))}
          </div>
        ) : (
          <p>{t.empty}</p>
        )}
      </section>

      {/* SEAT EDITOR */}

      {selected && floor && (
        <section style={card}>
          {floor.seats.filter(s => s.id === selected).map(s => (
            <div key={s.id}>
              <h3>{t.employee}: {s.name}</h3>

              <label>{t.name}</label>
              <input
                style={input}
                value={s.person?.name || ""}
                onChange={e => updateSeat(s.id, {
                  person: {
                    name: e.target.value,
                    email: s.person?.email || "",
                    phone: s.person?.phone || "",
                    department: s.person?.department || ""
                  },
                  status: e.target.value ? "assigned" : "available"
                })}
              />

              {["email", "phone", "department"].map(field => (
                <div key={field} style={{ marginTop: 10 }}>
                  <label>{t[field]}</label>
                  <input
                    style={input}
                    value={s.person?.[field] || ""}
                    onChange={e => updateSeat(s.id, {
                      person: {
                        name: s.person?.name || "",
                        email: s.person?.email || "",
                        phone: s.person?.phone || "",
                        department: s.person?.department || "",
                        [field]: e.target.value
                      }
                    })}
                  />
                </div>
              ))}

              <div style={{ marginTop: 12 }}>
                <label>{t.all}</label>
                <select
                  style={input}
                  value={s.status}
                  onChange={e => updateSeat(s.id, {
                    status: e.target.value
                  })}
                >
                  <option value="available">{t.available}</option>
                  <option value="assigned">{t.assigned}</option>
                  <option value="maintenance">{t.maintenance}</option>
                </select>
              </div>

              <div style={{
                display: "flex",
                gap: 10,
                marginTop: 15
              }}>
                <button
                  style={button}
                  onClick={() => setSelected(null)}
                >
                  {t.save}
                </button>

                <button
                  style={{ ...button, background: "#64748b" }}
                  onClick={() => deleteSeat(s.id)}
                >
                  {t.delete}
                </button>
              </div>
            </div>
          ))}
        </section>
      )}

      {/* EMPLOYEE DIRECTORY */}

      <section style={card}>
        <h3>{t.people} · {employees.length}</h3>

        {employees.map(p => (
          <div
            key={p.id}
            style={{
              padding: 10,
              borderTop: "1px solid #e5eaf0",
              fontSize: 13
            }}
          >
            <b>{p.person.name}</b>
            <br/>
            {p.person.email}
            <br/>
            {p.building} · {p.floor} · {p.name}
          </div>
        ))}
      </section>

      {/* DATA MANAGEMENT */}

      <section style={card}>
        <h3>Data Management</h3>

        <button onClick={exportData} style={button}>
          ↓ {t.export}
        </button>

        <label style={{
          ...button,
          display: "inline-block",
          marginLeft: 8
        }}>
          ↑ {t.import}
          <input
            type="file"
            accept=".json,application/json"
            onChange={importData}
            style={{ display: "none" }}
          />
        </label>
      </section>

      <footer style={{
        textAlign: "center",
        color: "#8995a5",
        padding: 15,
        fontSize: 11
      }}>
        ALBERT ZIEGLER GMBH · WORKPLACE OS 3.0
      </footer>

    </div>
  );
}
