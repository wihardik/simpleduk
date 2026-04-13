

import mongoose, { Schema } from "mongoose"

interface StoreSchemaInterface{

    name:string,
    slug:string,
    createdAt?:Date
}

const storeSchema :Schema<StoreSchemaInterface> = new Schema({

    
    name:{
        type:String,
          required:true,
    },
    slug:{
        type:String,
        required:true,
        unique:true
    }
   

},{timestamps:true})


export const storemodel =mongoose.model<StoreSchemaInterface>("store",storeSchema)