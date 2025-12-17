import express from "express";
import { createEventController, deleteEventController, getEventController, updateEventController } from "../app/controllers/eventController.js";
const eventRoute=express.Router();

// event api
eventRoute.post("/createEventController",createEventController)
eventRoute.get("/getEventController",getEventController)
eventRoute.delete("/deleteEventController/:id",deleteEventController)
eventRoute.put("/updateEventController/:id",updateEventController)

export default eventRoute;