import express from 'express';
import cors from 'cors';
import rateLimit from 'express-rate-limit';
import helmet from "helmet";
import mongoose from "mongoose";
import {DATABASE, MAX_JSON_SIZE, PORT, REQUEST_NUMBER, REQUEST_TIME, URL_ENCODE, WEB_CACHE} from "./app/config/config.js";
import userRouter from './routes/userRoutes.js';
import contactRouter from './routes/contact.js';
import eventRoute from './routes/event.js';
import galleryRoute from './routes/gallery.js';


const app = express();

// App Use Default Middleware
app.use(cors());
app.use(express.json({limit:MAX_JSON_SIZE}));
app.use(express.urlencoded({ extended: URL_ENCODE }));
app.use(helmet())


// App Use Limiter
const limiter=rateLimit({windowMs:REQUEST_TIME,max:REQUEST_NUMBER})
app.use(limiter)

// Cache
app.set('etag',WEB_CACHE)

// Database Connect
mongoose.connect(DATABASE,{autoIndex:true}).then(()=>{
    console.log("MongoDB connected");
}).catch(()=>{
    console.log("MongoDB disconnected");
})

// All routes from here
app.use("/api/v1/user",userRouter);
app.use('/api/contact',contactRouter)
app.use("/api/event",eventRoute);
app.use("/api/gallery",galleryRoute)


app.listen(PORT,()=>{
    console.log("Server started on port "+PORT)
})