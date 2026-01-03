import FileModel from "../models/file.model.js";
import FolderModel from "../models/folder.model.js";

export const uploadFile = async (req, res)=> {
    try{
        const { folderId } =  req.body

        if(!req.file)
            return req.status(400).json({message: "No file upload at"})

        if(folderId){
            const folder = await FolderModel.findOne({_id: folderId, owner: req.user.id})

            if(!folder)
                return res.status(404).json({ message: "Folder not found" });
        }

        const file = await FileModel.create({
            name: req.file.fieldname,
            originalName: req.file.originalname,
            path: req.file.path,
            size: req.file.size,
            owner: req.user.id,
            folder: folderId || null
        })

        res.status(200).json(file)
    }
    catch(err){
        res.status(500).json({ message: err.message });
    }
}

export const getFiles = async (req, res)=> {
    try{
        const { folderId } = req.query

        const files = await FileModel.find({ owner: req.user.id, folder: folderId || nul }).sort({ createdAt: -1})

        res.json(files)
    }
    catch(err){
        res.status(500).json({ message: err.message });
    }
}

export const downloadFile = async (req, res)=> {
    try{
        const file = await FileModel.findOne({_id: req.params.id, owner: req.user.id})

        if (!file) {
            return res.status(404).json({ message: "File not found" });
        }

        res.download(file.path, file.originalName);
    }
    catch(err){
        res.status(500).json({ message: err.message });
    }
}