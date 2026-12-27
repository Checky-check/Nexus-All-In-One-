"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Activity, AlarmClock, ArrowDownRight, ArrowRight, Bell, BookOpen,
  CalendarDays, Check, ChevronDown, ChevronLeft, ChevronRight, CircleHelp,
  Clock3, Command, Compass, Flame, Focus, Grid2X2, LayoutDashboard,
  ListChecks, LockKeyhole, Menu, Moon, MoreHorizontal, NotebookPen,
  Plus, Search, Settings2, ShieldCheck, Sparkles, Sun, Target, Timer,
  TrendingUp, Trophy, X
} from "lucide-react";

type Task = { id: number; title: string; category: string; project: string; section: string; time: string; due: string; done: boolean; priority: "High" | "Medium" | "Low"; recurrence: "Never" | "Daily" | "Weekdays" | "Weekly" | "Monthly"; dependsOn: number | null };

const initialTasks: Task[] = [
  { id: 1, title: "Revise electromagnetic induction", category: "Study", project: "Physics", section: "Next actions", time: "09:30 AM", due: "Today", done: false, priority: "High", recurrence: "Never", dependsOn: null },
  { id: 2, title: "Complete calculus problem set", category: "Study", project: "Mathematics", section: "Next actions", time: "11:00 AM", due: "Today", done: false, priority: "Medium", recurrence: "Weekly", dependsOn: 1 },
  { id: 3, title: "Read history notes", category: "Personal", project: "Personal", section: "Next actions", time: "02:00 PM", due: "Today", done: true, priority: "Low", recurrence: "Never", dependsOn: null }
];

const navGroups = [
  { label: "WORKSPACE", items: [{ name: "Overview", icon: LayoutDashboard }, { name: "Tasks", icon: ListChecks }, { name: "Calendar", icon: CalendarDays }, { name: "Notes", icon: NotebookPen }] },
  { label: "PERSONAL GROWTH", items: [{ name: "Focus", icon: Focus }, { name: "Study planner", icon: BookOpen }, { name: "Analytics", icon: Activity }] }
];

