import { Router } from "express";
const indexRouter = Router();
import { register } from "../controllers/indexController.js"; 
import passport from "passport";

indexRouter.get("/signup", (req, res) => {
  res.render("signup");
});
indexRouter.get("/login", (req, res) => {
  res.render("login");
});

indexRouter.post("/signup", register);
indexRouter.post("/login", passport.authenticate("local", {
  successRedirect: "/",
  failureRedirect: "/login"
}));

export default indexRouter;
