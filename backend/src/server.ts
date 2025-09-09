// src/server.ts
import app, { init } from "./app";

async function start() {
  try {
    // Initialize DB connection
    await init();

    const port = Number(process.env.PORT || 5001);
    app.listen(port, () => {
      console.log(`🚀 API listening on http://localhost:${port}`);
    });
  } catch (err) {
    console.error("❌ Failed to start server:", err);
    process.exit(1);
  }
}

start();