export default function Home() {
  const [dark, setDark] = useState(true);
  const [active, setActive] = useState("Overview");
  const [tasks, setTasks] = useState(initialTasks);
  const [focusSeconds, setFocusSeconds] = useState(25 * 60);
  const [running, setRunning] = useState(false);
  const [showAddTask, setShowAddTask] = useState(false);
  const [newTask, setNewTask] = useState("");
  const [mobileNav, setMobileNav] = useState(false);
  const [monthOffset, setMonthOffset] = useState(0);
  const [now, setNow] = useState(new Date());
  const [worldCities, setWorldCities] = useState(["Europe/London", "America/New_York", "Asia/Tokyo"]);
  const [clockFormat, setClockFormat] = useState("24-hour");
  const [showSeconds, setShowSeconds] = useState(true);
  const [clockSettingsOpen, setClockSettingsOpen] = useState(false);
  const [taskView, setTaskView] = useState("Today");
  const [taskCategory, setTaskCategory] = useState("All");
  const [dontList, setDontList] = useState(["Avoid multitasking", "Keep the phone away during focus sessions"]);
  const [newDontItem, setNewDontItem] = useState("");
  const [notes, setNotes] = useState([{id:1,title:"A small reminder",body:"Small, consistent actions compound into extraordinary outcomes.",tag:"Personal"}]);
  const [newNoteTitle, setNewNoteTitle] = useState("");
  const [newNoteBody, setNewNoteBody] = useState("");
  const [showNoteModal, setShowNoteModal] = useState(false);

  const [projects, setProjects] = useState(["Inbox", "Personal", "Physics", "Mathematics", "Work"]);
  const [selectedProject, setSelectedProject] = useState("Inbox");
  const [draggedTaskId, setDraggedTaskId] = useState<number | null>(null);
  const [newTaskProject, setNewTaskProject] = useState("Personal");
  const [newTaskPriority, setNewTaskPriority] = useState<Task["priority"]>("Medium");
  const [newTaskDue, setNewTaskDue] = useState("Today");
  const [newTaskRecurrence, setNewTaskRecurrence] = useState<Task["recurrence"]>("Never");
  const [newTaskDependency, setNewTaskDependency] = useState<number | null>(null);


  useEffect(() => { const id = window.setInterval(() => setNow(new Date()), 1000); return () => window.clearInterval(id); }, []);
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setShowAddTask(false);
        setShowNoteModal(false);
        setMobileNav(false);
        setClockSettingsOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);


  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => setFocusSeconds(s => Math.max(0, s - 1)), 1000);
    return () => window.clearInterval(timer);
  }, [running]);

  const completed = tasks.filter(t => t.done).length;
  const progress = Math.round((completed / tasks.length) * 100);
  const timeLabel = useMemo(() => {
    const mins = Math.floor(focusSeconds / 60).toString().padStart(2, "0");
    const secs = (focusSeconds % 60).toString().padStart(2, "0");
    return `${mins}:${secs}`;
  }, [focusSeconds]);

  const monthDate = new Date(now.getFullYear(), now.getMonth() + monthOffset, 1);
  const monthName = monthDate.toLocaleDateString("en-US", { month: "long", year: "numeric" });
  const daysInMonth = new Date(monthDate.getFullYear(), monthDate.getMonth() + 1, 0).getDate();
  const firstDay = new Date(monthDate.getFullYear(), monthDate.getMonth(), 1).getDay();
  const addTask = () => {
    if (!newTask.trim()) return;
    setTasks(current => [...current, { id: Date.now(), title: newTask.trim(), category: newTaskProject === "Personal" ? "Personal" : "Study", project: newTaskProject, section: "Next actions", time: "Anytime", due: newTaskDue, done: false, priority: newTaskPriority, recurrence: newTaskRecurrence, dependsOn: newTaskDependency }]);
    setNewTask("");
    setNewTaskProject("Personal");
    setNewTaskPriority("Medium");
    setNewTaskDue("Today");
    setNewTaskRecurrence("Never");
    setNewTaskDependency(null);
    setShowAddTask(false);
  };

  const reorderTask = (targetId: number) => {
    if (draggedTaskId === null || draggedTaskId === targetId) return;
    setTasks(current => {
      const from = current.findIndex(t => t.id === draggedTaskId);
      const to = current.findIndex(t => t.id === targetId);
      if (from < 0 || to < 0) return current;
      const next = [...current];
      const [moved] = next.splice(from, 1);
      next.splice(to, 0, moved);
      return next;
    });
    setDraggedTaskId(null);
  };
  const moveTaskToProject = (taskId: number, project: string) => setTasks(current => current.map(t => t.id === taskId ? { ...t, project, category: project === "Personal" ? "Personal" : "Study" } : t));
  const toggleTaskComplete = (taskId: number) => {
    setTasks(current => {
      const task = current.find(t => t.id === taskId);
      if (!task) return current;
      if (!task.done && task.dependsOn !== null && !current.find(t => t.id === task.dependsOn)?.done) return current;
      if (!task.done && task.recurrence !== "Never") {
        const nextDue = task.recurrence === "Daily" ? "Tomorrow" : task.recurrence === "Weekdays" ? "Next weekday" : task.recurrence === "Weekly" ? "Next week" : "Next month";
        return [...current.map(t => t.id === taskId ? { ...t, done: true } : t), { ...task, id: Date.now(), done: false, due: nextDue, dependsOn: null }];
      }
      return current.map(t => t.id === taskId ? { ...t, done: !t.done } : t);
    });
  };

  return (
    <main className={dark ? "app-shell dark" : "app-shell light"}>
      <aside className={mobileNav ? "sidebar mobile-open" : "sidebar"}>
        <div className="brand">
          <div className="brand-mark"><span>Ｎ</span><i /></div>
          <div><div className="brand-name">NEXUS</div><div className="brand-sub">PERSONAL COMMAND</div></div>
          <button className="icon-button mobile-close" onClick={() => setMobileNav(false)} aria-label="Close menu"><X size={18}/></button>
        </div>
        <button className="workspace-switch"><div className="workspace-avatar">A</div><span><b>Personal space</b><small>Free workspace</small></span><ChevronDown size={15}/></button>
        {navGroups.map(group => <div className="nav-group" key={group.label}><div className="nav-label">{group.label}</div>{group.items.map(item => <button key={item.name} onClick={() => { setActive(item.name); setMobileNav(false); }} className={active === item.name ? "nav-item selected" : "nav-item"}><item.icon size={17}/><span>{item.name}</span>{item.name === "Tasks" && <em>{tasks.filter(t => !t.done).length}</em>}</button>)}</div>)}
        <div className="sidebar-bottom">
          <div className="upgrade-card"><div className="upgrade-icon"><Sparkles size={16}/></div><b>Make space for focus.</b><p>Your day, with less noise and more intention.</p><button onClick={() => setActive("Focus")}>Explore focus <ArrowRight size={14}/></button></div>
          <button className={active==="Settings"?"nav-item selected":"nav-item"} onClick={()=>setActive("Settings")}><Settings2 size={17}/><span>Settings</span></button>
          <button className={active==="Help & support"?"nav-item selected":"nav-item"} onClick={()=>setActive("Help & support")}><CircleHelp size={17}/><span>Help & support</span></button>
          <div className="profile-row"><div className="profile-avatar">A</div><div><b>Guest workspace</b><small>Local preview</small></div><MoreHorizontal size={18}/></div>
        </div>
      </aside>

      <section className="main-area">
        <header className="topbar">
          <div className="topbar-left"><button className="icon-button mobile-menu" onClick={() => setMobileNav(true)} aria-label="Open menu"><Menu size={19}/></button><div className="breadcrumb">Workspace <span>/</span> <b>{active}</b></div></div>
          <div className="topbar-actions"><div className="date-chip"><CalendarDays size={15}/> {now.toLocaleDateString("en-IN",{weekday:"long",day:"numeric",month:"long"})}</div><button className="icon-button" aria-label="Search"><Search size={18}/></button><button className="icon-button notification-button" aria-label="Notifications"><Bell size={18}/><i/></button><Link href="/login" className="signin-link">Sign in <ArrowRight size={13}/></Link><button className="theme-toggle" onClick={() => setDark(v => !v)} aria-label="Switch theme">{dark ? <Sun size={17}/> : <Moon size={17}/>}<span>{dark ? "Light" : "Dark"}</span></button></div>
        </header>

        <div className="content">{active === "Overview" ? <>
          <div className="welcome-row"><div><div className="eyebrow"><span className="eyebrow-line"/> MONDAY · YOUR SPACE, YOUR PACE</div><h1>Good morning<span className="silver-dot">.</span></h1><p className="welcome-sub">A clear mind makes room for remarkable things.</p></div><button className="command-button"><Command size={15}/> <span>Command menu</span><kbd>⌘ K</kbd></button></div>

          <div className="hero-panel">
            <div className="hero-ornament ornament-one"/><div className="hero-ornament ornament-two"/>
            <div className="hero-copy"><div className="hero-kicker"><Compass size={14}/> THE DAILY BRIEFING</div><h2>Make today<br/><em>count.</em></h2><p>You have a fresh page. Choose what deserves your attention and let everything else wait.</p><button onClick={() => setActive("Tasks")} className="hero-action">View your priorities <ArrowRight size={16}/></button></div>
            <div className="hero-seal"><div className="seal-ring ring-a"/><div className="seal-ring ring-b"/><div className="seal-core"><span>Ｎ</span><small>MMXXVI</small></div><div className="seal-caption">ORDER · INTENTION · MOMENTUM</div></div>
            <div className="hero-index">01 <span>/</span> 04</div>
          </div>

          <div className="section-heading"><div><div className="eyebrow">YOUR OVERVIEW</div><h3>At a glance</h3></div><button className="text-button" onClick={()=>setActive("Settings")}>Customise layout <Settings2 size={15}/></button></div>
          <div className="stats-grid">
            <article className="stat-card"><div className="stat-top"><span>Tasks completed</span><ListChecks size={17}/></div><div className="stat-value">{completed}<small> / {tasks.length}</small></div><div className="stat-foot"><span className="stat-trend"><TrendingUp size={13}/> {progress}%</span><span>Today&apos;s progress</span></div><div className="progress-track"><i style={{width: progress + "%"}}/></div></article>
            <article className="stat-card"><div className="stat-top"><span>Focus time</span><Clock3 size={17}/></div><div className="stat-value">1h 40m</div><div className="stat-foot"><span className="stat-trend"><ArrowDownRight size={13}/> 12%</span><span>vs. last week</span></div><div className="mini-bars"><i/><i/><i/><i/><i/><i/><i/></div></article>
            <article className="stat-card"><div className="stat-top"><span>Current streak</span><Flame size={17}/></div><div className="stat-value">07<small> days</small></div><div className="stat-foot"><span className="stat-trend">Consistency</span><span>One day at a time</span></div><div className="streak-dots">{Array.from({length:7},(_,i)=><i key={i} className={i<5?"filled":""}/>)}</div></article>
          </div>

          <div className="widget-grid">
            <article className="panel tasks-panel"><div className="panel-heading"><div><div className="eyebrow">STAY IN MOTION</div><h3>Today&apos;s tasks</h3></div><button className="round-add" onClick={() => setShowAddTask(true)} aria-label="Add task"><Plus size={17}/></button></div><div className="task-view-tabs">{["Today","Upcoming","Completed","Don't-list"].map(v=><button key={v} className={taskView===v?"task-tab active":"task-tab"} onClick={()=>setTaskView(v)}>{v}</button>)}</div><div className="project-quickbar"><label>PROJECT<select value={selectedProject} onChange={e=>setSelectedProject(e.target.value)}>{projects.map(p=><option key={p}>{p}</option>)}</select></label><button onClick={()=>{const name=window.prompt("Create project");if(name?.trim()&&!projects.includes(name.trim())){setProjects(v=>[...v,name.trim()]);setSelectedProject(name.trim());}}}><Plus size={13}/> New project</button></div><div className="task-category-tabs">{["All","Physics","Mathematics","Personal"].map(v=><button key={v} className={taskCategory===v?"category-tab active":"category-tab"} onClick={()=>setTaskCategory(v)}>{v}</button>)}</div>{taskView==="Don't-list"?<div className="dont-list-mini">{dontList.map((v,i)=><div key={i}><span>{v}</span><button onClick={()=>setDontList(items=>items.filter((_,j)=>j!==i))}>×</button></div>)}<div className="dont-add-mini"><input value={newDontItem} onChange={e=>setNewDontItem(e.target.value)} onKeyDown={e=>{if(e.key==="Enter"&&newDontItem.trim()){setDontList(v=>[...v,newDontItem.trim()]);setNewDontItem("");}}} placeholder="Add an item to avoid"/><button onClick={()=>{if(newDontItem.trim()){setDontList(v=>[...v,newDontItem.trim()]);setNewDontItem("");}}}>Add</button></div></div>:<div className="task-list">{tasks.filter(t=>selectedProject==="Inbox"?true:t.project===selectedProject).filter(t=>taskCategory==="All"||t.project===taskCategory||t.category===taskCategory).filter(t=>taskView==="Completed"?t.done:taskView==="Upcoming"?t.time!=="Anytime"&&!t.done:!t.done).slice(0,5).map(task=><div className={draggedTaskId===task.id?"task-row dragging":task.done?"task-row task-done":"task-row"} key={task.id} draggable onDragStart={e=>{setDraggedTaskId(task.id);e.dataTransfer.effectAllowed="move";e.dataTransfer.setData("text/plain",String(task.id));}} onDragOver={e=>e.preventDefault()} onDrop={e=>{e.preventDefault();reorderTask(task.id);}} onDragEnd={()=>setDraggedTaskId(null)}><button className="task-check" onClick={() => toggleTaskComplete(task.id)} aria-label="Toggle task">{task.done&&<Check size={13}/>}</button><div className="task-info"><b>{task.title}</b><small>{task.project} <span>·</span> {task.time}{task.recurrence!=="Never"?" · ↻ "+task.recurrence:""}{task.dependsOn!==null?" · Depends on #"+task.dependsOn:""}</small></div><span className={"priority priority-"+task.priority.toLowerCase()}>{task.priority}</span></div>)}</div>}<button className="panel-link" onClick={()=>setActive("Tasks")}>View all tasks <ArrowRight size={14}/></button></article>

            <article className="panel focus-panel"><div className="panel-heading"><div><div className="eyebrow">PROTECT YOUR ATTENTION</div><h3>Focus session</h3></div><button className="subtle-icon"><MoreHorizontal size={18}/></button></div><div className="focus-center"><div className="flip-clock-display"><div className="flip-unit"><strong key={timeLabel.split(":")[0]}>{timeLabel.split(":")[0]}</strong><small>MIN</small></div><span className="flip-separator">:</span><div className="flip-unit"><strong key={timeLabel.split(":")[1]}>{timeLabel.split(":")[1]}</strong><small>SEC</small></div></div><div className="focus-caption">One thing at a time. You&apos;re doing fine.</div></div><div className="focus-controls"><button className="focus-start" onClick={()=>{if(focusSeconds===0)setFocusSeconds(25*60);setRunning(v=>!v)}}>{running?"Pause session":"Start focusing"} <ArrowRight size={15}/></button><button className="reset-button" onClick={()=>{setRunning(false);setFocusSeconds(25*60)}}>Reset</button></div></article>

            <article className="panel calendar-panel"><div className="panel-heading"><div><div className="eyebrow">KEEP YOUR BEARINGS</div><h3>Calendar</h3></div><div className="calendar-arrows"><button onClick={()=>setMonthOffset(v=>v-1)} aria-label="Previous month"><ChevronLeft size={16}/></button><button onClick={()=>setMonthOffset(v=>v+1)} aria-label="Next month"><ChevronRight size={16}/></button></div></div><div className="calendar-month">{monthName}</div><div className="calendar-grid">{["S","M","T","W","T","F","S"].map((d,i)=><span className="weekday" key={i}>{d}</span>)}{Array.from({length:firstDay},(_,i)=><span key={"blank"+i}/>)}{Array.from({length:daysInMonth},(_,i)=><button key={i} className={i+1===28&&monthOffset===0?"today":""}>{i+1}</button>)}</div><button className="panel-link" onClick={()=>setActive("Calendar")}>Open full calendar <ArrowRight size={14}/></button></article>

            <article className="panel world-clock-panel"><div className="panel-heading"><div><div className="eyebrow">TIME, AT A GLANCE</div><h3>World clock</h3></div><button className="subtle-icon" onClick={()=>setClockSettingsOpen(v=>!v)} aria-label="Clock settings"><Settings2 size={17}/></button></div><div className="local-clock-row"><div><span className="clock-city">LOCAL · INDIA</span><strong>{now.toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit",...(showSeconds?{second:"2-digit"}:{}),hour12:clockFormat==="12-hour"})}</strong><small>{now.toLocaleDateString("en-IN",{weekday:"long",day:"numeric",month:"short"})}</small></div><span className="clock-zone">IST · UTC+5:30</span></div>{worldCities.map(zone=><div className="world-city-row" key={zone}><span>{zone.split("/").pop()?.replaceAll("_"," ")}</span><b>{new Intl.DateTimeFormat("en-GB",{timeZone:zone,hour:"2-digit",minute:"2-digit",...(showSeconds?{second:"2-digit"}:{}),hour12:clockFormat==="12-hour"}).format(now)}</b><button onClick={()=>setWorldCities(v=>v.filter(z=>z!==zone))} aria-label="Remove city">×</button></div>)}{clockSettingsOpen&&<div className="clock-settings"><label>Time format<select value={clockFormat} onChange={e=>setClockFormat(e.target.value)}><option value="24-hour">24-hour</option><option value="12-hour">12-hour</option></select></label><label><input type="checkbox" checked={showSeconds} onChange={e=>setShowSeconds(e.target.checked)}/> Show seconds</label><select defaultValue="" onChange={e=>{if(e.target.value&&!worldCities.includes(e.target.value))setWorldCities(v=>[...v,e.target.value]);e.target.value="";}}><option value="" disabled>Add city…</option><option value="Asia/Dubai">Dubai</option><option value="Europe/Paris">Paris</option><option value="Asia/Singapore">Singapore</option><option value="Australia/Sydney">Sydney</option><option value="America/Los_Angeles">Los Angeles</option></select></div>}</article><article className="panel notes-panel"><div className="panel-heading"><div><div className="eyebrow">THOUGHTS, CAPTURED</div><h3>Quick notes</h3></div><button className="round-add" onClick={()=>setShowNoteModal(true)} aria-label="Add note"><Plus size={17}/></button></div><div className="note-card"><div className="note-pin"/><span className="note-tag">IDEA · PERSONAL</span><p>Small, consistent actions compound into extraordinary outcomes.</p><small>Saved just now</small></div><button className="panel-link" onClick={()=>setActive("Notes")}>Open notes <ArrowRight size={14}/></button></article>
          </div>

          </> : active === "Tasks" ? <section className="page-view"><div className="page-title-row"><div><div className="eyebrow">PLAN · PRIORITISE · COMPLETE</div><h1>Tasks<span className="silver-dot">.</span></h1><p className="welcome-sub">Everything that needs your attention, organised by project.</p></div><button className="hero-action" onClick={()=>setShowAddTask(true)}><Plus size={15}/> New task</button></div><div className="task-page-layout"><aside className="project-list"><div className="project-list-heading">PROJECTS <button onClick={()=>{const name=window.prompt("Name your project");if(name?.trim()&&!projects.includes(name.trim()))setProjects(v=>[...v,name.trim()]);}}>+</button></div>{projects.map(project=><button key={project} className={selectedProject===project?"project-link active":"project-link"} onClick={()=>setSelectedProject(project)}><span>◈</span>{project}<small>{tasks.filter(t=>project==="Inbox"?!t.done:t.project===project&&!t.done).length}</small></button>)}</aside><div className="task-page-main"><div className="task-page-toolbar"><h2>{selectedProject}</h2><div><select value={taskView} onChange={e=>setTaskView(e.target.value)}><option>Today</option><option>Upcoming</option><option>Completed</option><option>All tasks</option></select><select value={taskCategory} onChange={e=>setTaskCategory(e.target.value)}><option>All</option><option>High</option><option>Medium</option><option>Low</option></select></div></div><div className="task-section-title">NEXT ACTIONS <span>{tasks.filter(t=>(selectedProject==="Inbox"?!t.done:t.project===selectedProject)).length} tasks</span></div>{tasks.filter(t=>selectedProject==="Inbox"?true:t.project===selectedProject).filter(t=>taskView==="Completed"?t.done:taskView==="Today"?t.due==="Today"&&!t.done:taskView==="Upcoming"?t.due!=="Today"&&!t.done:taskView==="All tasks"?true:!t.done).filter(t=>taskCategory==="All"||t.priority===taskCategory).map(task=><div key={task.id} className="full-task-row" draggable onDragStart={e=>{setDraggedTaskId(task.id);e.dataTransfer.setData("text/task",String(task.id));}} onDragOver={e=>e.preventDefault()} onDrop={e=>{e.preventDefault();reorderTask(task.id);}} onDragEnd={()=>setDraggedTaskId(null)}><span className="drag-grip">⠿</span><button className="task-check" onClick={()=>toggleTaskComplete(task.id)}>{task.done&&<Check size={13}/>}</button><div className="full-task-copy"><b>{task.title}</b><small>{task.due} · {task.project} · {task.recurrence==="Never"?"No repeat":"↻ "+task.recurrence}{task.dependsOn!==null?" · Depends on task #"+task.dependsOn:""}</small></div><span className={"priority priority-"+task.priority.toLowerCase()}>{task.priority}</span><button className="task-remove" onClick={()=>setTasks(v=>v.filter(t=>t.id!==task.id))} aria-label="Delete task"><X size={15}/></button></div>)}{tasks.filter(t=>selectedProject==="Inbox"?true:t.project===selectedProject).length===0&&<div className="page-empty">No tasks here yet. Create a task or choose another project.</div>}<button className="add-inline-task" onClick={()=>setShowAddTask(true)}><Plus size={15}/> Add a task</button></div></div><div className="task-summary-strip"><span><b>{tasks.length}</b> Total tasks</span><span><b>{completed}</b> Completed</span><span><b>{tasks.filter(t=>!t.done).length}</b> Remaining</span><span><b>{tasks.filter(t=>t.recurrence!=="Never").length}</b> Recurring</span></div></section>
          : active === "Calendar" ? <section className="page-view"><div className="page-title-row"><div><div className="eyebrow">TIME · PLANS · COMMITMENTS</div><h1>Calendar<span className="silver-dot">.</span></h1><p className="welcome-sub">A clear view of what is ahead.</p></div><div className="calendar-arrows"><button onClick={()=>setMonthOffset(v=>v-1)}><ChevronLeft size={16}/></button><button onClick={()=>setMonthOffset(v=>v+1)}><ChevronRight size={16}/></button></div></div><div className="calendar-page-card"><h2>{monthName}</h2><div className="calendar-page-grid">{["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"].map(d=><b key={d}>{d.slice(0,3)}</b>)}{Array.from({length:firstDay},(_,i)=><span key={"empty"+i}/>)}{Array.from({length:daysInMonth},(_,i)=><button key={i} className={i+1===now.getDate()&&monthOffset===0?"today":""} onClick={()=>setTaskView("Today")}>{i+1}</button>)}</div></div></section>
          : active === "Notes" ? <section className="page-view"><div className="page-title-row"><div><div className="eyebrow">CAPTURE · CONNECT · REMEMBER</div><h1>Notes<span className="silver-dot">.</span></h1><p className="welcome-sub">A quiet place for ideas, class notes and everything worth keeping.</p></div><button className="hero-action" onClick={()=>setShowNoteModal(true)}><Plus size={15}/> New note</button></div><div className="notes-board">{notes.map(note=><article className="saved-note-card" key={note.id}><span>{note.tag}</span><h3>{note.title}</h3><p>{note.body}</p><button onClick={()=>setNotes(v=>v.filter(n=>n.id!==note.id))} aria-label="Delete note"><X size={14}/></button></article>)}{notes.length===0&&<div className="page-empty">Your notes space is clear. Create your first note.</div>}</div></section>
          : active === "Focus" ? <section className="page-view"><div className="page-title-row"><div><div className="eyebrow">PROTECT YOUR ATTENTION</div><h1>Focus<span className="silver-dot">.</span></h1><p className="welcome-sub">Make room for deep work, one session at a time.</p></div></div><div className="focus-page-card"><div className="flip-clock-display"><div className="flip-unit"><strong>{timeLabel.split(":")[0]}</strong><small>MIN</small></div><span className="flip-separator">:</span><div className="flip-unit"><strong>{timeLabel.split(":")[1]}</strong><small>SEC</small></div></div><p>{running?"Session in progress":"Ready when you are."}</p><div className="focus-controls"><button className="focus-start" onClick={()=>{if(focusSeconds===0)setFocusSeconds(25*60);setRunning(v=>!v)}}>{running?"Pause session":"Start focusing"} <ArrowRight size={15}/></button><button className="reset-button" onClick={()=>{setRunning(false);setFocusSeconds(25*60)}}>Reset</button></div></div></section>
          : active === "Study planner" ? <section className="page-view"><div className="page-title-row"><div><div className="eyebrow">LEARN WITH INTENTION</div><h1>Study planner<span className="silver-dot">.</span></h1><p className="welcome-sub">Organise subjects, syllabus coverage and revision milestones.</p></div></div><div className="study-placeholder-grid"><article><BookOpen size={20}/><h3>Subjects</h3><p>Build your subject list and organise chapters.</p></article><article><Target size={20}/><h3>Syllabus progress</h3><p>Track completed topics and what needs revision.</p></article><article><CalendarDays size={20}/><h3>Study schedule</h3><p>Plan revision sessions around your calendar.</p></article></div></section>
          : active === "Analytics" ? <section className="page-view"><div className="page-title-row"><div><div className="eyebrow">MEASURE WHAT MATTERS</div><h1>Analytics<span className="silver-dot">.</span></h1><p className="welcome-sub">A useful picture of your consistency and progress.</p></div></div><div className="analytics-cards"><article><span>Tasks completed</span><b>{completed}</b><small>of {tasks.length} demo tasks</small></article><article><span>Completion rate</span><b>{progress}%</b><small>Based on current task list</small></article><article><span>Open tasks</span><b>{tasks.length-completed}</b><small>Across all projects</small></article></div><div className="analytics-note">Analytics currently reflects this browser session's demo data. Historical reporting will be available after account storage is connected.</div></section>
          : active === "Settings" ? <section className="page-view"><div className="page-title-row"><div><div className="eyebrow">MAKE NEXUS YOURS</div><h1>Settings<span className="silver-dot">.</span></h1><p className="welcome-sub">Personalise the workspace experience.</p></div></div><div className="settings-card"><div><b>Appearance</b><p>Choose the visual theme for your workspace.</p></div><button className="theme-toggle" onClick={()=>setDark(v=>!v)}>{dark?"Switch to warm ivory":"Switch to pitch black"}</button></div><div className="settings-card"><div><b>Workspace data</b><p>This preview currently stores changes in component state only.</p></div><span className="settings-status">LOCAL PREVIEW</span></div></section>
          : active === "Help & support" ? <section className="page-view"><div className="page-title-row"><div><div className="eyebrow">HELP · GUIDANCE</div><h1>Help & support<span className="silver-dot">.</span></h1><p className="welcome-sub">NEXUS is an evolving workspace preview.</p></div></div><div className="notes-empty-panel"><CircleHelp size={26}/><h2>Need a hand?</h2><p>Core workspace navigation is available. Account sync, device notifications and cloud backup are not connected in this preview.</p></div></section>
          : <section className="page-view"><div className="page-title-row"><div><div className="eyebrow">NEXUS WORKSPACE</div><h1>{active}<span className="silver-dot">.</span></h1><p className="welcome-sub">This workspace area is being prepared.</p></div></div></section>}
          <footer className="footer"><span>Ｎ NEXUS <i>·</i> YOUR SPACE, YOUR PACE</span><span><ShieldCheck size={13}/> A calmer way to move forward</span></footer>
        </div>
      </section>

      {showNoteModal && <div className="modal-backdrop" onClick={()=>setShowNoteModal(false)}><div className="task-modal" onClick={e=>e.stopPropagation()}><div className="modal-heading"><div><div className="eyebrow">CAPTURE A THOUGHT</div><h3>New note</h3></div><button className="icon-button" onClick={()=>setShowNoteModal(false)} aria-label="Close note editor"><X size={18}/></button></div><label className="note-modal-label">Title<input value={newNoteTitle} onChange={e=>setNewNoteTitle(e.target.value)} placeholder="Give this note a title"/></label><label className="note-modal-label">Note<textarea value={newNoteBody} onChange={e=>setNewNoteBody(e.target.value)} placeholder="Write something worth keeping…"/></label><div className="modal-actions"><button className="reset-button" onClick={()=>setShowNoteModal(false)}>Cancel</button><button className="focus-start" disabled={!newNoteTitle.trim()&&!newNoteBody.trim()} onClick={()=>{setNotes(v=>[{id:Date.now(),title:newNoteTitle.trim()||"Untitled note",body:newNoteBody.trim(),tag:"Personal"},...v]);setNewNoteTitle("");setNewNoteBody("");setShowNoteModal(false);}}>Save note <ArrowRight size={15}/></button></div></div></div>}
      {showAddTask && <div className="modal-backdrop" onClick={()=>setShowAddTask(false)}><div className="task-modal" onClick={e=>e.stopPropagation()}><div className="modal-heading"><div><div className="eyebrow">MAKE IT HAPPEN</div><h3>New task</h3></div><button className="icon-button" onClick={()=>setShowAddTask(false)}><X size={18}/></button></div><input autoFocus value={newTask} onChange={e=>setNewTask(e.target.value)} onKeyDown={e=>e.key==="Enter"&&addTask()} placeholder="What needs your attention?"/><div className="task-modal-options"><label>Project<select value={newTaskProject} onChange={e=>setNewTaskProject(e.target.value)}>{projects.filter(p=>p!=="Inbox").map(p=><option key={p}>{p}</option>)}</select></label><label>Priority<select value={newTaskPriority} onChange={e=>setNewTaskPriority(e.target.value as Task["priority"])}><option>Low</option><option>Medium</option><option>High</option></select></label><label>Due<select value={newTaskDue} onChange={e=>setNewTaskDue(e.target.value)}><option>Today</option><option>Tomorrow</option><option>This week</option><option>No date</option></select></label><label>Repeat<select value={newTaskRecurrence} onChange={e=>setNewTaskRecurrence(e.target.value as Task["recurrence"])}><option>Never</option><option>Daily</option><option>Weekdays</option><option>Weekly</option><option>Monthly</option></select></label><label>Depends on<select value={newTaskDependency??""} onChange={e=>setNewTaskDependency(e.target.value?Number(e.target.value):null)}><option value="">No dependency</option>{tasks.filter(t=>!t.done).map(t=><option key={t.id} value={t.id}>{t.title}</option>)}</select></label></div><div className="modal-actions"><button className="reset-button" onClick={()=>setShowAddTask(false)}>Cancel</button><button className="focus-start" onClick={addTask}>Add task <ArrowRight size={15}/></button></div></div></div>}
    </main>
  );
}