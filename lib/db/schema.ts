import {
  pgTable,
  serial,
  text,
  integer,
  boolean,
  timestamp,
} from "drizzle-orm/pg-core";

export const clients = pgTable("clients", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  category: text("category").notNull(),
  logoUrl: text("logo_url"),
  description: text("description"),
  role: text("role"),
  impact: text("impact"),
  heroImageUrl: text("hero_image_url"),
  order: integer("order").default(0),
  isVisible: boolean("is_visible").default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const clientImages = pgTable("client_images", {
  id: serial("id").primaryKey(),
  clientId: integer("client_id")
    .notNull()
    .references(() => clients.id, { onDelete: "cascade" }),
  url: text("url").notNull(),
  altText: text("alt_text"),
  order: integer("order").default(0),
  category: text("category"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const clientContributions = pgTable("client_contributions", {
  id: serial("id").primaryKey(),
  clientId: integer("client_id")
    .notNull()
    .references(() => clients.id, { onDelete: "cascade" }),
  label: text("label").notNull(),
});

export const reviews = pgTable("reviews", {
  id: serial("id").primaryKey(),
  clientId: integer("client_id").references(() => clients.id),
  reviewerName: text("reviewer_name").notNull(),
  reviewerTitle: text("reviewer_title"),
  avatarUrl: text("avatar_url"),
  avatarInitials: text("avatar_initials"),
  avatarColor: text("avatar_color").default("#2563eb"),
  rating: integer("rating").default(5),
  shortQuote: text("short_quote"),
  fullReview: text("full_review"),
  isVisible: boolean("is_visible").default(true),
  order: integer("order").default(0),
  createdAt: timestamp("created_at").defaultNow(),
});

export const contactMessages = pgTable("contact_messages", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  subject: text("subject"),
  message: text("message").notNull(),
  isRead: boolean("is_read").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});
