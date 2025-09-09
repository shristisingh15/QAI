// api/index.ts
import serverless from "serverless-http";
import app, { init } from "../src/app";
import dotenv from "dotenv";

// Load .env for local vercel dev; Vercel itself uses dashboard env vars
dotenv.config();

// Initialize DB connection once on cold-start (best-effort; errors will be logged)
let dbInitialized = false;
async function maybeInitDB() {
  if (!dbInitialized) {
    try {
      await init();
      dbInitialized = true;
      // eslint-disable-next-line no-console
      console.log("DB initialized (serverless cold start).");
    } catch (err) {
      // eslint-disable-next-line no-console
      console.warn("DB initialization failed in serverless environment:", err);
    }
  }
}

// call maybeInitDB on module load (cold start)
maybeInitDB().catch((e) => {
  // swallow — request handlers can still try to use DB and fail gracefully
  console.warn("DB init warning:", e);
});

export default app;
export const handler = serverless(app);
