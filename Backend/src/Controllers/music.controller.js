const musicModel = require("../Models/music.model");
const albumModel = require("../Models/album.model");
const { UploadFiles } = require("../Services/storage");

async function createMusic(req, res) {

        const { title } = req.body;
        const file = req.file;

        if (!file) {
            return res.status(400).json({
                message: "File is required"
            });
        }

        const result = await UploadFiles(file.buffer.toString("base64"));

        const music = await musicModel.create({
            uri: result.url,
            title,
            artist: req.user.id
        });

        return res.status(201).json({
            message: "New Music Created",
            music: {
                id: music._id,
                uri: music.uri,
                title: music.title,
                artist: music.artist
            }
        });  
}

async function createAlbum(req, res) {

        const {title , musicIds} = req.body;
        
        const album = await albumModel.create({
           title,
           artist : req.user.id,
           musics : musicIds
        });

        return res.status(201).json({
            message: "New Album Created",
            album: {
                id: album._id,
                title: album.title,
                artist: album.artist,
                musics: album.musics
            }
        });

}

async function getAllMusics(req,res) {

    const musics = await musicModel.find()

    res.status(200).json({
        message:"Music fetched successfully!",
        musics:musics
    })
}

async function getAllAlbums(req,res) {

    const albums = await albumModel.find()

    res.status(200).json({
        message :"All albums fetched successfully!",
        albums:albums
    })
}

module.exports = {
    createMusic,
    createAlbum,
    getAllMusics,
    getAllAlbums
};