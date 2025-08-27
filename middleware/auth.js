import { getUser } from "../utils/auth.js";

export const checkForAuthentication = (req, res, next) => {
  const tokenCookie = req.cookies.token;
  req.user = null;

  if (!tokenCookie) return next();

  const user = getUser(tokenCookie);
  req.user = user;

  return next();
};

export const restrictTo = (roles = []) => {
  return (req, res, next) => {
    if (!req.user) return res.redirect("/login");

    if (!roles.includes(req.user.role)) {
      return res.status(403).end("Unauthorized");
    }

    return next();
  };
};
