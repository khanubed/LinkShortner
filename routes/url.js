import express from "express";
import { generateNewShortURL, getAnalytics, deleteShortURL } from "../controllers/url.js";

const router = express.Router();

router.post("/", generateNewShortURL);
router.post("/delete/:shortId", deleteShortURL);
router.get("/analytics/:shortId", getAnalytics);

export default router;
