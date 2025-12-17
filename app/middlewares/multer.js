import multer from "multer";

// Memory storage
const storage = multer.memoryStorage();

// File filter: jpg, png, webp only
const fileFilter = (req, file, cb) => {
  const allowedTypes = ["image/jpeg", "image/png", "image/webp"];
  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error("Only jpg, png, and webp files are allowed"), false);
  }
};

const upload = multer({ storage, fileFilter });

export default upload;
