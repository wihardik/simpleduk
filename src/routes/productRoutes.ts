
import express from "express"
import { productcreation } from "../controllers/productController.js"
const productrouter = express.Router()

productrouter.post("/products",productcreation)
