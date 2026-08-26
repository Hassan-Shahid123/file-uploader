import { Router } from "express";
import {
  createDirectory,
  displayShareForm,
  fileHandler,
  generateShareLink,
  showContents,
  showUploadFileForm,
} from "../controllers/directoriesController.js";
import { isAuthenticated } from "../middleware/passport.js";
import fileUpload from "../middleware/multer.js";
const directoriesRouter = Router();

directoriesRouter.get("/", isAuthenticated, (req, res) => {
  res.render("createDirForm");
});
directoriesRouter.post("/", isAuthenticated, createDirectory);
directoriesRouter.get("/:id", isAuthenticated, showContents);

directoriesRouter.get("/:dirId/files", isAuthenticated, showUploadFileForm);
directoriesRouter.post(
  "/:dirId/files",
  isAuthenticated,
  fileUpload,
  fileHandler,
);

directoriesRouter.get("/:id/share", isAuthenticated, displayShareForm);
directoriesRouter.post("/:id/share", isAuthenticated, generateShareLink);

export default directoriesRouter;
