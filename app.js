import express from "express";
const app = express();

app.use(express.json());

import tracksRouter from "#api/tracks";
import playlistsRouter from "#api/playlists";

app.use("/tracks", tracksRouter);
app.use("/playlists", playlistsRouter);

app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status ?? 500).send(err.message ?? "Something went wrong on Spider-Man's jukebox! 🕷️");
});

export default app;