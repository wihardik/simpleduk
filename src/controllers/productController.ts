import type { Request,Response } from "express"
import { productModel } from "../models/product.js"

export const productcreation = async (req:Request,res:Response)=>{
    try {  
        const {imageUrl,name,price,store}=req.body
        await productModel.create({imageUrl,name,price,store})
        
        res.status(500).json({message:"faield to create product"})
        
    } catch (error) {
        res.status(500).json({message:"faield to create product"})
    }
}

export const getallproducts = ()=>{

    
}