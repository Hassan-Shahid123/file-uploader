import multer from "multer";
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 5 * 1024 * 1024,
    files: 1,
  },
  fileFilter: (req, file, cb) => {
    const ALLOWED_MIME_TYPES = [
      "application/pdf",
      "text/plain",
      "image/jpeg",
      "image/png",
      "image/gif",
    ];
    if (ALLOWED_MIME_TYPES.includes(file.mimetype)) {
      return cb(null, true);
    }

    console.log(`${file.mimetype} not allowed`);
    return cb(null, false);
  },
});

const fileUpload = upload.single("file");

export default fileUpload;
