import express from "express";
const router = express.Router();
import { getPlaylists, getPlaylistById, createPlaylist, getPlaylistTracks, addTrackToPlaylist } from "#db/queries";

router.get("/", async (req, res, next) => {
  try {
    const playlists = await getPlaylists();
    res.send(playlists);
  } catch (err) {
    next(err);
  }
});

router.post("/", async (req, res, next) => {
  try {
    if (!req.body) {
      return res.status(400).send("Missing request body! 🕸️");
    }
    const { name, description } = req.body;
    if (!name || !description) {
      return res.status(400).send("Missing required fields: need both name and description! 🕸️");
    }
    const newPlaylist = await createPlaylist(name, description);
    res.status(201).send(newPlaylist);
  } catch (err) {
    next(err);
  }
});

router.get("/:id", async (req, res, next) => {
  try {
    const playlist = await getPlaylistById(req.params.id);
    if (!playlist) {
      return res.status(404).send("Playlist not found! 🕷️");
    }
    res.send(playlist);
  } catch (err) {
    next(err);
  }
});

router.get("/:id/tracks", async (req, res, next) => {
  try {
    const playlist = await getPlaylistById(req.params.id);

    if (!playlist) {
      return res.status(404).send("Playlist not found! 🕷️");
    }
    const tracks = await getPlaylistTracks(req.params.id);
    res.send(tracks);
  } catch (err) {
    next(err);
  }
});

router.post("/:id/tracks", async (req, res, next) => {
  try {
    const playlist = await getPlaylistById(req.params.id);
    if (!playlist) {
      return res.status(404).send("Playlist not found! 🕷️");
    }
    if (!req.body) {
      return res.status(400).send("Missing request body! 🕸️");
    }
    const { trackId } = req.body;
    if (!trackId) {
      return res.status(400).send("Missing required field: trackId! 🕸️");
    }
    const newPlaylistTrack = await addTrackToPlaylist(req.params.id, trackId);
    res.status(201).send(newPlaylistTrack);
  } catch (err) {
    next(err);
  }
});

export default router;