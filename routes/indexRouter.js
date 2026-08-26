import { Router } from "express";
const indexRouter = Router();
import { register, showHome, logOut } from "../controllers/indexController.js";
import passport from "passport";
import { isAuthenticated } from "../middleware/passport.js";

indexRouter.get("/", isAuthenticated, showHome);
indexRouter.get("/signup", (req, res) => {
  res.render("signup");
});
indexRouter.get("/login", (req, res) => {
  res.render("login");
});

indexRouter.post("/signup", register);
indexRouter.post(
  "/login",
  passport.authenticate("local", {
    successRedirect: "/",
    failureRedirect: "/login",
  }),
);
indexRouter.post("/logout", isAuthenticated, logOut);

export default indexRouter;
