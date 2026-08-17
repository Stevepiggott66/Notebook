import { C as __toESM, t as require_jsx_runtime, y as require_react } from "../index.js";
//#region app/workspace.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var seedTasks = [
	{
		id: "quarterly-plan",
		title: "Shape the Q3 product story",
		description: "Turn the research notes into a clear narrative for Monday’s review.",
		day: 10,
		time: "9:00",
		endTime: "10:30",
		priority: "high",
		status: "progress",
		category: "Work",
		tags: ["strategy", "focus"],
		subtasks: [
			{
				id: "s1",
				title: "Review customer research",
				done: true
			},
			{
				id: "s2",
				title: "Draft the narrative arc",
				done: true
			},
			{
				id: "s3",
				title: "Build review outline",
				done: false
			}
		],
		email: {
			sender: "Maya Chen <maya@example.com>",
			subject: "Q3 review — research summary",
			snippet: "I pulled the strongest customer themes into one thread. The clearest opportunity is helping teams move from scattered signals to a shared point of view…",
			date: "Fri, 7 Aug · 4:42 pm"
		}
	},
	{
		id: "dentist",
		title: "Dentist appointment",
		description: "Routine check-up.",
		day: 11,
		time: "11:30",
		endTime: "12:30",
		priority: "medium",
		status: "todo",
		category: "Personal",
		tags: ["health"],
		subtasks: []
	},
	{
		id: "interview",
		title: "Customer interview · Atlas",
		description: "Explore how the team handles handoffs today.",
		day: 12,
		time: "10:00",
		endTime: "11:00",
		priority: "high",
		status: "done",
		category: "Work",
		tags: ["research"],
		subtasks: [{
			id: "s4",
			title: "Send thank-you note",
			done: true
		}]
	},
	{
		id: "reading",
		title: "Reading hour",
		description: "Continue The Creative Act.",
		day: 12,
		time: "16:00",
		endTime: "17:00",
		priority: "low",
		status: "todo",
		category: "Personal",
		tags: ["reset"],
		subtasks: []
	},
	{
		id: "design-review",
		title: "Homepage design review",
		description: "Review the refined hierarchy and mobile states.",
		day: 13,
		time: "13:30",
		endTime: "14:30",
		priority: "medium",
		status: "progress",
		category: "Work",
		tags: ["design"],
		subtasks: [{
			id: "s5",
			title: "Collect async feedback",
			done: true
		}, {
			id: "s6",
			title: "Confirm final direction",
			done: false
		}]
	},
	{
		id: "weekly-reset",
		title: "Weekly reset",
		description: "Clear the inbox, review open loops and plan next week.",
		day: 14,
		time: "15:00",
		endTime: "16:00",
		priority: "low",
		status: "todo",
		category: "Personal",
		tags: ["ritual"],
		subtasks: [{
			id: "s7",
			title: "Inbox zero",
			done: false
		}, {
			id: "s8",
			title: "Choose next week’s focus",
			done: false
		}]
	},
	{
		id: "garden",
		title: "Sketch garden workspace",
		description: "Capture a few low-cost layout ideas.",
		day: 15,
		time: "10:30",
		endTime: "11:30",
		priority: "low",
		status: "todo",
		category: "Ideas",
		tags: ["home", "ideas"],
		subtasks: []
	}
];
var week = [
	{
		day: 10,
		label: "Mon"
	},
	{
		day: 11,
		label: "Tue"
	},
	{
		day: 12,
		label: "Wed"
	},
	{
		day: 13,
		label: "Thu"
	},
	{
		day: 14,
		label: "Fri"
	},
	{
		day: 15,
		label: "Sat"
	},
	{
		day: 16,
		label: "Sun"
	}
];
var categoryTone = {
	Work: "violet",
	Personal: "green",
	Ideas: "amber"
};
function Icon({ name }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: `icon icon-${name}`,
		"aria-hidden": "true",
		children: {
			home: "⌂",
			calendar: "□",
			inbox: "↙",
			archive: "▣",
			search: "⌕",
			plus: "+",
			left: "‹",
			right: "›",
			more: "•••",
			close: "×",
			sun: "☼",
			check: "✓",
			link: "↗",
			mail: "✉",
			command: "⌘",
			menu: "≡",
			list: "☷",
			board: "▥",
			clock: "◷",
			flag: "⚑"
		}[name] ?? "·"
	});
}
function Workspace({ user }) {
	const [tasks, setTasks] = (0, import_react.useState)(seedTasks);
	const [view, setView] = (0, import_react.useState)("calendar");
	const [activeCategory, setActiveCategory] = (0, import_react.useState)("All");
	const [selected, setSelected] = (0, import_react.useState)(null);
	const [commandOpen, setCommandOpen] = (0, import_react.useState)(false);
	const [captureOpen, setCaptureOpen] = (0, import_react.useState)(false);
	const [query, setQuery] = (0, import_react.useState)("");
	const [archiveMode, setArchiveMode] = (0, import_react.useState)(false);
	const [profileOpen, setProfileOpen] = (0, import_react.useState)(false);
	const [mobileNav, setMobileNav] = (0, import_react.useState)(false);
	const [dark, setDark] = (0, import_react.useState)(false);
	const filteredTasks = (0, import_react.useMemo)(() => tasks.filter((task) => {
		const categoryMatch = activeCategory === "All" || task.category === activeCategory;
		const archiveMatch = archiveMode ? task.archived : !task.archived;
		return categoryMatch && archiveMatch;
	}), [
		activeCategory,
		archiveMode,
		tasks
	]);
	const openSearch = (0, import_react.useCallback)(() => {
		setCommandOpen(true);
		setQuery("");
	}, []);
	(0, import_react.useEffect)(() => {
		const handler = (event) => {
			if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
				event.preventDefault();
				openSearch();
			}
			if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "n") {
				event.preventDefault();
				setCaptureOpen(true);
			}
			if (event.key === "Escape") {
				setCommandOpen(false);
				setCaptureOpen(false);
				setSelected(null);
			}
		};
		window.addEventListener("keydown", handler);
		return () => window.removeEventListener("keydown", handler);
	}, [openSearch]);
	(0, import_react.useEffect)(() => {
		document.documentElement.dataset.theme = dark ? "dark" : "light";
	}, [dark]);
	const updateTask = (task) => {
		setTasks((current) => current.map((item) => item.id === task.id ? task : item));
		setSelected(task);
	};
	const createTask = (title, category, day, priority) => {
		const task = {
			id: `${Date.now()}`,
			title,
			category,
			day,
			priority,
			description: "Captured from your notebook.",
			time: "09:00",
			status: "todo",
			tags: ["new"],
			subtasks: []
		};
		setTasks((current) => [...current, task]);
		setCaptureOpen(false);
		setSelected(task);
	};
	const searchResults = tasks.filter((task) => {
		return [
			task.title,
			task.description,
			task.category,
			task.tags.join(" "),
			task.subtasks.map((sub) => sub.title).join(" "),
			task.email?.snippet ?? ""
		].join(" ").toLowerCase().includes(query.toLowerCase());
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "app-shell",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: `sidebar ${mobileNav ? "mobile-open" : ""}`,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "brand-row",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "brand-mark",
								children: "d"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "brand-name",
								children: "Digital Notebook"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								className: "mobile-close",
								onClick: () => setMobileNav(false),
								"aria-label": "Close navigation",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: "close" })
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
						className: "main-nav",
						"aria-label": "Main navigation",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								className: !archiveMode ? "active" : "",
								onClick: () => setArchiveMode(false),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: "home" }), "Today"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: () => {
									setArchiveMode(false);
									setView("calendar");
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: "calendar" }), "Calendar"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: () => openSearch(),
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: "inbox" }),
									"Search ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "nav-count",
										children: "⌘K"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								className: archiveMode ? "active" : "",
								onClick: () => setArchiveMode(true),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: "archive" }), "Archive"]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "sidebar-section",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "section-title",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Categories" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								"aria-label": "Add category",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: "plus" })
							})]
						}), [
							{
								name: "All",
								count: tasks.filter((t) => !t.archived).length
							},
							{
								name: "Work",
								count: tasks.filter((t) => t.category === "Work" && !t.archived).length
							},
							{
								name: "Personal",
								count: tasks.filter((t) => t.category === "Personal" && !t.archived).length
							},
							{
								name: "Ideas",
								count: tasks.filter((t) => t.category === "Ideas" && !t.archived).length
							}
						].map((category) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							className: `category-row ${activeCategory === category.name ? "selected" : ""}`,
							onClick: () => setActiveCategory(category.name),
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `category-dot ${category.name.toLowerCase()}` }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: category.name }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "category-count",
									children: category.count
								})
							]
						}, category.name))]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "sidebar-section tags-section",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "section-title",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Tags" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "tag-cloud",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "# focus" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "# design" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "# research" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "# ritual" })
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						className: "quick-capture",
						onClick: () => setCaptureOpen(true),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: "plus" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Quick capture" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Add a task from anywhere" })] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("kbd", { children: "⌘ N" })
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				className: "workspace",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
					className: "topbar",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "mobile-menu",
							onClick: () => setMobileNav(true),
							"aria-label": "Open navigation",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: "menu" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							className: "search-trigger",
							onClick: openSearch,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: "search" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Search your notebook…" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("kbd", { children: "⌘ K" })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "header-actions",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								className: "icon-button",
								onClick: () => setDark(!dark),
								"aria-label": "Toggle theme",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: "sun" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "profile-wrap",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									className: "avatar",
									onClick: () => setProfileOpen(!profileOpen),
									"aria-label": "Open profile menu",
									children: user.name.slice(0, 1).toUpperCase()
								}), profileOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "profile-menu",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: user.name }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: user.email }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
											href: "/signout-with-chatgpt?return_to=/login",
											children: "Sign out"
										})
									]
								})]
							})]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "content",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "welcome-row",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "eyebrow",
									children: "Saturday, 15 August"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: archiveMode ? "Your archive" : `Good morning, ${user.name.split(" ")[0]}` }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "subtitle",
									children: archiveMode ? "A quiet home for completed chapters." : "A clear look at your week. You have 3 open priorities."
								})
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								className: "primary-button",
								onClick: () => setCaptureOpen(true),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: "plus" }), " New task"]
							})]
						}),
						!archiveMode && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "summary-strip",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "summary-icon violet",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: "calendar" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "7" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Tasks this week" })] })] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "summary-icon coral",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: "flag" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Open priorities" })] })] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "summary-icon green",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: "check" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "68%" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Weekly progress" })] })] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "focus-note",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Today’s focus" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Make the product story feel inevitable." })]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "view-toolbar",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "view-tabs",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										className: view === "calendar" ? "active" : "",
										onClick: () => setView("calendar"),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: "calendar" }), "Calendar"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										className: view === "list" ? "active" : "",
										onClick: () => setView("list"),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: "list" }), "List"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										className: view === "board" ? "active" : "",
										onClick: () => setView("board"),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: "board" }), "Board"]
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "week-controls",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										"aria-label": "Previous week",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: "left" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										className: "today-button",
										children: "Today"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										"aria-label": "Next week",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: "right" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "10–16 August 2026" })
								]
							})]
						}),
						filteredTasks.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyArchive, {
							onRestore: () => {
								setArchiveMode(false);
								setCaptureOpen(true);
							},
							archive: archiveMode
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							view === "calendar" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarView, {
								tasks: filteredTasks,
								onOpen: setSelected
							}),
							view === "list" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListView, {
								tasks: filteredTasks,
								onOpen: setSelected
							}),
							view === "board" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BoardView, {
								tasks: filteredTasks,
								onOpen: setSelected,
								onMove: (id, status) => setTasks((current) => current.map((task) => task.id === id ? {
									...task,
									status
								} : task))
							})
						] })
					]
				})]
			}),
			commandOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CommandPalette, {
				query,
				setQuery,
				results: searchResults,
				close: () => setCommandOpen(false),
				open: (task) => {
					setSelected(task);
					setCommandOpen(false);
				}
			}),
			captureOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuickCapture, {
				close: () => setCaptureOpen(false),
				create: createTask
			}),
			selected && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TaskDrawer, {
				task: selected,
				close: () => setSelected(null),
				update: updateTask
			}),
			mobileNav && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				className: "mobile-scrim",
				onClick: () => setMobileNav(false),
				"aria-label": "Close navigation"
			})
		]
	});
}
function CalendarView({ tasks, onOpen }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "calendar-card",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "calendar-head",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "time-heading",
				children: "GMT+10"
			}), week.map((date) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: date.day === 15 ? "today" : "",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: date.label }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: date.day })]
			}, date.day))]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "calendar-body",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "time-column",
				children: [
					"8 AM",
					"10 AM",
					"12 PM",
					"2 PM",
					"4 PM",
					"6 PM"
				].map((time) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: time }, time))
			}), week.map((date) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: `day-column ${date.day === 15 ? "today-column" : ""}`,
				children: tasks.filter((task) => task.day === date.day).map((task, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					className: `calendar-task ${categoryTone[task.category]} priority-${task.priority}`,
					style: { top: `${28 + (parseInt(task.time) - 8) * 54 + index * 3}px` },
					onClick: () => onOpen(task),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "task-time",
							children: [task.time, task.endTime ? `–${task.endTime}` : ""]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: task.title }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "task-meta",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: task.category }), task.subtasks.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								task.subtasks.filter((sub) => sub.done).length,
								"/",
								task.subtasks.length,
								" ✓"
							] })]
						})
					]
				}, task.id))
			}, date.day))]
		})]
	});
}
function ListView({ tasks, onOpen }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "list-card",
		children: tasks.map((task) => {
			const progress = task.subtasks.length ? Math.round(task.subtasks.filter((sub) => sub.done).length / task.subtasks.length * 100) : task.status === "done" ? 100 : 0;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				className: "list-task",
				onClick: () => onOpen(task),
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: `status-ring ${task.status}`,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: "check" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "list-main",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: task.title }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: task.description })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: `pill ${categoryTone[task.category]}`,
						children: task.category
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "list-date",
						children: [
							"Aug ",
							task.day,
							" · ",
							task.time
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "progress-value",
						children: [progress, "%"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: "right" })
				]
			}, task.id);
		})
	});
}
function BoardView({ tasks, onOpen, onMove }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "board-grid",
		children: [
			{
				key: "todo",
				title: "To do"
			},
			{
				key: "progress",
				title: "In progress"
			},
			{
				key: "done",
				title: "Done"
			}
		].map((column) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "board-column",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "board-heading",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { className: `board-dot ${column.key}` }), column.title] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: tasks.filter((task) => task.status === column.key).length })]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "board-stack",
				children: tasks.filter((task) => task.status === column.key).map((task) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "board-card",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => onOpen(task),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: `pill ${categoryTone[task.category]}`,
								children: task.category
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: task.title }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", { children: [
								"Aug ",
								task.day,
								" · ",
								task.time
							] })
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
						"aria-label": `Move ${task.title}`,
						value: task.status,
						onChange: (event) => onMove(task.id, event.target.value),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "todo",
								children: "To do"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "progress",
								children: "In progress"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "done",
								children: "Done"
							})
						]
					})]
				}, task.id))
			})]
		}, column.key))
	});
}
function TaskDrawer({ task, close, update }) {
	const completed = task.subtasks.filter((sub) => sub.done).length;
	const progress = task.subtasks.length ? Math.round(completed / task.subtasks.length * 100) : 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "drawer-layer",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			className: "drawer-scrim",
			onClick: close,
			"aria-label": "Close task"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
			className: "task-drawer",
			"aria-label": "Task details",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "drawer-top",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: `pill ${categoryTone[task.category]}`,
						children: task.category
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "icon-button",
						"aria-label": "More options",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: "more" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "icon-button",
						onClick: close,
						"aria-label": "Close",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: "close" })
					})] })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "drawer-content",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "drawer-title",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								className: `status-ring large ${task.status}`,
								onClick: () => update({
									...task,
									status: task.status === "done" ? "todo" : "done"
								}),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: "check" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: task.title }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: task.description })] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "detail-grid",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: "calendar" }), "Date"] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [
									"August ",
									task.day,
									", 2026"
								] })] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: "clock" }), "Time"] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [task.time, task.endTime ? ` – ${task.endTime}` : ""] })] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: "flag" }), "Priority"] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									className: `priority-text ${task.priority}`,
									children: task.priority
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "◉ Category" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: task.category })] })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "drawer-section",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "drawer-section-head",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Subtasks" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
										completed,
										" of ",
										task.subtasks.length
									] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "progress-track",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { style: { width: `${progress}%` } })
								}),
								task.subtasks.map((sub) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "subtask",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "checkbox",
										checked: sub.done,
										onChange: () => update({
											...task,
											subtasks: task.subtasks.map((item) => item.id === sub.id ? {
												...item,
												done: !item.done
											} : item)
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: sub.title })]
								}, sub.id)),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									className: "add-subtask",
									onClick: () => update({
										...task,
										subtasks: [...task.subtasks, {
											id: `${Date.now()}`,
											title: "New subtask",
											done: false
										}]
									}),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: "plus" }), " Add subtask"]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "drawer-section",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "drawer-section-head",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Notes" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Markdown" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "editor-toolbar",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "B" }) }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { children: "I" }) }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { children: "≡" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { children: "❞" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: "link" }) })
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "note-editor",
									contentEditable: true,
									suppressContentEditableWarning: true,
									children: task.description
								})
							]
						}),
						task.email ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "drawer-section",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "drawer-section-head",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Linked email" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Gmail" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "email-card",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "email-avatar",
										children: "MC"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: task.email.subject }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: task.email.sender }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: task.email.date })
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										className: "icon-button",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: "right" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: task.email.snippet }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "email-actions",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
											href: "mailto:?subject=Re:%20Q3%20review",
											children: ["Reply by email ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: "link" })]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: "mail" }), " Open reader"] })]
									})
								]
							})]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							className: "link-email",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: "mail" }), " Link a Gmail message"]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "drawer-footer",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						className: "archive-button",
						onClick: () => update({
							...task,
							archived: !task.archived
						}),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: "archive" }), task.archived ? "Restore task" : "Archive task"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "primary-button",
						onClick: close,
						children: "Done"
					})]
				})
			]
		})]
	});
}
function CommandPalette({ query, setQuery, results, close, open }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "modal-layer",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			className: "modal-scrim",
			onClick: close,
			"aria-label": "Close search"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "command-modal",
			role: "dialog",
			"aria-modal": "true",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "command-input",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: "search" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							autoFocus: true,
							value: query,
							onChange: (event) => setQuery(event.target.value),
							placeholder: "Search tasks, notes, subtasks and mail…"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("kbd", { children: "ESC" })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "command-results",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "result-label",
						children: query ? `${results.length} results` : "Recently opened"
					}), results.slice(0, 6).map((task) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => open(task),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: `result-icon ${categoryTone[task.category]}`,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: "check" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: task.title }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", { children: [
								task.category,
								" · Aug ",
								task.day,
								" · ",
								task.tags.map((tag) => `#${tag}`).join(" ")
							] })] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: "right" })
						]
					}, task.id))]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "command-foot",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "↑↓ Navigate" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "↵ Open" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: "command" }), "K Search anywhere"] })
					]
				})
			]
		})]
	});
}
function QuickCapture({ close, create }) {
	const [title, setTitle] = (0, import_react.useState)("");
	const [category, setCategory] = (0, import_react.useState)("Work");
	const [priority, setPriority] = (0, import_react.useState)("medium");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "modal-layer",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			className: "modal-scrim",
			onClick: close,
			"aria-label": "Close quick capture"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			className: "capture-modal",
			onSubmit: (event) => {
				event.preventDefault();
				if (title.trim()) create(title.trim(), category, 15, priority);
			},
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "capture-head",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "eyebrow",
						children: "Quick capture"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "What needs your attention?" })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "icon-button",
						onClick: close,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: "close" })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					className: "capture-title",
					autoFocus: true,
					value: title,
					onChange: (event) => setTitle(event.target.value),
					placeholder: "Write a task title…"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
					placeholder: "Add a note (optional)",
					rows: 3
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "capture-options",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["Category", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							value: category,
							onChange: (event) => setCategory(event.target.value),
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Work" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Personal" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Ideas" })
							]
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["Priority", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							value: priority,
							onChange: (event) => setPriority(event.target.value),
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "low",
									children: "Low"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "medium",
									children: "Medium"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "high",
									children: "High"
								})
							]
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["When", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "date",
							defaultValue: "2026-08-15"
						})] })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "capture-footer",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
						"Press ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("kbd", { children: "⌘ ↵" }),
						" to save"
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "primary-button",
						type: "submit",
						children: "Add to notebook"
					})]
				})
			]
		})]
	});
}
function EmptyArchive({ onRestore, archive }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "empty-state",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "empty-icon",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: archive ? "archive" : "calendar" })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: archive ? "Nothing archived yet" : "A clear page" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: archive ? "Tasks you archive will stay searchable and appear here." : "There are no tasks in this view." }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				className: "primary-button",
				onClick: onRestore,
				children: archive ? "Back to today" : "Add a task"
			})
		]
	});
}
//#endregion
export { Workspace };
