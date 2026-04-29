import mongoose from "mongoose";

const messageSchema = new mongoose.Schema(
  {
    to: String,
    message: String,
    sid: String,
    status: String,
  },
  { timestamps: true },
);

export default mongoose.model("Message", messageSchema);
