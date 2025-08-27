import User from "../models/user.js";
import { setUser } from "../utils/auth.js";
import bcrypt from "bcrypt";

export const userSignUp = async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.render("signup", {
      error: "All fields are required",
    });
  }

  const salt = bcrypt.genSaltSync(10);
  const hashedPassword = bcrypt.hashSync(password, salt);

  await User.create({
    name,
    email,
    password: hashedPassword,
  });

  return res.redirect("/");
};

export const userLogin = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });

  if (!user) {
    return res.render("login", {
      error: "Invalid email or password",
    });
  }

  const isMatch = bcrypt.compareSync(password, user.password);

  if (!isMatch) {
    return res.render("login", {
      error: "Invalid email or password",
    });
  }

  const token = setUser(user);
  res.cookie("token", token);

  return res.redirect("/");
};

export const userLogout = (req, res) => {
  res.clearCookie("token");
  res.redirect("/login");
};
