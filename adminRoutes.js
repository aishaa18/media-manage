const express = require("express");
const Media = require("../models/media");

const router = express.Router();

// Add Media
router.post("/add", async (req, res) => {
  try {
    const media = new Media(req.body);
    await media.save();
    res.status(201).json({ message: "Media added successfully", media });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to add media", error: error.message });
  }
});

// Get All Media
router.get("/", async (req, res) => {
  try {
    const media = await Media.find();
    res.status(200).json(media);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch media", error: error.message });
  }
});

// Delete Media
router.delete("/:id", async (req, res) => {
  try {
    await Media.findByIdAndDelete(req.params.id);
    res.json({ message: "Media deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete media" });
  }
});

module.exports = router;
