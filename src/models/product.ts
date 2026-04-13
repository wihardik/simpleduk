import mongoose, { Schema, Types } from "mongoose"


interface productInterface{

    name:string,
    price:number,
    imageUrl:string,
   store:Types.ObjectId,
   createdAt:Date

}

const productSchema = new Schema<productInterface>({


    name:{type:String},
    price:{type:Number},
    imageUrl:{type:String},
    store:{type:Schema.Types.ObjectId,
        required:true,
        ref:"store"
    },
},{timestamps:true})

productSchema.index({ store: 1, createdAt: -1 });
export const productModel = mongoose.model<productInterface>("productmodel",productSchema) 