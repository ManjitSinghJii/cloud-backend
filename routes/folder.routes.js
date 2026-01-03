import { Router } from "express";
import protect from "../middlewares/auth.middlewares.js";
import { createFolder, deleteFolder, getFolder } from "../controllers/folder.controller.js";

const FolderRouter = Router()

FolderRouter.post("/", protect, createFolder)
FolderRouter.get("/", protect, getFolder)
FolderRouter.delete("/:id", protect, deleteFolder)

export default FolderRouter