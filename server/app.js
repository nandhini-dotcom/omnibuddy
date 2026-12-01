import express from "express";
import cors from "cors";
import helmet from "helmet";
import env from "./config/env.js";
import healthRoutes from "./routes/healthRoutes.js";
import notFound from "./middleware/notFound.js";
import errorHandler from "./middleware/errorHandler.js";

const app = express();

// Security headers
app.use(helmet());

// Only our own frontend may call this API from a browser
app.use(
  cors({
    origin: env.clientUrl,
    credentials: true,
  })
);

// Read JSON and form bodies
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/api/health", healthRoutes);

// Must come AFTER all routes
app.use(notFound);
app.use(errorHandler);

export default app;