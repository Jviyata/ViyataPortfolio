import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertProjectSchema, insertContactSchema, insertVisitorSchema, insertPageViewSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // API routes for Projects
  app.get("/api/projects", async (req, res) => {
    try {
      const projects = await storage.getAllProjects();
      res.json(projects);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch projects" });
    }
  });

  app.get("/api/projects/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ message: "Invalid project ID" });
      }
      
      const project = await storage.getProject(id);
      if (!project) {
        return res.status(404).json({ message: "Project not found" });
      }
      
      res.json(project);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch project" });
    }
  });

  app.post("/api/projects", async (req, res) => {
    try {
      const validation = insertProjectSchema.safeParse(req.body);
      if (!validation.success) {
        return res.status(400).json({ message: "Invalid project data", errors: validation.error.format() });
      }
      
      const newProject = await storage.createProject(validation.data);
      res.status(201).json(newProject);
    } catch (error) {
      res.status(500).json({ message: "Failed to create project" });
    }
  });

  // API routes for Contacts
  app.post("/api/contacts", async (req, res) => {
    try {
      const validation = insertContactSchema.safeParse(req.body);
      if (!validation.success) {
        return res.status(400).json({ message: "Invalid contact data", errors: validation.error.format() });
      }
      
      const newContact = await storage.createContact({
        ...validation.data,
        createdAt: new Date().toISOString()
      });
      
      res.status(201).json({ message: "Contact message sent successfully" });
    } catch (error) {
      res.status(500).json({ message: "Failed to send contact message" });
    }
  });

  // Analytics API routes
  app.get("/api/contacts", async (req, res) => {
    try {
      const contacts = await storage.getAllContacts();
      res.json(contacts);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch contacts" });
    }
  });

  app.get("/api/analytics", async (req, res) => {
    try {
      const timeRange = req.query.range as string || '7d';
      const stats = await storage.getVisitorStats(timeRange);
      const recentVisitors = await storage.getRecentVisitors(10);
      const topPages = await storage.getTopPages(timeRange);
      
      res.json({
        ...stats,
        recentVisitors,
        topPages
      });
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch analytics" });
    }
  });

  app.post("/api/analytics/visitor", async (req, res) => {
    try {
      const validation = insertVisitorSchema.safeParse(req.body);
      if (!validation.success) {
        return res.status(400).json({ message: "Invalid visitor data", errors: validation.error.format() });
      }
      
      await storage.createVisitor({
        ...validation.data,
        createdAt: new Date().toISOString()
      });
      
      res.status(201).json({ message: "Visitor tracked" });
    } catch (error) {
      res.status(500).json({ message: "Failed to track visitor" });
    }
  });

  app.post("/api/analytics/pageview", async (req, res) => {
    try {
      const validation = insertPageViewSchema.safeParse(req.body);
      if (!validation.success) {
        return res.status(400).json({ message: "Invalid page view data", errors: validation.error.format() });
      }
      
      await storage.createPageView({
        ...validation.data,
        timestamp: new Date().toISOString()
      });
      
      res.status(201).json({ message: "Page view tracked" });
    } catch (error) {
      res.status(500).json({ message: "Failed to track page view" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
