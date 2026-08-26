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
  console.log(dirId);
  res.render("upload", { dirId });
};

const fileHandler = async (req, res, next) => {
  const dirId = parseInt(req.params.dirId);
  if (!req.file) {
    return res.render("upload", { dirId });
  }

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

const displayShareForm = (req, res) => {
  const dirId = parseInt(req.params.id);
  res.render("shareForm", { dirId });
};

const generateShareLink = async (req, res, next) => {
  const dirId = parseInt(req.params.id);
  const duration = parseInt(req.body.duration);
  const durationSecs = duration * 24 * 60 * 60;

  const { files } = await prisma.directory.findUnique({
    where: { id: dirId },
    select: {
      files: {
        select: { name: true, storagePath: true },
      },
    },
  });
  console.log(files);

  let paths = [];
  for (const file of files) {
    paths.push(file.storagePath);
  }

  const { data, error } = await supabase.storage
    .from("files")
    .createSignedUrls(paths, durationSecs);

  if (error) return next(error);

  // combine filenames and links in one object
  const shareLinks = data.map((file, index) => {
    return {
      name: files[index].name,
      link: file.signedUrl,
    };
  });

  res.render("shareLink", { shareLinks });
};

export {
  createDirectory,
  showContents,
  showUploadFileForm,
  fileHandler,
  displayShareForm,
  generateShareLink,
};
