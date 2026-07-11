const express = require("express");
const router = express.Router();

const Song = require("../models/Song");
const authMiddleware = require("../middleware/authMiddleware");

// ==========================
// Save Song
// ==========================
router.post("/", authMiddleware, async (req, res) => {

    try {

        const { title, notes } = req.body;

        if (!title || !notes || notes.length === 0) {
            return res.status(400).json({
                message: "Title and notes are required."
            });
        }

        const song = new Song({

            userId: req.user.id,
            title,
            notes

        });

        const savedSong = await song.save();

        res.status(201).json({

            message: "Song Saved Successfully",
            song: savedSong

        });

    } catch (err) {

        console.error("Save Song Error:", err);

        res.status(500).json({

            error: err.message

        });

    }

});

// ==========================
// Fetch Songs
// ==========================
router.get("/", authMiddleware, async (req, res) => {

    try {

        const songs = await Song.find({

            userId: req.user.id

        }).sort({

            createdAt: -1

        });

        res.status(200).json(songs);

    } catch (err) {

        console.error("Fetch Songs Error:", err);

        res.status(500).json({

            error: err.message

        });

    }

});

// ==========================
// Delete Song
// ==========================
router.delete("/:id", authMiddleware, async (req, res) => {

    try {

        const deletedSong = await Song.findOneAndDelete({

            _id: req.params.id,
            userId: req.user.id

        });

        if (!deletedSong) {

            return res.status(404).json({

                message: "Song not found"

            });

        }

        res.json({

            message: "Song Deleted"

        });

    } catch (err) {

        console.error("Delete Song Error:", err);

        res.status(500).json({

            error: err.message

        });

    }

});

module.exports = router;