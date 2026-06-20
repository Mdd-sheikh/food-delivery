import mongoose from "mongoose";

const userschema = mongoose.Schema({
    name: { type: String, require: true },
    email: { type: String, require: true, unique: true },
    password: { type: String, require: true },
    cartdata: { type: Object, default: {} }
}, { minimum: false })

const userModel = mongoose.models.user || mongoose.model("user", userschema);
export default userModel;