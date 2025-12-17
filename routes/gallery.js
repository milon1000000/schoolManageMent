import express from "express";
import upload from "../app/middlewares/multer.js";

import { createGalleryController, deleteGalleryController, getGalleryController, updateGalleryController } from "../app/controllers/galleryController.js";
const galleryRoute=express.Router();

// all api
galleryRoute.post("/createGalleryController",upload.single("imageUrl"),createGalleryController)
galleryRoute.get("/getGalleryController",getGalleryController)
galleryRoute.put("/updateGalleryController/:id",upload.single("imageUrl"),updateGalleryController)
galleryRoute.delete("/deleteGalleryController/:id",upload.single("imageUrl"),deleteGalleryController)


export default galleryRoute;