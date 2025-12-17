import mongoose from "mongoose";

const teacherSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
   
  },

  subject: {
    type: String,
    required: true
  },
  designation: {
    type: String,
    required: true
  },
  bio: {
    type: date,
    required: true,
  },
  image: {
    type: date,
    required: true,
  }
},
{
  timestamps: true,versionKey:false
});

const Teacher = mongoose.model("Teacher", teacherSchema);

export default Teacher;
