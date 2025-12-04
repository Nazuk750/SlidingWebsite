import type { Express, Request, Response } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import bcrypt from "bcrypt";
import { insertUserSchema, insertNoteSchema, insertTaskSchema, insertContactSchema, loginSchema } from "@shared/schema";
import { z } from "zod";

const requireAuth = (req: Request, res: Response, next: () => void) => {
  if (!req.session.userId) {
    return res.status(401).json({ message: "Unauthorized" });
  }
  next();
};

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  // Auth routes
  app.post("/api/auth/register", async (req, res) => {
    try {
      const parsed = insertUserSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ message: "Invalid data", errors: parsed.error.errors });
      }

      const { name, email, password } = parsed.data;

      const existingUser = await storage.getUserByEmail(email);
      if (existingUser) {
        return res.status(400).json({ message: "Email already registered" });
      }

      const hashedPassword = await bcrypt.hash(password, 10);
      const user = await storage.createUser({ name, email, password: hashedPassword });

      req.session.userId = user.id;

      res.status(201).json({ 
        user: { id: user.id, name: user.name, email: user.email } 
      });
    } catch (error) {
      console.error("Registration error:", error);
      res.status(500).json({ message: "Server error" });
    }
  });

  app.post("/api/auth/login", async (req, res) => {
    try {
      const parsed = loginSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ message: "Invalid data", errors: parsed.error.errors });
      }

      const { email, password } = parsed.data;

      const user = await storage.getUserByEmail(email);
      if (!user) {
        return res.status(401).json({ message: "Invalid email or password" });
      }

      const validPassword = await bcrypt.compare(password, user.password);
      if (!validPassword) {
        return res.status(401).json({ message: "Invalid email or password" });
      }

      req.session.userId = user.id;

      res.json({ 
        user: { id: user.id, name: user.name, email: user.email } 
      });
    } catch (error) {
      console.error("Login error:", error);
      res.status(500).json({ message: "Server error" });
    }
  });

  app.get("/api/auth/me", async (req, res) => {
    try {
      if (!req.session.userId) {
        return res.status(401).json({ message: "Not authenticated" });
      }

      const user = await storage.getUser(req.session.userId);
      if (!user) {
        return res.status(401).json({ message: "User not found" });
      }

      res.json({ id: user.id, name: user.name, email: user.email });
    } catch (error) {
      console.error("Auth check error:", error);
      res.status(500).json({ message: "Server error" });
    }
  });

  app.post("/api/auth/logout", (req, res) => {
    req.session.destroy((err) => {
      if (err) {
        return res.status(500).json({ message: "Logout failed" });
      }
      res.json({ message: "Logged out successfully" });
    });
  });

  // Notes routes
  app.get("/api/notes", requireAuth, async (req, res) => {
    try {
      const notes = await storage.getNotesByUserId(req.session.userId!);
      res.json(notes);
    } catch (error) {
      console.error("Get notes error:", error);
      res.status(500).json({ message: "Server error" });
    }
  });

  app.post("/api/notes", requireAuth, async (req, res) => {
    try {
      const { title, content } = req.body;
      
      if (!title || !content) {
        return res.status(400).json({ message: "Title and content required" });
      }

      const note = await storage.createNote({
        userId: req.session.userId!,
        title,
        content,
      });

      res.status(201).json(note);
    } catch (error) {
      console.error("Create note error:", error);
      res.status(500).json({ message: "Server error" });
    }
  });

  app.put("/api/notes/:id", requireAuth, async (req, res) => {
    try {
      const noteId = parseInt(req.params.id);
      const { title, content } = req.body;

      const existingNote = await storage.getNote(noteId);
      if (!existingNote) {
        return res.status(404).json({ message: "Note not found" });
      }

      if (existingNote.userId !== req.session.userId) {
        return res.status(403).json({ message: "Forbidden" });
      }

      const note = await storage.updateNote(noteId, { title, content });
      res.json(note);
    } catch (error) {
      console.error("Update note error:", error);
      res.status(500).json({ message: "Server error" });
    }
  });

  app.delete("/api/notes/:id", requireAuth, async (req, res) => {
    try {
      const noteId = parseInt(req.params.id);

      const existingNote = await storage.getNote(noteId);
      if (!existingNote) {
        return res.status(404).json({ message: "Note not found" });
      }

      if (existingNote.userId !== req.session.userId) {
        return res.status(403).json({ message: "Forbidden" });
      }

      await storage.deleteNote(noteId);
      res.json({ message: "Note deleted" });
    } catch (error) {
      console.error("Delete note error:", error);
      res.status(500).json({ message: "Server error" });
    }
  });

  // Tasks routes
  app.get("/api/tasks", requireAuth, async (req, res) => {
    try {
      const tasks = await storage.getTasksByUserId(req.session.userId!);
      res.json(tasks);
    } catch (error) {
      console.error("Get tasks error:", error);
      res.status(500).json({ message: "Server error" });
    }
  });

  app.post("/api/tasks", requireAuth, async (req, res) => {
    try {
      const { title } = req.body;
      
      if (!title) {
        return res.status(400).json({ message: "Title required" });
      }

      const task = await storage.createTask({
        userId: req.session.userId!,
        title,
      });

      res.status(201).json(task);
    } catch (error) {
      console.error("Create task error:", error);
      res.status(500).json({ message: "Server error" });
    }
  });

  app.put("/api/tasks/:id", requireAuth, async (req, res) => {
    try {
      const taskId = parseInt(req.params.id);
      const { completed, title } = req.body;

      const existingTask = await storage.getTask(taskId);
      if (!existingTask) {
        return res.status(404).json({ message: "Task not found" });
      }

      if (existingTask.userId !== req.session.userId) {
        return res.status(403).json({ message: "Forbidden" });
      }

      const updates: { completed?: boolean; title?: string } = {};
      if (typeof completed === "boolean") updates.completed = completed;
      if (title) updates.title = title;

      const task = await storage.updateTask(taskId, updates);
      res.json(task);
    } catch (error) {
      console.error("Update task error:", error);
      res.status(500).json({ message: "Server error" });
    }
  });

  app.delete("/api/tasks/:id", requireAuth, async (req, res) => {
    try {
      const taskId = parseInt(req.params.id);

      const existingTask = await storage.getTask(taskId);
      if (!existingTask) {
        return res.status(404).json({ message: "Task not found" });
      }

      if (existingTask.userId !== req.session.userId) {
        return res.status(403).json({ message: "Forbidden" });
      }

      await storage.deleteTask(taskId);
      res.json({ message: "Task deleted" });
    } catch (error) {
      console.error("Delete task error:", error);
      res.status(500).json({ message: "Server error" });
    }
  });

  // Contact route
  app.post("/api/contact", async (req, res) => {
    try {
      const parsed = insertContactSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ message: "Invalid data", errors: parsed.error.errors });
      }

      const contact = await storage.createContact(parsed.data);
      res.status(201).json({ message: "Message sent successfully", id: contact.id });
    } catch (error) {
      console.error("Contact error:", error);
      res.status(500).json({ message: "Server error" });
    }
  });

  return httpServer;
}
