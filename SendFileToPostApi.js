import express from 'express'
import multer from 'multer'
let app = express()

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'upload')
    },
    filename: function (req, file, cb) {
        cb(null, file.originalname)
    }
})

app.set("view engine", "ejs")
const upload = multer({ storage });

app.get("/", (req, resp) => {
    resp.render("files")
})

app.post("/upload", upload.single("myfile"), (req, resp) => {

    console.log(req.file)
    resp.send({
        message: 'file uploaded',
        info: req.file
    })


})

app.listen(3200)