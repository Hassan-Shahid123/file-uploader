import { prisma } from "../lib/prisma.js";
import supabase from "../lib/supabase.js";

// HELPER FUNCTION
const calculateSize = (size) => {
  const prefixes = ["B", "KB", "MB", "GB"];
  let counter = 0;
  while (size >= 1000 && counter < 3) {
    counter++;
    size = size / 1000;
  }
  return size + " " + prefixes[counter];
};

const viewFileDetails = async (req, res) => {
  const id = parseInt(req.params.id);
  const file = await prisma.file.findUnique({
    where: { id },
    select: { name: true, size: true, uploadTime: true },
  });
  file.size = calculateSize(file.size);
  file.uploadTime = file.uploadTime.toLocaleString();

  res.render("fileDetails", { file });
};

const downloadFile = async (req, res, next) => {
  const fileId = parseInt(req.params.id);
  const { storagePath, dir } = await prisma.file.findUnique({
    where: { id: fileId, dir: { userId: req.user.id } },
    select: {
      storagePath: true,
      dir: {
        select: { userId: true },
      },
    },
  });
  if (!storagePath) return;

  const { data, error } = await supabase.storage
    .from("files")
    .createSignedUrl(storagePath, 60, {
      download: true,
    });

  if (error) return next(error);

  res.redirect(data.signedUrl);
};

export { viewFileDetails, downloadFile };
