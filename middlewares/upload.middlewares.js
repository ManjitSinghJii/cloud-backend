import multer from "multer";
import path from "path"

const storage = multer.diskStorage({
    destination(req, file, next){
        next(null, "uploads/")
    },
    filename(req, file, next){
        const uniqueName = Date.now()
        next(null, uniqueName + path.extname(file.originalname))
    }
})

const upload = multer({storage})

export default upload