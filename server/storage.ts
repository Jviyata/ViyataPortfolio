import { 
  users, type User, type InsertUser,
  projects, type Project, type InsertProject,
  contacts, type Contact, type InsertContact,
  visitors, type Visitor, type InsertVisitor,
  pageViews, type PageView, type InsertPageView
} from "@shared/schema";
import { eq, desc, count, sql } from "drizzle-orm";

// Lazy import of db to avoid connection issues during startup
let db: any;
async function getDb() {
  if (!db) {
    const { db: dbInstance } = await import("./db");
    db = dbInstance;
  }
  return db;
}

// Storage interface
export interface IStorage {
  // User methods
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Project methods
  getProject(id: number): Promise<Project | undefined>;
  getAllProjects(): Promise<Project[]>;
  createProject(project: InsertProject): Promise<Project>;
  
  // Contact methods
  createContact(contact: InsertContact & { createdAt: string }): Promise<Contact>;
  getAllContacts(): Promise<Contact[]>;
  
  // Analytics methods
  createVisitor(visitor: InsertVisitor & { createdAt: string }): Promise<Visitor>;
  createPageView(pageView: InsertPageView & { timestamp: string }): Promise<PageView>;
  getVisitorStats(timeRange: string): Promise<any>;
  getRecentVisitors(limit: number): Promise<any[]>;
  getTopPages(timeRange: string): Promise<any[]>;
}

export class DatabaseStorage implements IStorage {
  // User methods
  async getUser(id: number): Promise<User | undefined> {
    const database = await getDb();
    const [user] = await database.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const database = await getDb();
    const [user] = await database.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const database = await getDb();
    const [user] = await database
      .insert(users)
      .values(insertUser)
      .returning();
    return user;
  }
  
  // Project methods
  async getProject(id: number): Promise<Project | undefined> {
    const database = await getDb();
    const [project] = await database.select().from(projects).where(eq(projects.id, id));
    return project || undefined;
  }
  
  async getAllProjects(): Promise<Project[]> {
    const database = await getDb();
    return await database.select().from(projects);
  }
  
  async createProject(insertProject: InsertProject): Promise<Project> {
    const database = await getDb();
    const [project] = await database
      .insert(projects)
      .values(insertProject)
      .returning();
    return project;
  }
  
  // Contact methods
  async createContact(insertContact: InsertContact & { createdAt: string }): Promise<Contact> {
    const database = await getDb();
    const [contact] = await database
      .insert(contacts)
      .values({
        ...insertContact,
        subject: insertContact.subject || null
      })
      .returning();
    return contact;
  }

  async getAllContacts(): Promise<Contact[]> {
    const database = await getDb();
    return await database.select().from(contacts).orderBy(desc(contacts.createdAt));
  }

  // Analytics methods
  async createVisitor(insertVisitor: InsertVisitor & { createdAt: string }): Promise<Visitor> {
    const database = await getDb();
    const [visitor] = await database
      .insert(visitors)
      .values(insertVisitor)
      .returning();
    return visitor;
  }

  async createPageView(insertPageView: InsertPageView & { timestamp: string }): Promise<PageView> {
    const database = await getDb();
    const [pageView] = await database
      .insert(pageViews)
      .values(insertPageView)
      .returning();
    return pageView;
  }

  async getVisitorStats(timeRange: string): Promise<any> {
    const now = new Date();
    let startDate = new Date();
    
    switch(timeRange) {
      case '24h':
        startDate.setHours(now.getHours() - 24);
        break;
      case '7d':
        startDate.setDate(now.getDate() - 7);
        break;
      case '30d':
        startDate.setDate(now.getDate() - 30);
        break;
      case '3m':
        startDate.setMonth(now.getMonth() - 3);
        break;
      default:
        startDate.setDate(now.getDate() - 7);
    }

    const startDateStr = startDate.toISOString();

    const database = await getDb();
    
    const totalVisitors = await database
      .select({ count: count() })
      .from(visitors)
      .where(sql`${visitors.createdAt} >= ${startDateStr}`);

    const uniqueVisitors = await database
      .selectDistinct({ sessionId: visitors.sessionId })
      .from(visitors)
      .where(sql`${visitors.createdAt} >= ${startDateStr}`);

    const totalPageViews = await database
      .select({ count: count() })
      .from(pageViews)
      .where(sql`${pageViews.timestamp} >= ${startDateStr}`);

    return {
      totalVisitors: totalVisitors[0]?.count || 0,
      uniqueVisitors: uniqueVisitors.length || 0,
      pageViews: totalPageViews[0]?.count || 0,
      avgSessionTime: '2m 34s'
    };
  }

  async getRecentVisitors(limit: number): Promise<any[]> {
    const database = await getDb();
    const recentPageViews = await database
      .select({
        id: pageViews.sessionId,
        page: pageViews.page,
        timestamp: pageViews.timestamp,
        location: visitors.location
      })
      .from(pageViews)
      .innerJoin(visitors, eq(pageViews.sessionId, visitors.sessionId))
      .orderBy(desc(pageViews.timestamp))
      .limit(limit);

    return recentPageViews;
  }

  async getTopPages(timeRange: string): Promise<any[]> {
    const now = new Date();
    let startDate = new Date();
    
    switch(timeRange) {
      case '24h':
        startDate.setHours(now.getHours() - 24);
        break;
      case '7d':
        startDate.setDate(now.getDate() - 7);
        break;
      case '30d':
        startDate.setDate(now.getDate() - 30);
        break;
      case '3m':
        startDate.setMonth(now.getMonth() - 3);
        break;
      default:
        startDate.setDate(now.getDate() - 7);
    }

    const startDateStr = startDate.toISOString();

    const database = await getDb();
    const topPages = await database
      .select({
        page: pageViews.page,
        views: count(pageViews.page)
      })
      .from(pageViews)
      .where(sql`${pageViews.timestamp} >= ${startDateStr}`)
      .groupBy(pageViews.page)
      .orderBy(desc(count(pageViews.page)))
      .limit(10);

    return topPages;
  }
}

export const storage = new DatabaseStorage();
