import { prisma } from "../lib/prisma.js";
import bcrypt from "bcryptjs";
import passport from "passport";
import LocalStrategy from "passport-local";

const verify = async (email, password, done) => {
  try {
    const user = await prisma.user.findUnique({
      where: { email },
    });
    console.log(user);
    if (!user) {
      return done(null, false);
    }

    const match = await bcrypt.compare(password, user.password);
    console.log(user, match);
    if (!match) {
      return done(null, false);
    }

    done(null, user);
  } catch (err) {
    done(err);
  }
};

const strategy = new LocalStrategy(
  {
    usernameField: "email",
    passwordField: "password",
  },
  verify,
);
passport.use(strategy);

passport.serializeUser((user, done) => {
  console.log("USER:", user);
  console.log("USER ID:", user.id);
  done(null, user.id);
});

passport.deserializeUser(async (userId, done) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: userId },
    });
    done(null, user);
  } catch (err) {
    done(err);
  }
});

const isAuthenticated = (req, res, next) => {
  if (!req.isAuthenticated()) {
    return res.status(401).render("loggedoutPage");
  }
  next();
};

export { isAuthenticated };
