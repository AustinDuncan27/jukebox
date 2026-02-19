import express from "express";
const router = express.Router();

import { getTracks, getTrackById } from "#db/queries";

router.get("/", async (req, res, next) => {
  try {
    const tracks = await getTracks();
    res.send(tracks);
  } catch (err) {
    next(err);
  }
});

router.get("/:id", async (req, res, next) => {
  try {
    const track = await getTrackById(req.params.id);
    if (!track) {
      return res.status(404).send("Track not found - even Spider-Man couldn't find that song! 🕷️");
    }

    res.send(track);
  } catch (err) {
    next(err);
  }
});

export default router;