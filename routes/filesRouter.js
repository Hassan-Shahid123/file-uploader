import { Router } from "express";
import { viewFileDetails } from "../controllers/filesController.js";
const filesRouter = Router();

filesRouter.get("/:id", viewFileDetails);

export default filesRouter;
