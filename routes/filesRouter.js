import { Router } from "express";
import {
  downloadFile,
  viewFileDetails,
} from "../controllers/filesController.js";
import { isAuthenticated } from "../middleware/passport.js";
const filesRouter = Router();

filesRouter.get("/:id", isAuthenticated, viewFileDetails);
filesRouter.get("/:id/download", isAuthenticated, downloadFile);

export default filesRouter;
