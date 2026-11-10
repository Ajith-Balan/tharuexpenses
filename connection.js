import mongoose from "mongoose";
export default async function connection(){
    try {
        const URL = process.env.dburl
        const db = await mongoose.connect(URL)
        console.log("Database connected successfully")
        return db
    } catch (error) {
        console.log("Error in connecting mongodb", error)
    }
}