import mongoose, { Error } from "mongoose";



export const connextDb = async () => {
    try {
        await mongoose.connect("mongodb+srv://deliveryfood409_db_user:fooddel@cluster0.xnkdii7.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0")
        console.log("mongo bd is connected successfully");

    } catch (error) {
        console.error("not connected") 
    }

}