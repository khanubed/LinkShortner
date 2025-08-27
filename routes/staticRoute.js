import express from "express";
import URL from "../models/url.js";
import {restrictTo} from "../middleware/auth.js";
import User from "../models/user.js";

const router = express.Router();

router.get("/admin/urls", restrictTo(["ADMIN"]), async (req, res) => {
  const urlList = await URL.find({});
  const userList = await User.find({});

  return res.render("admin", {
    urls: urlList,
    users: userList,
  });
});

router.get("/", restrictTo(["NORMAL", "ADMIN"]), async (req, res) => {
  const urlList = await URL.find({ createdBy: req.user._id });

  return res.render("home", {
    urls: urlList,
  });
});

router.get("/signup", (req, res) => {
  return res.render("signup");
});

router.get("/login", (req, res) => {
  return res.render("login");
});

export default router;
