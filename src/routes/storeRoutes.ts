

import express from "express"
import { getstore, Storecreation } from "../controllers/storeController.js"

const storearoute = express.Router()

storearoute.post("/stores",Storecreation)

storearoute.get("/stores/:slug",getstore)
export default storearoute