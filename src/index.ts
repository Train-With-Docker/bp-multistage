import cors from "cors";
import dotenv from "dotenv";
import express, { Request, Response } from "express";
import helmet from "helmet";
import winston from "winston";

dotenv.config();

// ============================================================
// Logger configuration
// ============================================================
const logger = winston.createLogger({
  level: process.env.LOG_LEVEL || "info",
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.printf(({ timestamp, level, message }) => {
      return `${timestamp} [${level.toUpperCase()}] ${message}`;
    })
  ),
  transports: [new winston.transports.Console()],
});

// ============================================================
// Express application
// ============================================================
const app = express();
const PORT = parseInt(process.env.PORT || "3000", 10);
const VERSION = "1.0.0";

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());

// ============================================================
// Routes
// ============================================================
app.get("/", (_req: Request, res: Response) => {
  res.json({
    message: "Welcome to bp-multistage API",
    version: VERSION,
    docs: "GET /health for health check",
  });
});

app.get("/health", (_req: Request, res: Response) => {
  res.json({ status: "ok", version: VERSION });
});

app.get("/info", (_req: Request, res: Response) => {
  res.json({
    name: "bp-multistage",
    version: VERSION,
    node: process.version,
    environment: process.env.NODE_ENV || "development",
    uptime: Math.floor(process.uptime()),
  });
});

// 404 handler
app.use((_req: Request, res: Response) => {
  res.status(404).json({ error: "Not found" });
});

// ============================================================
// Start server
// ============================================================
app.listen(PORT, () => {
  logger.info(`Server started on port ${PORT}`);
  logger.info(`Version: ${VERSION}`);
  logger.info(`Environment: ${process.env.NODE_ENV || "development"}`);
  logger.info(`Health check: http://localhost:${PORT}/health`);
});

export default app;
