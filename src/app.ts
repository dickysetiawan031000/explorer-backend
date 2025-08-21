import Elysia from "elysia";
import { v1Routes } from "./routes/v1.routes";
import cors from "@elysiajs/cors";

export const app = new Elysia()
    .use(cors({ origin: process.env.ORIGIN ?? "*" }))
    .get("/health", () => ({ ok: true }))
    .use((a) => v1Routes(a));
