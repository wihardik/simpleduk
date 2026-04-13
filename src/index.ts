import express from "express";
import { connectdb } from "./config/db.js";
import storearoute from "./routes/storeRoutes.js";

import statusMonitor from "express-status-monitor";
import morgon from "morgan"
const app = express();


app.use(statusMonitor());
app.use(morgon("dev"))
app.use(express.json())
app.use("/api",storearoute)


connectdb().then(() => {
  app.listen(8000, () => {
    console.log("admin server is running ");
  });
});
