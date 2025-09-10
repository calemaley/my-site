import "dotenv/config";
import express from "express";
import cors from "cors";
import { handleDemo } from "./routes/demo";

export function createServer() {
  const app = express();

  // In-memory stores (ephemeral)
  type Contact = {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    company?: string;
    message: string;
    ts: number;
  };
  type Newsletter = { id: string; email: string; ts: number };

  const contacts: Contact[] = [];
  const newsletters: Newsletter[] = [];
  let totalVisits = 0;
  const sessions = new Map<string, number>(); // sid -> lastSeen ms
  const sseClients = new Set<express.Response>();

  const now = () => Date.now();
  const pruneIntervalMs = 30_000;
  const onlineWindowMs = 45_000; // if no heartbeat in 45s, consider offline

  const stats = () => ({
    contacts: { count: contacts.length, latest: contacts.slice(-5).reverse() },
    newsletters: {
      count: newsletters.length,
      latest: newsletters.slice(-5).reverse(),
    },
    visits: { total: totalVisits, online: countOnline() },
  });

  const countOnline = () => {
    const t = now();
    let n = 0;
    sessions.forEach((last) => {
      if (t - last <= onlineWindowMs) n++;
    });
    return n;
  };

  const broadcast = () => {
    const data = `data: ${JSON.stringify({ type: "stats", payload: stats() })}\n\n`;
    for (const res of sseClients) {
      try {
        res.write(data);
      } catch {}
    }
  };

  setInterval(() => {
    const t = now();
    let changed = false;
    sessions.forEach((last, sid) => {
      if (t - last > onlineWindowMs) {
        sessions.delete(sid);
        changed = true;
      }
    });
    if (changed) broadcast();
  }, pruneIntervalMs).unref?.();

  // Middleware
  app.use(cors());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Example API routes
  app.get("/api/ping", (_req, res) => {
    const ping = process.env.PING_MESSAGE ?? "ping";
    res.json({ message: ping });
  });

  app.get("/api/demo", handleDemo);

  // Tracking API
  app.post("/api/track/contact", (req, res) => {
    const { firstName, lastName, email, company, message } = req.body || {};
    if (!firstName || !lastName || !email || !message) {
      return res.status(400).json({ error: "Missing required fields" });
    }
    const item: Contact = {
      id: Math.random().toString(36).slice(2),
      firstName,
      lastName,
      email,
      company,
      message,
      ts: now(),
    };
    contacts.push(item);
    broadcast();
    res.json({ ok: true });
  });

  app.post("/api/track/newsletter", (req, res) => {
    const { email } = req.body || {};
    if (!email) return res.status(400).json({ error: "Missing email" });
    const item: Newsletter = {
      id: Math.random().toString(36).slice(2),
      email,
      ts: now(),
    };
    newsletters.push(item);
    broadcast();
    res.json({ ok: true });
  });

  app.post("/api/track/visit", (req, res) => {
    const { sid } = req.body || {};
    if (!sid) return res.status(400).json({ error: "Missing sid" });
    totalVisits += 1;
    sessions.set(sid, now());
    broadcast();
    res.json({ ok: true });
  });

  app.post("/api/track/heartbeat", (req, res) => {
    const { sid } = req.body || {};
    if (!sid) return res.status(400).json({ error: "Missing sid" });
    sessions.set(sid, now());
    res.json({ ok: true });
  });

  const ADMIN_TOKEN = Buffer.from(
    `calebfundi908Q@2025:calebfundi908Q@2026`,
  ).toString("base64");
  const isAuthed = (req: express.Request) => {
    const hdr = String(req.headers["x-admin-token"] || "");
    const q = String((req.query?.token as string) || "");
    return hdr === ADMIN_TOKEN || q === ADMIN_TOKEN;
  };

  app.get("/api/track/stats", (req, res) => {
    if (!isAuthed(req)) return res.status(401).json({ error: "unauthorized" });
    res.json(stats());
  });

  app.get("/api/track/stream", (req, res) => {
    if (!isAuthed(req)) return res.status(401).end();
    res.setHeader("Content-Type", "text/event-stream");
    res.setHeader("Cache-Control", "no-cache");
    res.setHeader("Connection", "keep-alive");
    res.flushHeaders?.();
    sseClients.add(res);
    res.write(
      `data: ${JSON.stringify({ type: "stats", payload: stats() })}\n\n`,
    );
    req.on("close", () => {
      sseClients.delete(res);
      res.end();
    });
  });

  return app;
}
