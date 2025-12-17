import mongoose from "mongoose";

const noticeSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
   
  },

  description: {
    type: String,
    required: true
  },
  date: {
    type: date,
    required: true,
  },
  category: {
    type: date,
    required: true,
  }
},
{
  timestamps: true,versionKey:false
});

const Notice = mongoose.model("Notice", noticeSchema);

export default Notice;
