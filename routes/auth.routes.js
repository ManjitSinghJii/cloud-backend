import { Router } from "express";
import { login, signup } from "../controllers/auth.controller.js";

const UserRouter = Router()

UserRouter.post('/signup', signup)
UserRouter.post('/login', login)

export default UserRouter