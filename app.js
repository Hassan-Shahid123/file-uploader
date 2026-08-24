import express from "express";
import indexRouter from "./routes/indexRouter.js";
import path from "path";
import { fileURLToPath } from "url";
import session from "./middleware/session.js";
import passport from "passport";
import "./middleware/passport.js";
import directoriesRouter from "./routes/directoriesRouter.js";
import filesRouter from "./routes/filesRouter.js";

const app = express();
app.set("view engine", "ejs");

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.static(path.join(__dirname, "public")));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(session);
app.use(passport.initialize());
app.use(passport.session());

app.use("/", indexRouter);
app.use("/directories", directoriesRouter);
app.use("/files", filesRouter);

const PORT = process.env.PORT || 3000;
app.listen(PORT, (err) => {
  if (err) {
    throw err;
  }

  console.log(`Server listening on PORT ${PORT}`);
});
