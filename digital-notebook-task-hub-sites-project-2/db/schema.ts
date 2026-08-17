import { index, integer, primaryKey, sqliteTable, text, uniqueIndex } from "drizzle-orm/sqlite-core";

export const users = sqliteTable("users", {
  id: text("id").primaryKey(),
  email: text("email").notNull(),
  name: text("name"),
  image: text("image"),
  googleAccessToken: text("google_access_token"),
  googleRefreshToken: text("google_refresh_token"),
  createdAt: integer("created_at", { mode: "timestamp" }).notNull(),
  updatedAt: integer("updated_at", { mode: "timestamp" }).notNull(),
}, (table) => [uniqueIndex("users_email_unique").on(table.email)]);

export const categories = sqliteTable("categories", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  color: text("color"),
  userId: text("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  createdAt: integer("created_at", { mode: "timestamp" }).notNull(),
}, (table) => [index("categories_user_idx").on(table.userId)]);

export const tags = sqliteTable("tags", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  userId: text("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
}, (table) => [uniqueIndex("tags_user_name_unique").on(table.userId, table.name)]);

export const tasks = sqliteTable("tasks", {
  id: text("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description"),
  priority: text("priority", { enum: ["LOW", "MEDIUM", "HIGH"] }).notNull().default("MEDIUM"),
  status: text("status", { enum: ["TODO", "IN_PROGRESS", "DONE"] }).notNull().default("TODO"),
  startDate: integer("start_date", { mode: "timestamp" }).notNull(),
  dueDate: integer("due_date", { mode: "timestamp" }),
  isArchived: integer("is_archived", { mode: "boolean" }).notNull().default(false),
  userId: text("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  categoryId: text("category_id").references(() => categories.id, { onDelete: "set null" }),
  createdAt: integer("created_at", { mode: "timestamp" }).notNull(),
  updatedAt: integer("updated_at", { mode: "timestamp" }).notNull(),
}, (table) => [index("tasks_user_archive_idx").on(table.userId, table.isArchived), index("tasks_dates_idx").on(table.startDate, table.dueDate)]);

export const subTasks = sqliteTable("sub_tasks", {
  id: text("id").primaryKey(),
  title: text("title").notNull(),
  isCompleted: integer("is_completed", { mode: "boolean" }).notNull().default(false),
  taskId: text("task_id").notNull().references(() => tasks.id, { onDelete: "cascade" }),
}, (table) => [index("sub_tasks_task_idx").on(table.taskId)]);

export const taskLinks = sqliteTable("task_links", {
  id: text("id").primaryKey(),
  url: text("url").notNull(),
  title: text("title"),
  taskId: text("task_id").notNull().references(() => tasks.id, { onDelete: "cascade" }),
});

export const gmailThreads = sqliteTable("gmail_threads", {
  id: text("id").primaryKey(),
  messageId: text("message_id").notNull(),
  subject: text("subject").notNull(),
  sender: text("sender").notNull(),
  snippet: text("snippet").notNull(),
  bodyHtml: text("body_html"),
  receivedAt: integer("received_at", { mode: "timestamp" }).notNull(),
  taskId: text("task_id").notNull().references(() => tasks.id, { onDelete: "cascade" }),
}, (table) => [index("gmail_threads_task_idx").on(table.taskId)]);

export const taskTags = sqliteTable("task_tags", {
  taskId: text("task_id").notNull().references(() => tasks.id, { onDelete: "cascade" }),
  tagId: text("tag_id").notNull().references(() => tags.id, { onDelete: "cascade" }),
}, (table) => [primaryKey({ columns: [table.taskId, table.tagId] })]);
