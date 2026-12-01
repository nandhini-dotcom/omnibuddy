import env from "./config/env.js"; // must stay first: loads .env
import app from "./app.js";

const server = app.listen(env.port, () => {
  console.log("=====================================");
  console.log(" OmniBuddy AI Server is running");
  console.log(` Environment : ${env.nodeEnv}`);
  console.log(` URL         : http://localhost:${env.port}`);
  console.log(` Health check: http://localhost:${env.port}/api/health`);
  console.log("=====================================");
});

server.on("error", (error) => {
  if (error.code === "EADDRINUSE") {
    console.error(
      `Port ${env.port} is already in use. Close the other program or change PORT in server/.env`
    );
  } else {
    console.error("Server failed to start:", error.message);
  }
  process.exit(1);
});

const shutdown = (signal) => {
  console.log(`\n${signal} received. Shutting down...`);
  server.close(() => process.exit(0));
};

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));

process.on("unhandledRejection", (reason) => {
  console.error("Unhandled promise rejection:", reason);
});