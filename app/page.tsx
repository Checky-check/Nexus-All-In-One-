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

type Task = { id: number; title: string; category: string; time: string; done: boolean; priority: "High" | "Medium" | "Low" };

const initialTasks: Task[] = [
  { id: 1, title: "Revise electromagnetic induction", category: "Physics", time: "09:30 AM", done: false, priority: "High" },
  { id: 2, title: "Complete calculus problem set", category: "Mathematics", time: "11:00 AM", done: false, priority: "Medium" },
  { id: 3, title: "Read today's history notes", category: "Personal", time: "02:00 PM", done: true, priority: "Low" }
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

  const monthDate = new Date(2026, 11 + monthOffset, 1);
  const monthName = monthDate.toLocaleDateString("en-US", { month: "long", year: "numeric" });
  const daysInMonth = new Date(monthDate.getFullYear(), monthDate.getMonth() + 1, 0).getDate();
  const firstDay = new Date(monthDate.getFullYear(), monthDate.getMonth(), 1).getDay();
  const addTask = () => {
    if (!newTask.trim()) return;
    setTasks(current => [...current, { id: Date.now(), title: newTask.trim(), category: "Personal", time: "Anytime", done: false, priority: "Medium" }]);
    setNewTask("");
    setShowAddTask(false);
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
          <button className="nav-item"><Settings2 size={17}/><span>Settings</span></button>
          <button className="nav-item"><CircleHelp size={17}/><span>Help & support</span></button>
          <div className="profile-row"><div className="profile-avatar">A</div><div><b>Guest workspace</b><small>Local preview</small></div><MoreHorizontal size={18}/></div>
        </div>
      </aside>

      <section className="main-area">
        <header className="topbar">
          <div className="topbar-left"><button className="icon-button mobile-menu" onClick={() => setMobileNav(true)} aria-label="Open menu"><Menu size={19}/></button><div className="breadcrumb">Workspace <span>/</span> <b>{active}</b></div></div>
          <div className="topbar-actions"><div className="date-chip"><CalendarDays size={15}/> Monday, 28 December</div><button className="icon-button" aria-label="Search"><Search size={18}/></button><button className="icon-button notification-button" aria-label="Notifications"><Bell size={18}/><i/></button><Link href="/login" className="signin-link">Sign in <ArrowRight size={13}/></Link><button className="theme-toggle" onClick={() => setDark(v => !v)} aria-label="Switch theme">{dark ? <Sun size={17}/> : <Moon size={17}/>}<span>{dark ? "Light" : "Dark"}</span></button></div>
        </header>

        <div className="content">
          <div className="welcome-row"><div><div className="eyebrow"><span className="eyebrow-line"/> MONDAY · YOUR SPACE, YOUR PACE</div><h1>Good morning<span className="silver-dot">.</span></h1><p className="welcome-sub">A clear mind makes room for remarkable things.</p></div><button className="command-button"><Command size={15}/> <span>Command menu</span><kbd>⌘ K</kbd></button></div>

          <div className="hero-panel">
            <div className="hero-ornament ornament-one"/><div className="hero-ornament ornament-two"/>
            <div className="hero-copy"><div className="hero-kicker"><Compass size={14}/> THE DAILY BRIEFING</div><h2>Make today<br/><em>count.</em></h2><p>You have a fresh page. Choose what deserves your attention and let everything else wait.</p><button onClick={() => setActive("Tasks")} className="hero-action">View your priorities <ArrowRight size={16}/></button></div>
            <div className="hero-seal"><div className="seal-ring ring-a"/><div className="seal-ring ring-b"/><div className="seal-core"><span>Ｎ</span><small>MMXXVI</small></div><div className="seal-caption">ORDER · INTENTION · MOMENTUM</div></div>
            <div className="hero-index">01 <span>/</span> 04</div>
          </div>

          <div className="section-heading"><div><div className="eyebrow">YOUR OVERVIEW</div><h3>At a glance</h3></div><button className="text-button">Customise layout <Settings2 size={15}/></button></div>
          <div className="stats-grid">
            <article className="stat-card"><div className="stat-top"><span>Tasks completed</span><ListChecks size={17}/></div><div className="stat-value">{completed}<small> / {tasks.length}</small></div><div className="stat-foot"><span className="stat-trend"><TrendingUp size={13}/> {progress}%</span><span>Today&apos;s progress</span></div><div className="progress-track"><i style={{width: progress + "%"}}/></div></article>
            <article className="stat-card"><div className="stat-top"><span>Focus time</span><Clock3 size={17}/></div><div className="stat-value">1h 40m</div><div className="stat-foot"><span className="stat-trend"><ArrowDownRight size={13}/> 12%</span><span>vs. last week</span></div><div className="mini-bars"><i/><i/><i/><i/><i/><i/><i/></div></article>
            <article className="stat-card"><div className="stat-top"><span>Current streak</span><Flame size={17}/></div><div className="stat-value">07<small> days</small></div><div className="stat-foot"><span className="stat-trend">Consistency</span><span>One day at a time</span></div><div className="streak-dots">{Array.from({length:7},(_,i)=><i key={i} className={i<5?"filled":""}/>)}</div></article>
          </div>

          <div className="widget-grid">
            <article className="panel tasks-panel"><div className="panel-heading"><div><div className="eyebrow">STAY IN MOTION</div><h3>Today&apos;s tasks</h3></div><button className="round-add" onClick={() => setShowAddTask(true)} aria-label="Add task"><Plus size={17}/></button></div><div className="task-list">{tasks.slice(0,5).map(task=><div className={task.done?"task-row task-done":"task-row"} key={task.id}><button className="task-check" onClick={() => setTasks(current=>current.map(t=>t.id===task.id?{...t,done:!t.done}:t))} aria-label="Toggle task">{task.done&&<Check size={13}/>}</button><div className="task-info"><b>{task.title}</b><small>{task.category} <span>·</span> {task.time}</small></div><span className={"priority priority-"+task.priority.toLowerCase()}>{task.priority}</span></div>)}</div><button className="panel-link" onClick={()=>setActive("Tasks")}>View all tasks <ArrowRight size={14}/></button></article>

            <article className="panel focus-panel"><div className="panel-heading"><div><div className="eyebrow">PROTECT YOUR ATTENTION</div><h3>Focus session</h3></div><button className="subtle-icon"><MoreHorizontal size={18}/></button></div><div className="focus-center"><div className="timer-orbit"><div className="timer-inner"><span className="timer-label">DEEP WORK</span><strong>{timeLabel}</strong><small>SESSION 01</small></div></div><div className="focus-caption">One thing at a time. You&apos;re doing fine.</div></div><div className="focus-controls"><button className="focus-start" onClick={()=>{if(focusSeconds===0)setFocusSeconds(25*60);setRunning(v=>!v)}}>{running?"Pause session":"Start focusing"} <ArrowRight size={15}/></button><button className="reset-button" onClick={()=>{setRunning(false);setFocusSeconds(25*60)}}>Reset</button></div></article>

            <article className="panel calendar-panel"><div className="panel-heading"><div><div className="eyebrow">KEEP YOUR BEARINGS</div><h3>Calendar</h3></div><div className="calendar-arrows"><button onClick={()=>setMonthOffset(v=>v-1)} aria-label="Previous month"><ChevronLeft size={16}/></button><button onClick={()=>setMonthOffset(v=>v+1)} aria-label="Next month"><ChevronRight size={16}/></button></div></div><div className="calendar-month">{monthName}</div><div className="calendar-grid">{["S","M","T","W","T","F","S"].map((d,i)=><span className="weekday" key={i}>{d}</span>)}{Array.from({length:firstDay},(_,i)=><span key={"blank"+i}/>)}{Array.from({length:daysInMonth},(_,i)=><button key={i} className={i+1===28&&monthOffset===0?"today":""}>{i+1}</button>)}</div><button className="panel-link">Open full calendar <ArrowRight size={14}/></button></article>

            <article className="panel notes-panel"><div className="panel-heading"><div><div className="eyebrow">THOUGHTS, CAPTURED</div><h3>Quick notes</h3></div><button className="round-add"><Plus size={17}/></button></div><div className="note-card"><div className="note-pin"/><span className="note-tag">IDEA · PERSONAL</span><p>Small, consistent actions compound into extraordinary outcomes.</p><small>Saved just now</small></div><button className="panel-link">Open notes <ArrowRight size={14}/></button></article>
          </div>

          <footer className="footer"><span>Ｎ NEXUS <i>·</i> YOUR SPACE, YOUR PACE</span><span><ShieldCheck size={13}/> A calmer way to move forward</span></footer>
        </div>
      </section>

      {showAddTask && <div className="modal-backdrop" onClick={()=>setShowAddTask(false)}><div className="task-modal" onClick={e=>e.stopPropagation()}><div className="modal-heading"><div><div className="eyebrow">MAKE IT HAPPEN</div><h3>New task</h3></div><button className="icon-button" onClick={()=>setShowAddTask(false)}><X size={18}/></button></div><input autoFocus value={newTask} onChange={e=>setNewTask(e.target.value)} onKeyDown={e=>e.key==="Enter"&&addTask()} placeholder="What needs your attention?"/><div className="modal-actions"><button className="reset-button" onClick={()=>setShowAddTask(false)}>Cancel</button><button className="focus-start" onClick={addTask}>Add task <ArrowRight size={15}/></button></div></div></div>}
    </main>
  );
}