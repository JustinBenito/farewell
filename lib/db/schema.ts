import { sqliteTable, text, integer } from 'drizzle-orm/sqlite-core'
import { sql } from 'drizzle-orm'

export const users = sqliteTable('users', {
  id: text('id').primaryKey(),
  clerkId: text('clerk_id').unique().notNull(),
  email: text('email').unique().notNull(),
  name: text('name'),
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull().default(sql`(unixepoch())`),
  updatedAt: integer('updated_at', { mode: 'timestamp' }).notNull().default(sql`(unixepoch())`),
})

export const letters = sqliteTable('letters', {
  id: text('id').primaryKey(),
  recipientEmail: text('recipient_email').notNull(),
  recipientName: text('recipient_name').notNull(),
  message: text('message').notNull(),
  isRead: integer('is_read', { mode: 'boolean' }).default(false).notNull(),
  readAt: integer('read_at', { mode: 'timestamp' }),
  sentAt: integer('sent_at', { mode: 'timestamp' }).notNull().default(sql`(unixepoch())`),
  senderId: text('sender_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  recipientId: text('recipient_id').references(() => users.id, { onDelete: 'set null' }),
  batchId: text('batch_id').notNull(),
  emailSent: integer('email_sent', { mode: 'boolean' }).default(false).notNull(),
  emailSentAt: integer('email_sent_at', { mode: 'timestamp' }),
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull().default(sql`(unixepoch())`),
})

export const emailLogs = sqliteTable('email_logs', {
  id: text('id').primaryKey(),
  letterId: text('letter_id').notNull(),
  recipientEmail: text('recipient_email').notNull(),
  status: text('status', { enum: ['pending', 'sent', 'failed', 'bounced'] }).notNull(),
  resendId: text('resend_id'),
  error: text('error'),
  sentAt: integer('sent_at', { mode: 'timestamp' }).notNull().default(sql`(unixepoch())`),
})

export type User = typeof users.$inferSelect
export type NewUser = typeof users.$inferInsert
export type Letter = typeof letters.$inferSelect
export type NewLetter = typeof letters.$inferInsert
export type EmailLog = typeof emailLogs.$inferSelect
export type NewEmailLog = typeof emailLogs.$inferInsert
