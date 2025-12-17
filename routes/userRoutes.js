import express from "express";
import upload from "../app/middlewares/multer.js";
import { createUserController } from "../app/controllers/UsersController.js";
const userRouter=express.Router();

userRouter.post("/create-user",upload.single("avatar"),createUserController)

export default userRouter;



