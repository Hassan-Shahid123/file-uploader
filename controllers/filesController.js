import { prisma } from "../lib/prisma.js";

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

export { viewFileDetails };
