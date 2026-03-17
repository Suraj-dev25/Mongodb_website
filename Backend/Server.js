import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';

import ContactFormRoutes from './routes/ContactFormRoutes.js';

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended: true}));

app.use("/api/contact", ContactFormRoutes);

// app.post("/check", (req, res) =>{
//     res.send("backend working");
// })


try {
    
  await mongoose.connect(process.env.MONGO_URI);
  console.log("MongoDB Connected");
  mongoose.set("debug", true);

} catch (error) {
    console.log(error);
    
}



const PORT = 5000
app.listen(PORT, () =>{
    console.log(`Server runinng at ${PORT}`);
});
