import { v2 as cloudinary } from "cloudinary";
import Gallery from "../model/GalleryModel.js";
import mongoose from "mongoose";

export const createGalleryController = async (req, res) => {
  try {
    const { title, date } = req.body;

    if (!title)
      return res.status(400).json({ success: false, message: "Title is required!" });
    if (!date)
      return res.status(400).json({ success: false, message: "Date is required!" });

    //Parse date (DD-MM-YYYY or YYYY-MM-DD)
    let parsedDate;

    if (date.includes("-")) {
      const parts = date.split("-");
      if (parts[0].length === 4) {
        // YYYY-MM-DD
        parsedDate = new Date(date);
      } else if (parts[0].length === 2) {
        // DD-MM-YYYY
        parsedDate = new Date(parts[2], parts[1] - 1, parts[0]);
      }
    }

    if (!parsedDate || isNaN(parsedDate)) {
      return res.status(400).json({
        success: false,
        message: "Invalid date format. Use DD-MM-YYYY or YYYY-MM-DD",
      });
    }

    //Upload image to Cloudinary
    let imageUrlData = {};
    if (req.file) {
      const uploadResult = await new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          { folder: "gallery_images" },
          (error, result) => {
            if (error) reject(error);
            else resolve(result);
          }
        );
        stream.end(req.file.buffer);
      });

      imageUrlData = {
        public_id: uploadResult.public_id,
        url: uploadResult.secure_url,
      };
    }

    //Prepare gallery data
    const galleryData = {
      title,
      date: parsedDate,
    };
    if (imageUrlData.url) galleryData.imageUrl = imageUrlData;

    // Save to DB
    const gallery = await Gallery.create(galleryData);

    return res.status(201).json({
      success: true,
      message: "Gallery created successfully!",
      gallery,
    });
  } catch (error) {
    console.error("Gallery create error:", error);
    return res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};


export const getGalleryController=async(req,res)=>{
    try{
        const galleryData=await Gallery.find();
        if(!galleryData || galleryData.length===0){
            return res.status(404).json({success:false,message:"gallery no data found"})
        }
        return res.status(200).json({success:true,message:"get gallery data successful",galleryData})

    }catch(error){
        console.log(error);
        return res.status(500).json({success:false,message:`Internal server error ${error}`})
    }
}





export const updateGalleryController = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, date } = req.body;

    //Find existing gallery
    const existingGallery = await Gallery.findById(id);
    if (!existingGallery) {
      return res
        .status(404)
        .json({ success: false, message: "Gallery not found this ID!" });
    }

    //Prepare update data
    const updateData = {};
    if (title) updateData.title = title;

    //Handle date (DD-MM-YYYY or YYYY-MM-DD)
    if (date) {
      let parsedDate;

      if (date.includes("-")) {
        const parts = date.split("-");
        if (parts[0].length === 4) {
          // YYYY-MM-DD
          parsedDate = new Date(date);
        } else if (parts[0].length === 2) {
          // DD-MM-YYYY
          parsedDate = new Date(parts[2], parts[1] - 1, parts[0]);
        }
      }

      if (!parsedDate || isNaN(parsedDate)) {
        return res.status(400).json({
          success: false,
          message: "Invalid date format. Use DD-MM-YYYY or YYYY-MM-DD",
        });
      }

      updateData.date = parsedDate;
    }

    //Handle new image upload
    if (req.file) {
      // Delete old image from Cloudinary
      if (existingGallery.imageUrl?.public_id) {
        try {
          await cloudinary.uploader.destroy(existingGallery.imageUrl.public_id);
          console.log("Old image deleted from Cloudinary");
        } catch (err) {
          console.warn("Cloudinary image delete failed:", err.message);
        }
      }

      // Upload new image
      const uploadResult = await new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          { folder: "gallery_images" },
          (error, result) => {
            if (error) reject(error);
            else resolve(result);
          }
        );
        stream.end(req.file.buffer);
      });

      updateData.imageUrl = {
        public_id: uploadResult.public_id,
        url: uploadResult.secure_url,
      };
    }

    //Update in DB
    const updatedGallery = await Gallery.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
    });

    return res.status(200).json({
      success: true,
      message: "Gallery updated successfully!",
      gallery: updatedGallery,
    });
  } catch (error) {
    if(error instanceof mongoose.Error.CastError){
        return res.status(500).json({success:false,message:`Invalid Id`})
    }
    console.error("Gallery update error:", error);
    return res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};


export const deleteGalleryController = async (req, res) => {
  try {
    const { id } = req.params;

    //Find gallery by ID
    const gallery = await Gallery.findById(id);
    if (!gallery) {
      return res
        .status(404)
        .json({ success: false, message: "Gallery not found this ID" });
    }

    //Delete image from Cloudinary (if exists)
    if (gallery.imageUrl?.public_id) {
      try {
        await cloudinary.uploader.destroy(gallery.imageUrl.public_id);
        console.log("Image deleted from Cloudinary");
      } catch (err) {
        console.warn("Cloudinary delete failed:", err.message);
      }
    }

    //Delete gallery from MongoDB
    await Gallery.findByIdAndDelete(id);

    return res.status(200).json({
      success: true,
      message: "Gallery and image deleted successfully!",
    });
  } catch (error) {
    console.error("Gallery delete error:", error);
    return res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};