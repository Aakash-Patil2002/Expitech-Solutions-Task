import express from "express";
import dotenv from "dotenv";
dotenv.config();
import connectDB from "./config/db.js";
import cors from "cors";
import smsRoutes from "./routes/sms.routes.js";
import errorHandler from "./middleware/error.middleware.js";
// dns code is for mongodb atlas connection 
import dns from "dns";
dns.setServers(["1.1.1.1", "8.8.8.8"]);
// ======================================
const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/v1", smsRoutes);

app.use(errorHandler);
const PORT = process.env.PORT || 5000;

connectDB();

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

