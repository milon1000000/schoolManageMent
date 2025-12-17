import mongoose from "mongoose";

const gallerySchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    imageUrl: {
      public_id: { type: String },
      url: { type: String, required: true },
    },
    date: { type: Date, required: true },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

const Gallery = mongoose.model("Gallery", gallerySchema);
export default Gallery;
