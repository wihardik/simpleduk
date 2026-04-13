import type { Request, Response } from "express"
import { storemodel } from "../models/store.js"
import { productModel } from "../models/product.js"

export const Storecreation = async(req:Request,res:Response)=>{


    try {
console.log(req.body)

        const {name,slug} = req.body

        
        await storemodel.create({name,slug})

        res.status(200).json({message:"created store succesfully"})
        return
        
    } catch (error:any) {
        

        res.status(501).json({message:error.message})
        
    }
}
export const getstore = async(req:Request,res:Response)=>{


    try {
        


        const slug = req.params.slug as string
      const store= await storemodel.findOne({slug:slug})
        if (!store) {
      return res.status(404).json({
        message: "Store not found",
      });
    }

    const products = await productModel.find({ store: store._id })
      .sort({ createdAt: -1 })
      .lean();

    return res.status(200).json({
      message: "Store fetched successfully",
      store,
      products,
    });
        
    } catch (error) {
        

        res.status(501).json({message:"error in creating store "})
        
    }
}