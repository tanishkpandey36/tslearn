import mongoose from "mongoose"

export const connectDB:() =>Promise<void>= async () => {

    try {

        await mongoose.connect(process.env.MONGO_URI as string) 
        console.log("Connection to DB established")

    } catch (error:any) {
        console.log("Error connecting to DB ", error)
        process.exit(1)
    }
    
}
