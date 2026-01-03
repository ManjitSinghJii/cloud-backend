import UserModel from "../models/user.model.js";
import jwt from "jsonwebtoken"

export const signup = async (req, res)=> {
    try{
        const user = await UserModel.create(req.body)

        const payload = {
            id: user._id,
            name: user.name,
            email: user.email
        }

        const token = jwt.sign(payload, process.env.JWT_SECRET, {expiresIn: "1d"})

        res.status(201).json(user)

    }
    catch(err){
        res.status(500).json({ message: err.message });
    }
}

export const login = async (req, res)=> {
    try{
        const { email, password} = req.body
        const user = await UserModel.findOne({email})

        if (!user) {
            return res.status(401).json({ message: "Invalid email or password" });
        }

        const isMatch = await user.matchPassword(password);

        if (!isMatch) {
            return res.status(401).json({ message: "Invalid email or password" });
        }

        const payload = {
            id: user._id,
            name: user.name,
            email: user.email
        }
        
        const token = jwt.sign(payload, process.env.JWT_SECRET, {expiresIn: "1d"})

        res.json(token)
    }
    catch(err){
        res.status(500).json({ message: err.message });
    }
}