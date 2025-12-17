import express from "express";
import { createContactController, deleteContact, getContacts } from "../app/controllers/contactController.js";

const contactRouter=express.Router();

// contact api
contactRouter.post("/createContactController",createContactController);
contactRouter.get("/getContacts",getContacts);
contactRouter.delete("/deleteContact/:id",deleteContact)

export default contactRouter;