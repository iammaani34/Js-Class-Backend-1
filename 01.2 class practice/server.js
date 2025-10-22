import express from 'express';
import dotenv from 'dotenv';
import connectdb from "./utils/dbar.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

connectdb();

app.get("/"), (req, res)=>{
    res.senf("Api is running")
}