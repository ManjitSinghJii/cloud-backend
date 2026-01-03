import { Schema, model } from "mongoose";

const folderScgema = new Schema({
    name: {
      type: String,
      required: true,
      trim: true
    },

    owner: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    parentFolder: {
      type: Schema.Types.ObjectId,
      ref: "Folder",
      default: null
    }
}, {timestamps: true})

const FolderModel = model("Folder", folderScgema)
export default FolderModel