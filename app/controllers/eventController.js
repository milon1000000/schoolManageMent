import mongoose from "mongoose";
import EventModel from "../model/EventModel.js"

export const createEventController=async(req,res)=>{
    try{
        const{title,description,shortDescription,date,location}=req.body;
        if(!title){
            return res.status(400).json({success:false,message:"title is required"})
        }
          if(!description){
            return res.status(400).json({success:false,message:"description is required"})
        }
        if(!shortDescription){
            return res.status(400).json({success:false,message:"shortDescription is required"})
        }

         if(!date){
            return res.status(400).json({success:false,message:"date is required"})
        }
        if(!location){
            return res.status(400).json({success:false,message:"location is required"})
        }

        const newEvent=await EventModel.create({
            title,
            description,
            shortDescription,
            date,
            location

        })
        return res.status(200).json({success:true,message:"Event created successful",data:newEvent})
    }catch(error){
        console.log(error)
        return res.status(500).json({success:false,message:`Internal server error :${message}`})
    }

}


export const getEventController=async(req,res)=>{
    try {
  const events = await EventModel.find();
  if (!events || events.length === 0) {
    return res.status(404).json({
      success: false,
      message: "No data found",
    });
  }

  return res.status(200).json({
    success: true,
    message: "Data fetched successfully",
    events,
  });
} catch (error) {
  console.error(error);
  return res.status(500).json({
    success: false,
    message: `Internal Server Error: ${error.message}`,
  });
}

}


export const deleteEventController = async (req, res) => {
    const id = req.params.id;

    try {
        const deleteData = await EventModel.findByIdAndDelete(id);

        if(!deleteData){
            return res.status(404).json({
                success: false,
                message: "No event found with this ID"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Event deleted successfully",
        });

    } catch (error) {
        if(error instanceof mongoose.Error.CastError){
            return res.status(400).json({
                success: false,
                message: "Invalid event ID"
            });
        }

        console.error(error);
        return res.status(500).json({
            success: false,
            message: `Internal Server Error: ${error.message}`,
        });
    }
}

export const updateEventController=async(req,res)=>{
    const id=req.params.id;
    try{
        const{title,description,shortDescription,date,location}=req.body;
        const existsEvent=await EventModel.findById(id);
        if(!existsEvent){
             return res.status(404).json({
                success: false,
                message: "No event found with this ID"
            });
        }
        const updateEvent=await EventModel.findByIdAndUpdate(id,{title,
            description,
            shortDescription,
            date,
            location},{new:true})

        return res.status(200).json({success:true,message:"Event update successful",updateEvent})
    }catch(error){
        if(error instanceof mongoose.Error.CastError){
            return res.status(500).json({success:false,message:"Invalid ID"})
        }
        console.log(error)
        return res.status(500).json({success:false,message:`Internal server error :${message}`})
    }

}