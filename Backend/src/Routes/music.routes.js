const express = require("express");
const musicController = require("../Controllers/music.controller");
const artistMiddleware = require("../middlewares/authArtist.middleware")
const userMiddleware = require("../middlewares/authUser.middleware")
const multer = require("multer");
const router = express.Router();

const upload = multer({storage:multer.memoryStorage()})

router.post("/upload",artistMiddleware.authArtist,upload.single("music"),musicController.createMusic);
router.post("/album",artistMiddleware.authArtist,musicController.createAlbum);
router.get("/getAllMusics",userMiddleware.authUser,musicController.getAllMusics);
router.get("/getAllAlbums",userMiddleware.authUser,musicController.getAllAlbums);

module.exports = router
