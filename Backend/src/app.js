const express = require("express")
const cookieParser = require("cookie-parser");
const authRoute = require("./Routes/auth.routes");
const musicRoute = require("./Routes/music.routes")


const app = express();

app.use(express.json())
app.use(cookieParser())

app.use("/api/auth",authRoute)
app.use("/api/music",musicRoute)


module.exports = app