import { Router } from "express";
import {
  createDirectory,
  fileHandler,
  showContents,
  showUploadFileForm,
} from "../controllers/directoriesController.js";
import { isAuthenticated } from "../middleware/passport.js";
import fileUpload from "../middleware/multer.js";
const directoriesRouter = Router();

directoriesRouter.get("/", (req, res) => {
  res.render("createDirForm");
});
directoriesRouter.post("/", createDirectory);
directoriesRouter.get("/:id", showContents);

directoriesRouter.get("/:dirId/files", isAuthenticated, showUploadFileForm);
directoriesRouter.post("/:dirId/files", fileUpload, fileHandler);

export default directoriesRouter;
