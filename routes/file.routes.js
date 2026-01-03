import {Router} from "express";
import protect from "../middlewares/auth.middlewares.js";
import upload from "../middlewares/upload.middlewares.js";
import { downloadFile, getFiles, uploadFile } from "../controllers/file.controller.js";

const FileRouter = Router()

FileRouter.post("/upload", protect, upload.single("file"), uploadFile)
FileRouter.get("/", protect, getFiles)
FileRouter.get("/download/:id", protect, downloadFile)

export default FileRouter