import dotenv from "dotenv"
dotenv.config()

import express from "express";
import connectDB from "./config/db.js";
import morgan from "morgan";
import cors from "cors"
import UserRouter from "./routes/auth.routes.js";
import FolderRouter from "./routes/folder.routes.js";
import FileRouter from "./routes/file.routes.js";

connectDB()

const app = express()
app.listen(process.env.PORT || 5000, ()=> console.log(`server run port ${process.env.PORT}`))

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use(morgan("dev"))
app.use(express.json())
app.use(express.urlencoded({extended: false}))
app.use('/api', UserRouter)
app.use("/api/folders", FolderRouter)
app.use("/api/files", FileRouter)