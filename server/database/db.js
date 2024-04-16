import mongoose from 'mongoose'


const DBconnection = async ()=>{
    try {
        const DB_URL = 'mongodb+srv://user:zohaib123@file-sharing.m9jin7s.mongodb.net/?retryWrites=true&w=majority&appName=file-sharing'
        await mongoose.connect(DB_URL)
        console.log("Database Connected Successfully")
    } catch (error) {
        console.error("Error while establishing database connection",error.message)
    }
}

export default DBconnection;