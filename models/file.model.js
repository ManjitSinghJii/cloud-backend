import { Schema ,model } from "mongoose";

const fileSchema = new Schema({
    name: {
      type: String,
      required: true
    },

    originalName: {
      type: String,
      required: true
    },

    path: {
      type: String,
      required: true
    },

    size: {
      type: Number,
      required: true
    },

    owner: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    folder: {
      type: Schema.Types.ObjectId,
      ref: "Folder",
      default: null
    }
}, {timestamps: true})

const FileModel = model("File", fileSchema)
export default FileModel