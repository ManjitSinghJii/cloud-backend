import FolderModel from "../models/folder.model.js";

export const createFolder = async (req, res)=> {
    try{
        const { name, parentFolder } = req.body;

        if(parentFolder){
            const parent = await FolderModel.findOne({_id: parentFolder, owner: req.user.id})
            
            if (!parent) {
                return res.status(404).json({ message: "Parent folder not found" });
            }
        }

        const folder = await FolderModel.create({
            name,
            owner: req.user.id,
            parentFolder: parentFolder || null
        })

        res.status(201).json(folder)

    }
    catch(err){
        res.status(500).json({ message: err.message });
    }
}

export const getFolder = async (req, res)=> {
    try{
        const { parentId } = req.query
        const folders = await FolderModel.find({
            owner: req.user.id,
            parentFolder: parentId || null
        }).sort({ createdAt: -1})

        res.json(folders)
    }
    catch(err){
        res.status(500).json({message: err.message})
    }
}

export const deleteFolder = async (req, res)=> {
    try{
        const folder = await FolderModel.findOne({_id: req.params.id, owner: req.user.id})

        if(!folder)
            return res.status(404).json({ message: "Folder not found" });

        await folder.deleteOne()
        res.json({message: "folder Deleted Successfully"})
    }
    catch(err){
        req.status(500).json({message: err.message})
    }
}