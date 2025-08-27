import jwt from "jsonwebtoken";

export const setUser = (user) => {
  return jwt.sign(
    { _id: user._id.toString(), email: user.email, role: user.role },
    process.env.JWT_SECRET
  );
};

export const getUser = (token) => {
  try {
    return jwt.verify(token, process.env.JWT_SECRET);
  } catch (err) {
    console.error("Invalid token:", err.message);
    return null;
  }
};
