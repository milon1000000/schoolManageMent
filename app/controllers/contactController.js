import mongoose from "mongoose";
import contactModel from "../model/ContactModel.js"
export const createContactController=async(req,res)=>{
    try{
        const{name,email,phone,subject,message}=req.body;
        if(!name){
            return res.status(400).json({success:false,message:"name is required"})
        }
        if(!email){
            return res.status(400).json({success:false,message:"email is required"})
        }
        if(!phone){
            return res.status(400).json({success:false,message:"phone is required"})
        }
        if(!subject){
            return res.status(400).json({success:false,message:"subject is required"})
        }
        if(!message){
            return res.status(400).json({success:false,message:"message is required"})
        }
        const newContact=await contactModel.create({
            name,
            email,
            phone,
            subject,
            message
        })

        return res.status(200).json({success:true,message:"Thank You! we will contact you ASAP!",data:newContact})

    }catch(error){
        console.log(error);
        return res.status(500).json({success:false,message:`Internal Server Error:${error.message}`})
        
    }

}

export const getContacts=async(req,res)=>{
    try {
  const contacts = await contactModel.find();

  if (!contacts || contacts.length === 0) {
    return res.status(404).json({
      success: false,
      message: "No data found",
    });
  }

  return res.status(200).json({
    success: true,
    message: "Data fetched successfully",
    contacts,
  });
} catch (error) {
  console.error(error);
  return res.status(500).json({
    success: false,
    message: `Internal Server Error: ${error.message}`,
  });
}

}

export const deleteContact=async(req,res)=>{
    const id=req.params.id;
      
    try{
        const contactDelete = await contactModel.findByIdAndDelete(id);
        if(!contactDelete){
            return res.status(404).json({success:false,message:"No contact found with this ID"})
        }
        return res.status(200).json({success:true,message:"contact delete successful"})

    }catch(error){
         if (error instanceof mongoose.Error.CastError) {
      return res.status(400).json({
        success: false,
        message: "Invalid contact ID",
      });
    }
        console.log(error)
        return res.status(500).json({success:false,message:`Internal server error:${error}`})
    }
}

