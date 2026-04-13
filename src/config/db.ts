import {neon} from "@neondatabase/serverless"
import mongoose, { mongo } from "mongoose"

import dotenv from "dotenv"

dotenv.config()
export const connectdb =async()=>{
try { 
    
    await  mongoose.connect("mongodb+srv://hardikuser:uiBPVlogYFSjfnmz@cluster0.hxdwgai.mongodb.net/?appName=Cluster0")
} catch (error:any ) {
    console.log(error.message )
}
}

// export const sql = neon(process.env.DB_URL as string)

  