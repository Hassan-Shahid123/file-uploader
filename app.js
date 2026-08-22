import express from "express";
import indexRouter from "./routes/indexRouter.js";
import path from 'path';
import { fileURLToPath } from 'url';

const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/", indexRouter);

const PORT = process.env.PORT | 3000;
app.listen(PORT, (err) => {
  if (err) {
    throw err;
  }

  console.log(`Server listening on PORT ${PORT}`);
});
