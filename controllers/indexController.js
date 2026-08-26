import { body, validationResult } from "express-validator";
import { prisma } from "../lib/prisma.js";
import bcrypt, { hash } from "bcryptjs";

const register = async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.render("signup", { errors: errors.array() });
  }

  const { email, password } = req.body;
  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
      },
    });

    req.login(user, (err) => {
      if (err) {
        return next(err);
      }

      res.redirect("/");
    });
  } catch (err) {
    next(err);
  }
};

const showHome = async (req, res) => {
  const directories = await prisma.directory.findMany({
    where: { userId: req.user.id },
    select: { id: true, name: true },
  });

  res.render("index", { directories });
};

const logOut = (req, res, next) => {
  req.logout(err => {
    if(err)
      return next(err);
    res.redirect("/login");
  })
}

export { register, showHome, logOut };
