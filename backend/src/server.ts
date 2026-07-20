import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import {connectDB} from "./config/db";

import authRoutes from "./routers/auth.routes";
import profileRoutes from "./routers/profile.routes";
import reflectionRoutes from "./routers/reflection.routes";
import habitRoutes from "./routers/habit.routes";
import aiRoutes from "./routers/ai.routes";
const app =express();
dotenv.config();

connectDB();
app.use(cors());
app.use(express.json());

app.get("/",(req,res)=>{
    res.send("Backend Runnning");
});

app.use("/api/auth",authRoutes);
app.use("/api/profile",profileRoutes);
app.use("/api/habit",habitRoutes);
app.use("/api/reflection",reflectionRoutes);
app.use("/api/ai", aiRoutes);

app.listen(5000,()=>{
    console.log("Server Running");
});