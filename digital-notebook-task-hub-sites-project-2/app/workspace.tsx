"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

type Priority = "low" | "medium" | "high";
type Status = "todo" | "progress" | "done";
type View = "calendar" | "list" | "board";
type Task = {
  id: string;
  title: string;
  description: string;
  day: number;
  time: string;
  endTime?: string;
  priority: Priority;
  status: Status;
  category: "Work" | "Personal" | "Ideas";
  tags: string[];
  archived?: boolean;
  subtasks: { id: string; title: string; done: boolean }[];
  email?: { sender: string; subject: string; snippet: string; date: string };
};

const seedTasks: Task[] = [
  {
    id: "quarterly-plan",
    title: "Shape the Q3 product story",
    description: "Turn the research notes into a clear narrative for Monday’s review.",
    day: 10, time: "9:00", endTime: "10:30", priority: "high", status: "progress", category: "Work",
    tags: ["strategy", "focus"],
    subtasks: [
      { id: "s1", title: "Review customer research", done: true },
      { id: "s2", title: "Draft the narrative arc", done: true },
      { id: "s3", title: "Build review outline", done: false },
    ],
    email: {
      sender: "Maya Chen <maya@example.com>",
      subject: "Q3 review — research summary",
      snippet: "I pulled the strongest customer themes into one thread. The clearest opportunity is helping teams move from scattered signals to a shared point of view…",
      date: "Fri, 7 Aug · 4:42 pm",
    },
  },
  {
    id: "dentist", title: "Dentist appointment", description: "Routine check-up.", day: 11, time: "11:30", endTime: "12:30", priority: "medium", status: "todo", category: "Personal", tags: ["health"], subtasks: [],
  },
  {
    id: "interview", title: "Customer interview · Atlas", description: "Explore how the team handles handoffs today.", day: 12, time: "10:00", endTime: "11:00", priority: "high", status: "done", category: "Work", tags: ["research"], subtasks: [{ id: "s4", title: "Send thank-you note", done: true }],
  },
  {
    id: "reading", title: "Reading hour", description: "Continue The Creative Act.", day: 12, time: "16:00", endTime: "17:00", priority: "low", status: "todo", category: "Personal", tags: ["reset"], subtasks: [],
  },
  {
    id: "design-review", title: "Homepage design review", description: "Review the refined hierarchy and mobile states.", day: 13, time: "13:30", endTime: "14:30", priority: "medium", status: "progress", category: "Work", tags: ["design"], subtasks: [{ id: "s5", title: "Collect async feedback", done: true }, { id: "s6", title: "Confirm final direction", done: false }],
  },
  {
    id: "weekly-reset", title: "Weekly reset", description: "Clear the inbox, review open loops and plan next week.", day: 14, time: "15:00", endTime: "16:00", priority: "low", status: "todo", category: "Personal", tags: ["ritual"], subtasks: [{ id: "s7", title: "Inbox zero", done: false }, { id: "s8", title: "Choose next week’s focus", done: false }],
  },
  {
    id: "garden", title: "Sketch garden workspace", description: "Capture a few low-cost layout ideas.", day: 15, time: "10:30", endTime: "11:30", priority: "low", status: "todo", category: "Ideas", tags: ["home", "ideas"], subtasks: [],
  },
];

const week = [
  { day: 10, label: "Mon" }, { day: 11, label: "Tue" }, { day: 12, label: "Wed" },
  { day: 13, label: "Thu" }, { day: 14, label: "Fri" }, { day: 15, label: "Sat" }, { day: 16, label: "Sun" },
];

const categoryTone: Record<Task["category"], string> = { Work: "violet", Personal: "green", Ideas: "amber" };

function Icon({ name }: { name: string }) {
  const glyphs: Record<string, string> = {
    home: "⌂", calendar: "□", inbox: "↙", archive: "▣", search: "⌕", plus: "+",
    left: "‹", right: "›", more: "•••", close: "×", sun: "☼", check: "✓", link: "↗",
    mail: "✉", command: "⌘", menu: "≡", list: "☷", board: "▥", clock: "◷", flag: "⚑",
  };
  return <span className={`icon icon-${name}`} aria-hidden="true">{glyphs[name] ?? "·"}</span>;
}

