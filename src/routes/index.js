import express from "express";
const router = express.Router();

router.get("/", (req, res) => {
  res.send("Welcome to Mood Logger Home!");
});

router.get("/add-mood", (req, res) => {
  res.send("Halaman form untuk input mood");
});

export default router;