import express from 'express';
import dotenv from 'dotenv';
// import { connectDB } from "./utils/database.js";

import connectDB from "./utils/database.js";


dotenv.config();

const app = express();
const PORT = 3000 || process.env.PORT;

connectDB();

app.get("/", (req, res) => {
    res.send("get api from server");
})

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
})