import express from "express";
import cors from "cors";
import routeComplaint from "./routes/complaints.routes.js";
import { readCsvFile } from "./db/connect.js";
import dotenv from "dotenv";
const path_csv = './db/terrorData.csv'
const path_json = './db/data.json'
readCsvFile(path_csv,path_json)
dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api",routeComplaint);

app.listen(process.env.PORT, () => {
  console.log(`Server running on http://localhost:${process.env.PORT}`);
});
