import { prisma } from "../lib/prisma.js";
import supabase from "../lib/supabase.js";

const createDirectory = async (req, res) => {
  const name = req.body.dir;
  if (!name) return res.render("createDirForm");

  await prisma.directory.create({
    data: { name, userId: req.user.id },
  });
  res.redirect("/");
};

const showContents = async (req, res) => {
  const dirId = parseInt(req.params.id);
  const contents = await prisma.file.findMany({
    where: { dirId },
    select: { id: true, name: true },
  });

  res.render("contentPage", { contents, dirId });
};

const showUploadFileForm = (req, res) => {
  const dirId = parseInt(req.params.dirId);
  res.render("upload", { dirId });
};

const fileHandler = async (req, res, next) => {
  if (!req.file) {
    return res.render("upload");
  }

  const dirId = parseInt(req.params.dirId);
  const name = req.file.originalname;
  const size = req.file.size;
  const mimeType = req.file.mimetype;
  const storagePath = `${req.user.id}/${crypto.randomUUID()}`;
  console.log(storagePath);
  console.log(mimeType);

  const { data, error } = await supabase.storage
    .from("files")
    .upload(storagePath, req.file.buffer, {
      contentType: mimeType,
      upsert: false,
    });

  if (error) {
    console.log(data, error);
    return next(error);
  }

  await prisma.file.create({
    data: { name, size, dirId, storagePath, mimeType },
  });

  console.log(req.file);
  res.redirect(`/directories/${dirId}`);
};

export { createDirectory, showContents, showUploadFileForm, fileHandler };
