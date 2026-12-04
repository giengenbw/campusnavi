import React, { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Building2, ChevronLeft, Layers3, Plus, Trash2, UserRound,
  Mail, Phone, MapPin, Search, X, LayoutDashboard, Users,
  Save, Map, BriefcaseBusiness, Move, PanelLeftClose, PanelLeftOpen, ZoomIn, ZoomOut, Maximize2, RotateCcw, RotateCw, Grip, Copy, AlignLeft, AlignCenterHorizontal, AlignRight, AlignStartVertical, AlignCenterVertical, AlignEndVertical, Grid3X3, Sparkles, ArrowRight, Activity, DoorOpen, MousePointer2
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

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

const INITIAL_DATA = {
  G1:[{id:"floor-g1-1",name:"1. Stock / Einkauf",desks:[
    {id:"desk-demo",name:"Desk 01",x:8,y:12,w:18,h:14,rotation:0,person:{name:"Jianao Li",email:"jianao.li@ziegler.de",phone:"334"}}
  ]}]
};
const uid=()=>crypto.randomUUID?.()||Math.random().toString(36).slice(2);

export default function ZieglerCampusNavigator(){
  const [data,setData]=useState(()=>{try{return JSON.parse(localStorage.getItem("ziegler-campus"))||INITIAL_DATA}catch{return INITIAL_DATA}});
  const [selected,setSelected]=useState(null);
  const [floorId,setFloorId]=useState(null);
  const [query,setQuery]=useState("");
  const [message,setMessage]=useState("");
  const [sidebarOpen,setSidebarOpen]=useState(true);
  const [floorZoom,setFloorZoom]=useState(1);
  const [mapZoom,setMapZoom]=useState(1);
  const [mapPan,setMapPan]=useState({x:0,y:0});
  const [floorPan,setFloorPan]=useState({x:0,y:0});
  const [selectedDeskIds,setSelectedDeskIds]=useState([]);

  useEffect(()=>localStorage.setItem("ziegler-campus",JSON.stringify(data)),[data]);
  const floors=selected?(data[selected]||[]):[];
  const floor=floors.find(f=>f.id===floorId)||floors[0];
  const people=useMemo(()=>Object.entries(data).flatMap(([building,fs])=>fs.flatMap(f=>f.desks.filter(d=>d.person).map(d=>({...d.person,building,floor:f.name,desk:d.name})))),[data]);
  const matches=useMemo(()=>query.trim()?people.filter(p=>Object.values(p).join(" ").toLowerCase().includes(query.toLowerCase())):[],[people,query]);
  const deskCount=useMemo(()=>Object.values(data).flat().reduce((sum,f)=>sum+f.desks.length,0),[data]);

  const openBuilding=id=>{setSelected(id);setFloorId((data[id]||[])[0]?.id||null);setQuery("");setFloorZoom(1);setFloorPan({x:0,y:0});setSelectedDeskIds([])};
  const addFloor=()=>{const name=prompt("Name der Etage, z. B. Erdgeschoss");if(!name)return;const next={id:uid(),name,desks:[]};setData(d=>({...d,[selected]:[...(d[selected]||[]),next]}));setFloorId(next.id);setMessage("Etage hinzugefügt")};
  const deleteFloor=id=>{if(!confirm("Etage inklusive aller Tische und Mitarbeiter löschen?"))return;setData(d=>({...d,[selected]:(d[selected]||[]).filter(f=>f.id!==id)}));setFloorId(null)};
  const addDesk=()=>{if(!floor)return;const desk={id:uid(),name:`Desk ${String(floor.desks.length+1).padStart(2,"0")}`,x:8+(floor.desks.length%4)*21,y:10+Math.floor(floor.desks.length/4)*20,w:18,h:14,rotation:0,person:null};setData(d=>({...d,[selected]:d[selected].map(f=>f.id===floor.id?{...f,desks:[...f.desks,desk]}:f)}))};
  const updateDesk=(deskId,patch)=>setData(d=>({...d,[selected]:d[selected].map(f=>f.id===floor.id?{...f,desks:f.desks.map(x=>x.id===deskId?{...x,...patch}:x)}:f)}));
  const deleteDesk=id=>{if(!confirm("Tisch löschen?"))return;setData(d=>({...d,[selected]:d[selected].map(f=>f.id===floor.id?{...f,desks:f.desks.filter(x=>x.id!==id)}:f)}))};
  const moveDesk=(deskId,x,y)=>updateDesk(deskId,{x,y});
  const duplicateDesks=()=>{if(!floor||!selectedDeskIds.length)return setMessage("Bitte zuerst einen oder mehrere Tische auswählen");const copies=floor.desks.filter(d=>selectedDeskIds.includes(d.id)).map(d=>({...d,id:uid(),name:`${d.name} Kopie`,x:Math.min(100-(d.w||18),(d.x||0)+3),y:Math.min(100-(d.h||14),(d.y||0)+3),person:d.person?{...d.person}:null}));setData(data=>({...data,[selected]:data[selected].map(f=>f.id===floor.id?{...f,desks:[...f.desks,...copies]}:f)}));setSelectedDeskIds(copies.map(d=>d.id));setMessage(`${copies.length} Tisch(e) kopiert`)};
  const alignDesks=mode=>{if(!floor||selectedDeskIds.length<2)return setMessage("Für die Ausrichtung mindestens zwei Tische auswählen");const chosen=floor.desks.filter(d=>selectedDeskIds.includes(d.id));const left=Math.min(...chosen.map(d=>d.x||0)),right=Math.max(...chosen.map(d=>(d.x||0)+(d.w||18))),top=Math.min(...chosen.map(d=>d.y||0)),bottom=Math.max(...chosen.map(d=>(d.y||0)+(d.h||14))),cx=(left+right)/2,cy=(top+bottom)/2;setData(data=>({...data,[selected]:data[selected].map(f=>f.id===floor.id?{...f,desks:f.desks.map(d=>!selectedDeskIds.includes(d.id)?d:{...d,x:mode==="left"?left:mode==="hcenter"?cx-(d.w||18)/2:mode==="right"?right-(d.w||18):d.x,y:mode==="top"?top:mode==="vcenter"?cy-(d.h||14)/2:mode==="bottom"?bottom-(d.h||14):d.y})}:f)}));setMessage("Tische ausgerichtet")};

  return <div className="min-h-screen bg-[#f4f7fb] text-slate-900">
    <aside className={`fixed inset-y-0 left-0 z-30 bg-[#071b33] text-white shadow-xl transition-all duration-300 ${sidebarOpen?"w-64":"w-20"}`}>
      <div className="flex h-20 items-center gap-3 border-b border-white/10 px-4">
        <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-red-500 to-red-700"><Building2 size={22}/></div>
        {sidebarOpen&&<div><div className="font-bold">ZIEGLER Campus</div><div className="text-[11px] text-slate-400">WERK GIENGEN NAVIGATOR</div></div>}<button onClick={()=>setSidebarOpen(v=>!v)} className="ml-auto rounded-lg p-2 text-slate-300 hover:bg-white/10">{sidebarOpen?<PanelLeftClose size={18}/>:<PanelLeftOpen size={18}/>}</button>
      </div>
      <nav className="space-y-1 p-3">
        <button onClick={()=>setSelected(null)} className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm ${!selected?"bg-red-600 text-white shadow":"text-slate-300 hover:bg-white/10"}`}><Map size={18}/>{sidebarOpen&&<span>Lageplan</span>}</button>
        <button className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm ${selected?"bg-red-600 text-white shadow":"text-slate-300"}`}><Building2 size={18}/>{sidebarOpen&&<span>{selected?`Gebäude ${selected}`:"Gebäude"}</span>}</button>
      </nav>
      {sidebarOpen&&<div className="mx-3 mt-4 rounded-xl border border-white/10 bg-white/5 p-4 text-xs text-slate-300">
        <div className="mb-3 flex items-center justify-between"><span>Gebäude</span><b className="text-white">{BUILDINGS.length}</b></div>
        <div className="mb-3 flex items-center justify-between"><span>Arbeitsplätze</span><b className="text-white">{deskCount}</b></div>
        <div className="flex items-center justify-between"><span>Mitarbeiter</span><b className="text-white">{people.length}</b></div>
      </div>}
      <div className={`absolute bottom-0 w-full border-t border-white/10 p-4 text-xs text-slate-400 ${sidebarOpen?"":"text-center"}`}><span className="mr-2 inline-block h-2 w-2 rounded-full bg-emerald-400"/>{sidebarOpen&&"Automatisch gespeichert"}</div>
    </aside>

    <main className={`min-h-screen transition-all duration-300 ${sidebarOpen?"ml-64":"ml-20"}`}>
      <header className="sticky top-0 z-20 flex h-20 items-center justify-between border-b bg-white/90 px-7 backdrop-blur">
        <div><h1 className="text-xl font-bold">{selected?`Gebäude ${selected}`:"Interaktiver Lageplan"}</h1><p className="text-sm text-slate-500">Albert Ziegler GmbH · Werk Giengen</p></div>
        <div className="relative hidden lg:block">
          <Search className="absolute left-3 top-2.5 text-slate-400" size={17}/>
          <Input value={query} onChange={e=>setQuery(e.target.value)} className="w-80 rounded-xl bg-slate-50 pl-9 pr-9" placeholder="Mitarbeiter, E-Mail, Telefon suchen"/>
          {query&&<button onClick={()=>setQuery("")} className="absolute right-3 top-2.5 text-slate-400"><X size={17}/></button>}
          {query&&<Card className="absolute right-0 top-12 z-50 w-96 rounded-xl shadow-2xl"><CardContent className="p-2">{matches.length?matches.map((p,i)=><button key={i} onClick={()=>openBuilding(p.building)} className="block w-full rounded-lg p-3 text-left hover:bg-slate-50"><b>{p.name||"Ohne Name"}</b><span className="block text-xs text-slate-500">{p.building} · {p.floor} · {p.desk}</span></button>):<p className="p-3 text-sm text-slate-500">Keine Treffer</p>}</CardContent></Card>}
        </div>
      </header>

      <div className="p-7"><AnimatePresence mode="wait">
        {!selected&&<motion.div key="map" initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} exit={{opacity:0}} className="space-y-5">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#071b33] via-[#0b3158] to-[#9b111e] p-8 text-white shadow-xl"><div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-red-500/20 blur-3xl"/><div className="relative grid grid-cols-[1.4fr_1fr] items-center gap-8"><div><div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs"><Sparkles size={14}/>DIGITAL WORKPLACE MAP</div><h2 className="max-w-2xl text-4xl font-black leading-tight">Arbeitsplätze im Werk Giengen einfach planen.</h2><p className="mt-4 max-w-xl text-sm leading-6 text-blue-100">Gebäude öffnen, Etagen anlegen, Tische frei positionieren und Mitarbeiter schnell finden. Alle Änderungen werden automatisch gespeichert.</p><div className="mt-6 flex gap-3"><Button onClick={()=>openBuilding("G1")} className="bg-red-600 text-white hover:bg-red-700">G1 Einkauf öffnen<ArrowRight size={17} className="ml-2"/></Button><Button variant="outline" onClick={()=>document.getElementById("campus-map")?.scrollIntoView({behavior:"smooth"})} className="border-white/30 bg-white/10 text-white hover:bg-white/20">Lageplan anzeigen</Button></div></div><div className="grid grid-cols-2 gap-3">{[[BUILDINGS.length,"Gebäude",Building2],[deskCount,"Arbeitsplätze",BriefcaseBusiness],[people.length,"Mitarbeiter",Users],[Object.values(data).flat().length,"Etagen",Layers3]].map(([v,l,I])=><div key={l} className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur"><I size={20} className="text-red-300"/><div className="mt-3 text-3xl font-black">{v}</div><div className="text-xs text-blue-100">{l}</div></div>)}</div></div></div>
          <div className="grid grid-cols-3 gap-4"><Card className="rounded-2xl border-0 shadow-sm"><CardContent className="flex items-center gap-4 p-5"><div className="grid h-11 w-11 place-items-center rounded-xl bg-emerald-50 text-emerald-700"><Activity/></div><div><b>System bereit</b><p className="text-xs text-slate-500">Lokale Speicherung aktiv</p></div></CardContent></Card><Card className="rounded-2xl border-0 shadow-sm"><CardContent className="flex items-center gap-4 p-5"><div className="grid h-11 w-11 place-items-center rounded-xl bg-blue-50 text-blue-700"><MousePointer2/></div><div><b>Interaktive Planung</b><p className="text-xs text-slate-500">Drag, Zoom, Drehen & Ausrichten</p></div></CardContent></Card><Card className="rounded-2xl border-0 shadow-sm"><CardContent className="flex items-center gap-4 p-5"><div className="grid h-11 w-11 place-items-center rounded-xl bg-violet-50 text-violet-700"><DoorOpen/></div><div><b>{Object.keys(data).length} aktive Gebäude</b><p className="text-xs text-slate-500">Mit gepflegten Daten</p></div></CardContent></Card></div>
          <Card id="campus-map" className="overflow-hidden rounded-2xl border-0 shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between"><div><CardTitle>Werkplan Giengen</CardTitle><p className="text-sm text-slate-500">Gebäude anklicken. Mit Mausrad oder den Tasten den Gesamtplan wirklich zoomen.</p></div><div className="flex items-center gap-2"><Button variant="outline" size="icon" onClick={()=>setMapZoom(z=>Math.max(.35,+(z-.1).toFixed(2)))}><ZoomOut size={17}/></Button><Button variant="outline" onClick={()=>{setMapZoom(1);setMapPan({x:0,y:0})}}>{Math.round(mapZoom*100)}%</Button><Button variant="outline" size="icon" onClick={()=>setMapZoom(z=>Math.min(4,+(z+.1).toFixed(2)))}><ZoomIn size={17}/></Button></div></CardHeader>
            <CardContent className="p-5 pt-0"><CameraViewport zoom={mapZoom} setZoom={setMapZoom} pan={mapPan} setPan={setMapPan} className="h-[65vh] min-h-[520px]" contentWidth={1100} contentHeight={742.5}><div className="relative overflow-hidden rounded-xl border bg-slate-100" style={{width:"1100px",height:"742.5px",backgroundImage:"linear-gradient(#dbe3eb 1px, transparent 1px), linear-gradient(90deg, #dbe3eb 1px, transparent 1px)",backgroundSize:"24px 24px"}}>
              <div className="absolute left-[3%] top-[8%] rounded-lg bg-white/80 px-3 py-2 text-xs font-semibold text-slate-500 shadow-sm">WERK GIENGEN · SCHEMATISCHER LAGEPLAN</div>
              <div className="absolute inset-0">{BUILDINGS.map(b=><button key={b.id} aria-label={`Gebäude ${b.id}`} onClick={()=>openBuilding(b.id)} title={`Gebäude ${b.id}`} className={`group absolute grid place-items-center rounded-md border-2 shadow-sm transition hover:z-10 hover:scale-[1.03] hover:border-red-700 ${data[b.id]?.length?"border-emerald-700 bg-emerald-100":"border-slate-500 bg-white"}`} style={{left:`${b.x}%`,top:`${b.y}%`,width:`${b.w}%`,height:`${b.h}%`}}><span className="rounded bg-[#071b33] px-2 py-1 text-xs font-bold text-white shadow">{b.id}</span></button>)}</div>
            </div></CameraViewport><div className="mt-4 flex gap-6 text-xs text-slate-500"><span><i className="mr-2 inline-block h-3 w-3 rounded border-2 border-red-600"/>Klickbares Gebäude</span><span><i className="mr-2 inline-block h-3 w-3 rounded border-2 border-emerald-600 bg-emerald-100"/>Daten vorhanden</span></div></CardContent>
          </Card>
        </motion.div>}

        {selected&&<motion.div key={selected} initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} exit={{opacity:0}} className="space-y-5">
          <Button variant="ghost" onClick={()=>setSelected(null)}><ChevronLeft size={18} className="mr-2"/>Zum Lageplan</Button>
          <div className="flex items-center gap-4"><div className="grid h-14 w-14 place-items-center rounded-2xl bg-red-600 text-white"><Building2 size={28}/></div><div><p className="text-xs font-bold tracking-widest text-red-600">GEBÄUDE</p><h2 className="text-3xl font-bold">{selected}</h2></div><Button onClick={addFloor} className="ml-auto bg-red-600 hover:bg-red-700"><Plus size={17} className="mr-2"/>Etage hinzufügen</Button></div>
          <Card className="overflow-hidden rounded-2xl border-0 shadow-sm"><CardContent className="grid min-h-[570px] grid-cols-[260px_1fr] p-0">
            <aside className="border-r bg-slate-50 p-4"><div className="mb-3 flex items-center gap-2 px-2 font-bold"><Layers3 size={18}/>Etagen</div>{floors.map(f=><div key={f.id} className={`mb-1 flex rounded-xl ${floor?.id===f.id?"bg-white shadow-sm":""}`}><button onClick={()=>setFloorId(f.id)} className="flex-1 p-3 text-left"><b className="block text-sm">{f.name}</b><span className="text-xs text-slate-500">{f.desks.length} Tische</span></button><Button variant="ghost" size="icon" onClick={()=>deleteFloor(f.id)} className="m-1 text-red-600"><Trash2 size={15}/></Button></div>)}{!floors.length&&<p className="p-2 text-sm text-slate-500">Noch keine Etage angelegt.</p>}</aside>
            <div className="p-6">{floor?<><div className="mb-5 flex items-center justify-between"><div><p className="text-xs font-bold text-red-600">{selected}</p><h3 className="text-2xl font-bold">{floor.name}</h3></div><Button onClick={addDesk} className="bg-red-600 hover:bg-red-700"><Plus size={17} className="mr-2"/>Tisch hinzufügen</Button></div><div className="mb-3 space-y-2 rounded-xl border bg-slate-50 p-2"><div className="flex flex-wrap items-center justify-between gap-2"><div className="flex items-center gap-2 text-sm text-slate-600"><Maximize2 size={16}/>Großer Etagenplan · Zoom {Math.round(floorZoom*100)}% · {selectedDeskIds.length} ausgewählt</div><div className="flex gap-2"><Button variant="outline" size="icon" onClick={()=>setFloorZoom(z=>Math.max(.35,+(z-.1).toFixed(2)))}><ZoomOut size={17}/></Button><Button variant="outline" onClick={()=>{setFloorZoom(1);setFloorPan({x:0,y:0})}}>100%</Button><Button variant="outline" size="icon" onClick={()=>setFloorZoom(z=>Math.min(4,+(z+.1).toFixed(2)))}><ZoomIn size={17}/></Button></div></div><div className="flex flex-wrap gap-1 border-t pt-2"><Button variant="outline" size="sm" onClick={duplicateDesks}><Copy size={15} className="mr-1"/>Kopieren</Button>{[["left",AlignLeft,"Links"],["hcenter",AlignCenterHorizontal,"Horizontal mittig"],["right",AlignRight,"Rechts"],["top",AlignStartVertical,"Oben"],["vcenter",AlignCenterVertical,"Vertikal mittig"],["bottom",AlignEndVertical,"Unten"]].map(([m,I,label])=><Button key={m} title={label} variant="outline" size="icon" onClick={()=>alignDesks(m)}><I size={15}/></Button>)}<Button variant="ghost" size="sm" onClick={()=>setSelectedDeskIds([])}>Auswahl aufheben</Button></div></div><FloorPlan building={BUILDINGS.find(b=>b.id===selected)} desks={floor.desks} zoom={floorZoom} setZoom={setFloorZoom} pan={floorPan} setPan={setFloorPan} selectedIds={selectedDeskIds} setSelectedIds={setSelectedDeskIds} onMove={moveDesk} onChange={updateDesk} onDelete={deleteDesk}/>{!floor.desks.length&&<div className="pointer-events-none -mt-72"><Empty text="Fügen Sie den ersten Tisch dieser Etage hinzu."/></div>}</>:<Empty text="Legen Sie zuerst eine Etage an."/>}</div>
          </CardContent></Card>
        </motion.div>}
      </AnimatePresence></div>
    </main>

    <AnimatePresence>{message&&<motion.div initial={{opacity:0,y:15}} animate={{opacity:1,y:0}} exit={{opacity:0}} className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-xl bg-[#071b33] px-4 py-3 text-sm text-white shadow-2xl"><Save size={17} className="text-emerald-400"/>{message}<button onClick={()=>setMessage("")} className="ml-2">×</button></motion.div>}</AnimatePresence>
  </div>
}

function CameraViewport({zoom,setZoom,pan,setPan,contentWidth,contentHeight,className="",children}){
  const startPan=(e)=>{
    const interactive=e.target.closest("button,input,[data-floor-area] .absolute");
    if(interactive&&e.button===0)return;
    if(e.button!==0&&e.button!==1)return;
    e.preventDefault();
    const sx=e.clientX,sy=e.clientY,origin={...pan};
    const move=ev=>setPan({x:origin.x+ev.clientX-sx,y:origin.y+ev.clientY-sy});
    const stop=()=>{window.removeEventListener("pointermove",move);window.removeEventListener("pointerup",stop)};
    window.addEventListener("pointermove",move);window.addEventListener("pointerup",stop);
  };
  const wheel=e=>{
    e.preventDefault();
    const rect=e.currentTarget.getBoundingClientRect();
    if(e.ctrlKey||e.metaKey){
      const next=Math.max(.35,Math.min(4,+(zoom+(e.deltaY<0?.12:-.12)).toFixed(2)));
      const px=e.clientX-rect.left,py=e.clientY-rect.top,worldX=(px-pan.x)/zoom,worldY=(py-pan.y)/zoom;
      setPan({x:px-worldX*next,y:py-worldY*next});setZoom(next);
    }else setPan(v=>({x:v.x-e.deltaX,y:v.y-e.deltaY}));
  };
  return <div onPointerDown={startPan} onWheel={wheel} className={`relative overflow-hidden rounded-2xl border bg-slate-300 cursor-grab active:cursor-grabbing ${className}`} style={{touchAction:"none"}}>
    <div className="absolute left-3 bottom-3 z-40 rounded-lg bg-slate-900/80 px-3 py-2 text-[11px] text-white shadow">Strg + Mausrad: Zoom · Mausrad: Verschieben · Rahmen bleibt fest</div>
    <div style={{position:"absolute",left:0,top:0,width:contentWidth,height:contentHeight,transform:`translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,transformOrigin:"0 0",transition:"transform 80ms linear"}}>{children}</div>
  </div>
}

function FloorPlan({building,desks,zoom,setZoom,pan,setPan,selectedIds,setSelectedIds,onMove,onChange,onDelete}){
  const ratio=Math.max(1.15,Math.min(4,building?building.w/building.h:1.8));
  const beginDrag=(event,desk)=>{
    event.preventDefault();event.currentTarget.setPointerCapture?.(event.pointerId);
    const area=event.currentTarget.closest("[data-floor-area]");
    const rect=area.getBoundingClientRect();
    const startX=event.clientX,startY=event.clientY,startLeft=desk.x??8,startTop=desk.y??12;
    const turned=Math.abs((desk.rotation||0)%180)===90,footW=turned?(desk.h||14):(desk.w||18),footH=turned?(desk.w||18):(desk.h||14);
    const move=e=>{const dx=(e.clientX-startX)/rect.width*100,dy=(e.clientY-startY)/rect.height*100;onMove(desk.id,Math.max(0,Math.min(100-footW,startLeft+dx)),Math.max(0,Math.min(100-footH,startTop+dy)))};
    const stop=()=>{window.removeEventListener("pointermove",move);window.removeEventListener("pointerup",stop)};
    window.addEventListener("pointermove",move);window.addEventListener("pointerup",stop);
  };
  const rotateDesk=(d,direction)=>{const w=d.w||18,h=d.h||14,cx=(d.x??8)+w/2,cy=(d.y??12)+h/2,nw=h,nh=w;onChange(d.id,{w:nw,h:nh,x:Math.max(0,Math.min(100-nw,cx-nw/2)),y:Math.max(0,Math.min(100-nh,cy-nh/2)),rotation:((d.rotation||0)+direction*90+360)%360})};
  const resizeDesk=(d,factor)=>{const w=d.w||18,h=d.h||14,cx=(d.x??8)+w/2,cy=(d.y??12)+h/2,nw=Math.max(8,Math.min(45,w*factor)),nh=Math.max(7,Math.min(40,h*factor));onChange(d.id,{w:nw,h:nh,x:Math.max(0,Math.min(100-nw,cx-nw/2)),y:Math.max(0,Math.min(100-nh,cy-nh/2))})};
  const beginResize=(event,d)=>{event.preventDefault();event.stopPropagation();const area=event.currentTarget.closest("[data-floor-area]"),rect=area.getBoundingClientRect(),startX=event.clientX,startY=event.clientY,startW=d.w||18,startH=d.h||14;const move=e=>{const nw=Math.max(5,Math.min(60,startW+(e.clientX-startX)/rect.width*100)),nh=Math.max(5,Math.min(60,startH+(e.clientY-startY)/rect.height*100));onChange(d.id,{w:Math.min(nw,100-(d.x||0)),h:Math.min(nh,100-(d.y||0))})};const stop=()=>{window.removeEventListener("pointermove",move);window.removeEventListener("pointerup",stop)};window.addEventListener("pointermove",move);window.addEventListener("pointerup",stop)};
  return <CameraViewport zoom={zoom} setZoom={setZoom} pan={pan} setPan={setPan} className="h-[68vh] min-h-[620px]" contentWidth={1600} contentHeight={1600/ratio}>
  <div data-floor-area onClick={()=>setSelectedIds([])} className="relative overflow-hidden rounded-2xl border-4 border-slate-700 bg-slate-100 shadow-inner" style={{width:"1600px",height:`${1600/ratio}px`,backgroundImage:"linear-gradient(#d9e0e7 1px, transparent 1px), linear-gradient(90deg, #d9e0e7 1px, transparent 1px)",backgroundSize:"28px 28px"}}>
    <div className="absolute left-3 top-3 rounded bg-slate-800 px-3 py-1 text-xs font-bold text-white">Grundriss proportional · echtes Zoomen · Tischgröße und 90°-Ausrichtung einstellbar</div>
    {desks.map(d=><motion.div key={d.id} layout onClick={e=>{e.stopPropagation();setSelectedIds(ids=>e.ctrlKey||e.metaKey?(ids.includes(d.id)?ids.filter(x=>x!==d.id):[...ids,d.id]):[d.id])}} className={`absolute z-10 rounded-xl border-2 bg-white shadow-lg transition-shadow ${selectedIds.includes(d.id)?"border-orange-500 ring-4 ring-orange-300/60":"border-blue-700"}`} style={{left:`${d.x??8}%`,top:`${d.y??12}%`,width:`${d.w||18}%`,height:`${d.h||14}%`,touchAction:"none"}}>
      <button onPointerDown={e=>beginDrag(e,d)} className="flex w-full cursor-move items-center gap-2 rounded-t-lg bg-blue-700 px-3 py-2 text-left text-xs font-bold text-white"><Grip size={14}/><span className="truncate">{d.name}</span><span className="ml-auto text-[10px] opacity-70">Ziehen</span></button>
      <div className="p-2 text-xs">{d.person?<><button onClick={()=>{const name=prompt("Name",d.person.name);if(name!==null)onChange(d.id,{person:{...d.person,name}})}} className="block w-full truncate text-left font-bold">{d.person.name||"Mitarbeiter"}</button><div className="mt-1 truncate text-slate-500">{d.person.email}</div><div className="truncate text-slate-500">Tel. {d.person.phone}</div></>:<button onClick={()=>onChange(d.id,{person:{name:"",email:"",phone:""}})} className="flex items-center gap-1 text-blue-700"><Plus size={13}/>Mitarbeiter</button>}</div>
      <div className="absolute right-1 top-1 flex"><button title="90° nach links drehen" onPointerDown={e=>e.stopPropagation()} onClick={()=>rotateDesk(d,-1)} className="rounded p-1 text-white hover:bg-white/20"><RotateCcw size={13}/></button><button title="90° nach rechts drehen" onPointerDown={e=>e.stopPropagation()} onClick={()=>rotateDesk(d,1)} className="rounded p-1 text-white hover:bg-white/20"><RotateCw size={13}/></button><button title="Tisch umbenennen" onPointerDown={e=>e.stopPropagation()} onClick={()=>{const name=prompt("Tischname",d.name);if(name)onChange(d.id,{name})}} className="rounded p-1 text-white hover:bg-white/20"><Save size={13}/></button><button title="Tisch löschen" onPointerDown={e=>e.stopPropagation()} onClick={()=>onDelete(d.id)} className="rounded p-1 text-white hover:bg-red-800"><Trash2 size={13}/></button></div>
      <div className="absolute bottom-1 right-1 flex gap-1 rounded bg-white/90 p-1 shadow"><button title="Tisch 20% verkleinern" onClick={()=>resizeDesk(d,.8)} className="grid h-6 w-6 place-items-center rounded border text-slate-700 hover:bg-slate-100"><ZoomOut size={13}/></button><button title="Tisch 20% vergrößern" onClick={()=>resizeDesk(d,1.2)} className="grid h-6 w-6 place-items-center rounded border text-slate-700 hover:bg-slate-100"><ZoomIn size={13}/></button></div><button title="Ziehen zum freien Vergrößern/Verkleinern" onPointerDown={e=>beginResize(e,d)} className="absolute -bottom-1 -right-1 z-30 h-5 w-5 cursor-nwse-resize rounded-sm border-2 border-white bg-orange-500 shadow"/>
    </motion.div>)}
  </div></CameraViewport>
}

function Empty({text}){return <div className="flex min-h-80 flex-col items-center justify-center text-slate-500"><MapPin size={48} className="text-slate-300"/><h3 className="mt-4 font-bold text-slate-700">Noch keine Daten</h3><p className="mt-1 text-sm">{text}</p></div>}
