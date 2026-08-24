import { prisma } from "../lib/prisma.js";
import bcrypt from "bcryptjs";
import passport from "passport";
import LocalStrategy from "passport-local";

const verify = async (email, password, done) => {
  try {
    const user = await prisma.user.findUnique({
      where: { email },
    });
    if (!user) {
      return done(null, false);
    }

    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      return done(null, false);
    }

    console.log(user);
    done(null, user);
  } catch (err) {
    done(err);
  }
};

const strategy = new LocalStrategy(verify);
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
    return res.render("loggedoutPage");
  }
  next();
};

export { isAuthenticated };
