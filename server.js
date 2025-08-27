import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import apiRoutes from "./api/members.js";
import { connect } from "mongoose";
import { connectMongo } from "./config/mongo.js";


dotenv.config(); //configต้องเรียก

const app = express();

const corsOptions = {
  origin: [
    "http://localhost:5173",
    "http://localhost:5174",
    "http://localhost:5175",
  ], // frontend domain
};

app.use(cors(corsOptions));

// Middleware to parse JSON bodies
app.use(express.json());

app.use("/", apiRoutes); //ต้องติดต่อมาที่ root / ก่อนแล้วจะเห็นว่ามีroute อะไรต่ออีกบ้าง
 
app.use((req, res, next) => {
  const error = new Error("Not Found");
  error.status = 404;
  next(error);
})

// centralized error handling middleware รับมาจาก catch err 
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({
    success: false,
    message: err.message,
  });
  
})

const PORT = 3000;

(async () => { 
  try {
    await connectMongo()
    app.listen(PORT, () => {
  console.log(`Server running on port ${PORT} ✅ 🙌`);
});
  } catch (err) {
    consolr.error("Startup error", err);
    process.exit(1);
  }
 })();

//  myFunction()










    