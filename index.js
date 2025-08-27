import express from "express";
import path from "path";
import cookieParser from "cookie-parser";
import http from "http";
import dotenv from "dotenv";

import urlRoute from "./routes/url.js";
import staticRoute from "./routes/staticRoute.js";
import userRoute from "./routes/user.js";
import { checkForAuthentication, restrictTo } from "./middleware/auth.js";

import connectToMongoDB from "./connection.js";
import { redirectToURL } from "./controllers/url.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;
const server = http.createServer(app);

// ✅ Database Connection
connectToMongoDB().then(() => console.log("MongoDB Connected"));

// ✅ View Engine
app.set("view engine", "ejs");
app.set("views", path.resolve("./views"));
app.use(express.static(path.resolve("./public")));

// ✅ Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(checkForAuthentication);

// ✅ Routes
app.use("/url", restrictTo(["NORMAL", "ADMIN"]), urlRoute);
app.use("/", staticRoute);
app.use("/user", userRoute);
app.use("/:shortId", redirectToURL);

// ✅ Server Start
if (process.env.NODE_ENV !== "production") {
  app.listen(PORT, () => console.log(`🚀 Server running at http://localhost:${PORT}`));
}

export default server;