export function Workspace({ user }: { user: { name: string; email: string } }) {
  const [tasks, setTasks] = useState<Task[]>(seedTasks);
  const [view, setView] = useState<View>("calendar");
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [selected, setSelected] = useState<Task | null>(null);
  const [commandOpen, setCommandOpen] = useState(false);
  const [captureOpen, setCaptureOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [archiveMode, setArchiveMode] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [mobileNav, setMobileNav] = useState(false);
  const [dark, setDark] = useState(false);

  const filteredTasks = useMemo(() => tasks.filter((task) => {
    const categoryMatch = activeCategory === "All" || task.category === activeCategory;
    const archiveMatch = archiveMode ? task.archived : !task.archived;
    return categoryMatch && archiveMatch;
  }), [activeCategory, archiveMode, tasks]);

  const openSearch = useCallback(() => { setCommandOpen(true); setQuery(""); }, []);
  useEffect(() => {
    const handler = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") { event.preventDefault(); openSearch(); }
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "n") { event.preventDefault(); setCaptureOpen(true); }
      if (event.key === "Escape") { setCommandOpen(false); setCaptureOpen(false); setSelected(null); }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [openSearch]);

  useEffect(() => { document.documentElement.dataset.theme = dark ? "dark" : "light"; }, [dark]);

  const updateTask = (task: Task) => {
    setTasks((current) => current.map((item) => item.id === task.id ? task : item));
    setSelected(task);
  };

  const createTask = (title: string, category: Task["category"], day: number, priority: Priority) => {
    const task: Task = {
      id: `${Date.now()}`, title, category, day, priority, description: "Captured from your notebook.",
      time: "09:00", status: "todo", tags: ["new"], subtasks: [],
    };
    setTasks((current) => [...current, task]);
    setCaptureOpen(false);
    setSelected(task);
  };

  const searchResults = tasks.filter((task) => {
    const haystack = [task.title, task.description, task.category, task.tags.join(" "), task.subtasks.map((sub) => sub.title).join(" "), task.email?.snippet ?? ""].join(" ").toLowerCase();
    return haystack.includes(query.toLowerCase());
  });

  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileNav ? "mobile-open" : ""}`}>
        <div className="brand-row">
          <span className="brand-mark">d</span>
          <span className="brand-name">Digital Notebook</span>
          <button className="mobile-close" onClick={() => setMobileNav(false)} aria-label="Close navigation"><Icon name="close" /></button>
        </div>
        <nav className="main-nav" aria-label="Main navigation">
          <button className={!archiveMode ? "active" : ""} onClick={() => setArchiveMode(false)}><Icon name="home" />Today</button>
          <button onClick={() => { setArchiveMode(false); setView("calendar"); }}><Icon name="calendar" />Calendar</button>
          <button onClick={() => openSearch()}><Icon name="inbox" />Search <span className="nav-count">⌘K</span></button>
          <button className={archiveMode ? "active" : ""} onClick={() => setArchiveMode(true)}><Icon name="archive" />Archive</button>
        </nav>

        <div className="sidebar-section">
          <div className="section-title"><span>Categories</span><button aria-label="Add category"><Icon name="plus" /></button></div>
          {[{ name: "All", count: tasks.filter(t => !t.archived).length }, { name: "Work", count: tasks.filter(t => t.category === "Work" && !t.archived).length }, { name: "Personal", count: tasks.filter(t => t.category === "Personal" && !t.archived).length }, { name: "Ideas", count: tasks.filter(t => t.category === "Ideas" && !t.archived).length }].map((category) => (
            <button key={category.name} className={`category-row ${activeCategory === category.name ? "selected" : ""}`} onClick={() => setActiveCategory(category.name)}>
              <span className={`category-dot ${category.name.toLowerCase()}`} />
              <span>{category.name}</span><span className="category-count">{category.count}</span>
            </button>
          ))}
        </div>

        <div className="sidebar-section tags-section">
          <div className="section-title"><span>Tags</span></div>
          <div className="tag-cloud"><span># focus</span><span># design</span><span># research</span><span># ritual</span></div>
        </div>

        <button className="quick-capture" onClick={() => setCaptureOpen(true)}><Icon name="plus" /><span><strong>Quick capture</strong><small>Add a task from anywhere</small></span><kbd>⌘ N</kbd></button>
      </aside>

      <main className="workspace">
        <header className="topbar">
          <button className="mobile-menu" onClick={() => setMobileNav(true)} aria-label="Open navigation"><Icon name="menu" /></button>
          <button className="search-trigger" onClick={openSearch}><Icon name="search" /><span>Search your notebook…</span><kbd>⌘ K</kbd></button>
          <div className="header-actions">
            <button className="icon-button" onClick={() => setDark(!dark)} aria-label="Toggle theme"><Icon name="sun" /></button>
            <div className="profile-wrap">
              <button className="avatar" onClick={() => setProfileOpen(!profileOpen)} aria-label="Open profile menu">{user.name.slice(0, 1).toUpperCase()}</button>
              {profileOpen && <div className="profile-menu"><strong>{user.name}</strong><span>{user.email}</span><a href="/signout-with-chatgpt?return_to=/login">Sign out</a></div>}
            </div>
          </div>
        </header>

        <section className="content">
          <div className="welcome-row">
            <div><p className="eyebrow">Saturday, 15 August</p><h1>{archiveMode ? "Your archive" : `Good morning, ${user.name.split(" ")[0]}`}</h1><p className="subtitle">{archiveMode ? "A quiet home for completed chapters." : "A clear look at your week. You have 3 open priorities."}</p></div>
            <button className="primary-button" onClick={() => setCaptureOpen(true)}><Icon name="plus" /> New task</button>
          </div>

          {!archiveMode && <div className="summary-strip">
            <div><span className="summary-icon violet"><Icon name="calendar" /></span><span><strong>7</strong><small>Tasks this week</small></span></div>
            <div><span className="summary-icon coral"><Icon name="flag" /></span><span><strong>3</strong><small>Open priorities</small></span></div>
            <div><span className="summary-icon green"><Icon name="check" /></span><span><strong>68%</strong><small>Weekly progress</small></span></div>
            <div className="focus-note"><span>Today’s focus</span><strong>Make the product story feel inevitable.</strong></div>
          </div>}

          <div className="view-toolbar">
            <div className="view-tabs">
              <button className={view === "calendar" ? "active" : ""} onClick={() => setView("calendar")}><Icon name="calendar" />Calendar</button>
              <button className={view === "list" ? "active" : ""} onClick={() => setView("list")}><Icon name="list" />List</button>
              <button className={view === "board" ? "active" : ""} onClick={() => setView("board")}><Icon name="board" />Board</button>
            </div>
            <div className="week-controls"><button aria-label="Previous week"><Icon name="left" /></button><button className="today-button">Today</button><button aria-label="Next week"><Icon name="right" /></button><strong>10–16 August 2026</strong></div>
          </div>

          {filteredTasks.length === 0 ? <EmptyArchive onRestore={() => { setArchiveMode(false); setCaptureOpen(true); }} archive={archiveMode} /> : (
            <>
              {view === "calendar" && <CalendarView tasks={filteredTasks} onOpen={setSelected} />}
              {view === "list" && <ListView tasks={filteredTasks} onOpen={setSelected} />}
              {view === "board" && <BoardView tasks={filteredTasks} onOpen={setSelected} onMove={(id, status) => setTasks(current => current.map(task => task.id === id ? { ...task, status } : task))} />}
            </>
          )}
        </section>
      </main>

      {commandOpen && <CommandPalette query={query} setQuery={setQuery} results={searchResults} close={() => setCommandOpen(false)} open={(task) => { setSelected(task); setCommandOpen(false); }} />}
      {captureOpen && <QuickCapture close={() => setCaptureOpen(false)} create={createTask} />}
      {selected && <TaskDrawer task={selected} close={() => setSelected(null)} update={updateTask} />}
      {mobileNav && <button className="mobile-scrim" onClick={() => setMobileNav(false)} aria-label="Close navigation" />}
    </div>
  );
}

function CalendarView({ tasks, onOpen }: { tasks: Task[]; onOpen: (task: Task) => void }) {
  return <div className="calendar-card">
    <div className="calendar-head"><div className="time-heading">GMT+10</div>{week.map(date => <div key={date.day} className={date.day === 15 ? "today" : ""}><span>{date.label}</span><strong>{date.day}</strong></div>)}</div>
    <div className="calendar-body">
      <div className="time-column">{["8 AM", "10 AM", "12 PM", "2 PM", "4 PM", "6 PM"].map(time => <span key={time}>{time}</span>)}</div>
      {week.map(date => <div className={`day-column ${date.day === 15 ? "today-column" : ""}`} key={date.day}>
        {tasks.filter(task => task.day === date.day).map((task, index) => <button key={task.id} className={`calendar-task ${categoryTone[task.category]} priority-${task.priority}`} style={{ top: `${28 + ((parseInt(task.time) - 8) * 54) + index * 3}px` }} onClick={() => onOpen(task)}>
          <span className="task-time">{task.time}{task.endTime ? `–${task.endTime}` : ""}</span><strong>{task.title}</strong><span className="task-meta"><span>{task.category}</span>{task.subtasks.length > 0 && <span>{task.subtasks.filter(sub => sub.done).length}/{task.subtasks.length} ✓</span>}</span>
        </button>)}
      </div>)}
    </div>
  </div>;
}

function ListView({ tasks, onOpen }: { tasks: Task[]; onOpen: (task: Task) => void }) {
  return <div className="list-card">{tasks.map(task => {
    const progress = task.subtasks.length ? Math.round(task.subtasks.filter(sub => sub.done).length / task.subtasks.length * 100) : task.status === "done" ? 100 : 0;
    return <button className="list-task" onClick={() => onOpen(task)} key={task.id}><span className={`status-ring ${task.status}`}><Icon name="check" /></span><span className="list-main"><strong>{task.title}</strong><small>{task.description}</small></span><span className={`pill ${categoryTone[task.category]}`}>{task.category}</span><span className="list-date">Aug {task.day} · {task.time}</span><span className="progress-value">{progress}%</span><Icon name="right" /></button>;
  })}</div>;
}

function BoardView({ tasks, onOpen, onMove }: { tasks: Task[]; onOpen: (task: Task) => void; onMove: (id: string, status: Status) => void }) {
  const columns: { key: Status; title: string }[] = [{ key: "todo", title: "To do" }, { key: "progress", title: "In progress" }, { key: "done", title: "Done" }];
  return <div className="board-grid">{columns.map(column => <section className="board-column" key={column.key}><div className="board-heading"><span><i className={`board-dot ${column.key}`} />{column.title}</span><small>{tasks.filter(task => task.status === column.key).length}</small></div><div className="board-stack">{tasks.filter(task => task.status === column.key).map(task => <article className="board-card" key={task.id}><button onClick={() => onOpen(task)}><span className={`pill ${categoryTone[task.category]}`}>{task.category}</span><strong>{task.title}</strong><small>Aug {task.day} · {task.time}</small></button><select aria-label={`Move ${task.title}`} value={task.status} onChange={(event) => onMove(task.id, event.target.value as Status)}><option value="todo">To do</option><option value="progress">In progress</option><option value="done">Done</option></select></article>)}</div></section>)}</div>;
}

function TaskDrawer({ task, close, update }: { task: Task; close: () => void; update: (task: Task) => void }) {
  const completed = task.subtasks.filter(sub => sub.done).length;
  const progress = task.subtasks.length ? Math.round(completed / task.subtasks.length * 100) : 0;
  return <div className="drawer-layer"><button className="drawer-scrim" onClick={close} aria-label="Close task" /><aside className="task-drawer" aria-label="Task details">
    <div className="drawer-top"><span className={`pill ${categoryTone[task.category]}`}>{task.category}</span><div><button className="icon-button" aria-label="More options"><Icon name="more" /></button><button className="icon-button" onClick={close} aria-label="Close"><Icon name="close" /></button></div></div>
    <div className="drawer-content">
      <div className="drawer-title"><button className={`status-ring large ${task.status}`} onClick={() => update({ ...task, status: task.status === "done" ? "todo" : "done" })}><Icon name="check" /></button><div><h2>{task.title}</h2><p>{task.description}</p></div></div>
      <div className="detail-grid"><div><span><Icon name="calendar" />Date</span><strong>August {task.day}, 2026</strong></div><div><span><Icon name="clock" />Time</span><strong>{task.time}{task.endTime ? ` – ${task.endTime}` : ""}</strong></div><div><span><Icon name="flag" />Priority</span><strong className={`priority-text ${task.priority}`}>{task.priority}</strong></div><div><span>◉ Category</span><strong>{task.category}</strong></div></div>
      <section className="drawer-section"><div className="drawer-section-head"><h3>Subtasks</h3><span>{completed} of {task.subtasks.length}</span></div><div className="progress-track"><span style={{ width: `${progress}%` }} /></div>{task.subtasks.map(sub => <label className="subtask" key={sub.id}><input type="checkbox" checked={sub.done} onChange={() => update({ ...task, subtasks: task.subtasks.map(item => item.id === sub.id ? { ...item, done: !item.done } : item) })} /><span>{sub.title}</span></label>)}<button className="add-subtask" onClick={() => update({ ...task, subtasks: [...task.subtasks, { id: `${Date.now()}`, title: "New subtask", done: false }] })}><Icon name="plus" /> Add subtask</button></section>
      <section className="drawer-section"><div className="drawer-section-head"><h3>Notes</h3><span>Markdown</span></div><div className="editor-toolbar"><button><b>B</b></button><button><i>I</i></button><button>≡</button><button>❞</button><button><Icon name="link" /></button></div><div className="note-editor" contentEditable suppressContentEditableWarning>{task.description}</div></section>
      {task.email ? <section className="drawer-section"><div className="drawer-section-head"><h3>Linked email</h3><span>Gmail</span></div><div className="email-card"><div className="email-avatar">MC</div><div><strong>{task.email.subject}</strong><span>{task.email.sender}</span><small>{task.email.date}</small></div><button className="icon-button"><Icon name="right" /></button><p>{task.email.snippet}</p><div className="email-actions"><a href="mailto:?subject=Re:%20Q3%20review">Reply by email <Icon name="link" /></a><button><Icon name="mail" /> Open reader</button></div></div></section> : <button className="link-email"><Icon name="mail" /> Link a Gmail message</button>}
    </div>
    <div className="drawer-footer"><button className="archive-button" onClick={() => update({ ...task, archived: !task.archived })}><Icon name="archive" />{task.archived ? "Restore task" : "Archive task"}</button><button className="primary-button" onClick={close}>Done</button></div>
  </aside></div>;
}

function CommandPalette({ query, setQuery, results, close, open }: { query: string; setQuery: (value: string) => void; results: Task[]; close: () => void; open: (task: Task) => void }) {
  return <div className="modal-layer"><button className="modal-scrim" onClick={close} aria-label="Close search" /><section className="command-modal" role="dialog" aria-modal="true"><div className="command-input"><Icon name="search" /><input autoFocus value={query} onChange={event => setQuery(event.target.value)} placeholder="Search tasks, notes, subtasks and mail…" /><kbd>ESC</kbd></div><div className="command-results"><span className="result-label">{query ? `${results.length} results` : "Recently opened"}</span>{results.slice(0, 6).map(task => <button key={task.id} onClick={() => open(task)}><span className={`result-icon ${categoryTone[task.category]}`}><Icon name="check" /></span><span><strong>{task.title}</strong><small>{task.category} · Aug {task.day} · {task.tags.map(tag => `#${tag}`).join(" ")}</small></span><Icon name="right" /></button>)}</div><div className="command-foot"><span>↑↓ Navigate</span><span>↵ Open</span><span><Icon name="command" />K Search anywhere</span></div></section></div>;
}

