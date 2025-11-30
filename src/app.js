import express from "express";
import indexRoutes from "./routes/index.js";
import apiRoutes from "./routes/apiRoutes.js";

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/", indexRoutes);
app.use("/api", apiRoutes);

export default app;