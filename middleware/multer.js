import multer from "multer";
const upload = multer({ dest: "public/uploads/" });

const fileUpload = upload.single("file");

export default fileUpload;
