import express, { type Express, type Request, type Response } from "express";
import employeesRouter from "./routes/employees";

const app: Express = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/employees", employeesRouter);

app.get("/", (_req: Request, res: Response) => {
  res.json({ message: "Hello from Express + TypeScript! 🚀" });
});

app.get("/health", (_req: Request, res: Response) => {
  res.json({ status: "ok", uptime: process.uptime() });
});

export default app;
