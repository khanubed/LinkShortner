import shortid from "shortid";
import URL from "../models/url.js";

export const generateNewShortURL = async (req, res) => {
  const { redirectURL } = req.body;

  if (!redirectURL) {
    return res.status(400).json({ error: "URL is required" });
  }

  const shortId = shortid(8);

  await URL.create({
    shortId,
    redirectURL,
    visitHistory: [],
    createdBy: req.user._id,
  });

  return res.redirect("/");
};

export const redirectToURL = async (req, res) => {
  const { shortId } = req.params;

  const entry = await URL.findOneAndUpdate(
    { shortId },
    {
      $push: {
        visitHistory: {
          timestamps: Date.now(),
        },
      },
    },
    { new: true } // return updated document
  );

  if (!entry) {
    return res.status(404).send("Short URL not found");
  }

  return res.redirect(entry.redirectURL);
};

export const getAnalytics = async (req, res) => {
  const { shortId } = req.params;
  const entry = await URL.findOne({ shortId });

  return res.json({
    totalClicks: entry.visitHistory.length,
    analytics: entry.visitHistory,
  });
};

export const deleteShortURL = async (req, res) => {
  const { shortId } = req.params;
  const entry = await URL.findOneAndDelete({ shortId });

  if (!entry) {
    return res.status(404).json({ error: "Short URL not found" });
  }

  return res.redirect("/");
};