function QuickCapture({ close, create }: { close: () => void; create: (title: string, category: Task["category"], day: number, priority: Priority) => void }) {
  const [title, setTitle] = useState(""); const [category, setCategory] = useState<Task["category"]>("Work"); const [priority, setPriority] = useState<Priority>("medium");
  return <div className="modal-layer"><button className="modal-scrim" onClick={close} aria-label="Close quick capture" /><form className="capture-modal" onSubmit={event => { event.preventDefault(); if (title.trim()) create(title.trim(), category, 15, priority); }}><div className="capture-head"><div><span className="eyebrow">Quick capture</span><h2>What needs your attention?</h2></div><button type="button" className="icon-button" onClick={close}><Icon name="close" /></button></div><input className="capture-title" autoFocus value={title} onChange={event => setTitle(event.target.value)} placeholder="Write a task title…" /><textarea placeholder="Add a note (optional)" rows={3} /><div className="capture-options"><label>Category<select value={category} onChange={event => setCategory(event.target.value as Task["category"])}><option>Work</option><option>Personal</option><option>Ideas</option></select></label><label>Priority<select value={priority} onChange={event => setPriority(event.target.value as Priority)}><option value="low">Low</option><option value="medium">Medium</option><option value="high">High</option></select></label><label>When<input type="date" defaultValue="2026-08-15" /></label></div><div className="capture-footer"><span>Press <kbd>⌘ ↵</kbd> to save</span><button className="primary-button" type="submit">Add to notebook</button></div></form></div>;
}

function EmptyArchive({ onRestore, archive }: { onRestore: () => void; archive: boolean }) {
  return <div className="empty-state"><span className="empty-icon"><Icon name={archive ? "archive" : "calendar"} /></span><h3>{archive ? "Nothing archived yet" : "A clear page"}</h3><p>{archive ? "Tasks you archive will stay searchable and appear here." : "There are no tasks in this view."}</p><button className="primary-button" onClick={onRestore}>{archive ? "Back to today" : "Add a task"}</button></div>;
}
