import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import  postreRouter from "./src/routes/postre.routes.js";
import authRoutes from  "./src/routes/auth.routes.js";
import analyticsRoutes, { ensureAnalyticsTables } from "./src/routes/analytics.routes.js";
import currencyRoutes from "./src/routes/currency.routes.js";
dotenv.config();

if (!process.env.JWT_SECRET) {
  throw new Error("JWT_SECRET is required");
}

const app= express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());


app.use('/api/postres', postreRouter);
app.use('/api/auth', authRoutes);
app.use('/api/analytics', analyticsRoutes);
app.use('/api/currency', currencyRoutes);

ensureAnalyticsTables().catch((error) => {
  console.error("No se pudieron preparar las tablas de analítica:", error);
});

app.get("/",(req,res)=>{
    res.json({ message: "¡Servidor de Pastelería Delicias del Sol activo!" })
})

app.listen(PORT,()=>{
    console.log("Server running");
})

