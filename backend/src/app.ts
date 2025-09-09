// src/app.ts
import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import { connectDB } from "./db";
import { businessRouter } from "./routes/businessRoutes";
import { dashboardRouter } from "./routes/dashboard";
import { debugRouter } from "./routes/debug";
import { projectsRouter } from "./routes/projects";

const app = express();

// security + body parsing
app.use(helmet());
app.use(
  cors({
    origin: ["http://localhost:5173", "https://qai-ai.vercel.app"],
    credentials: true,
  })
);
app.use(express.json({ limit: "10mb" }));

// Mount routes — keep consistent route prefixes
app.use("/debug", debugRouter);
app.use("/api/projects", projectsRouter); // use /api/projects for serverless mounting
app.use("/api/business", businessRouter);
app.use("/dashboard", dashboardRouter);

app.get("/api/health", (_req, res) => res.json({ ok: true }));

// export a function to initialize DB when desired (serverless doesn't auto-run top-level awaits reliably)
export async function init(): Promise<void> {
  await connectDB();
}

export default app;

