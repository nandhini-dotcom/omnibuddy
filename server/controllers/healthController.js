import env from "../config/env.js";

export const getHealth = (req, res) => {
  res.status(200).json({
    success: true,
    service: "OmniBuddy AI Server",
    status: "running",
    environment: env.nodeEnv,
    uptimeSeconds: Math.round(process.uptime()),
    timestamp: new Date().toISOString(),
  });
};