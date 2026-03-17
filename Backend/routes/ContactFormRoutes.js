import express from 'express';
import contactform from "../models/contactform.js";

const router = express.Router();


router.post("/", async (req, res) => {
    try {

         console.log("REQ BODY:", req.body);
         
         const {name, email, phone, message} = req.body;

         const newContact = new contactform({
            name,
            email,
            phone,
            message
         });


         await newContact.save();
         console.log("saved to DB");
         
         res.status(201).json({message: "Message Save Successfuly"});


    } catch (error) {
        res.status(500).json({message: "Server Error"});
    }
});

export default router;
