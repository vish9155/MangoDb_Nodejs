// cookies -> it is a small piece of data

// how to set and get cookies

// import express from 'express'

// let app = express()
// app.use(express.urlencoded({ extended: true }))
// app.set("view engine", "ejs")
// app.get("/login", (req, resp) => {

//     resp.render("login")
// })
// app.post("/save", (req, resp) => {

//     console.log(req.body)
//     let result = req.body
//     resp.setHeader("set-cookie", 'name=true')
//     resp.setHeader("set-cookie", `name=${req.body.name}`)

//     resp.render('profile', { result })

// })

// app.get("/", (req, resp) => {
//     let cookiedata = req.get("cookie")
//     console.log(cookiedata)
//     cookiedata = cookiedata.split(";")
//     console.log(cookiedata)
//     cookiedata = cookiedata[2].split("=")
//     console.log(cookiedata)
//     let result = cookiedata
//     resp.render("home", { name: result[1] })
// })


// app.listen(3200)

// sesions

// import express from 'express'
// import session from 'express-session'

// let app = express()
// app.use(session({
//     secret: 'apple',
//     resave: false,
//     saveUninitialized: true
// })
// )


// app.use(express.urlencoded({ extended: true }))
// app.set("view engine", "ejs")


// app.get("/login", (req, resp) => {

//     resp.render("login")
// })
// app.post("/save", (req, resp) => {

//     console.log(req.session.data)
//     req.session.data = req.body
//     let result = req.session.data
//     console.log(req.session.data = req.body)

//     resp.render('profile', { result })

// })

// app.get("/", (req, resp) => {

//     let result = req.session.data
//     console.log(result)
//     resp.render("home", { result })
// })


// app.listen(3200)

// send email


// import express from 'express'
// import nodemailer from 'nodemailer'
// let app = express()
// app.use(express.urlencoded({ extended: true }))
// app.set("view engine", "ejs")

// let transport = nodemailer.createTransport({
//     service: 'gmail',
//     auth: {
//         user: 'vishaljpkumar4970@gmail.com',
//         pass: 'meyo awnw lygv judv'
//     }
// })

// app.get("/", (req, resp) => {
//     resp.render("email")
// })

// app.post("/email", (req, resp) => {

//     let mailoption = {
//         from: req.body.from,
//         to: req.body.to,
//         subject: req.body.subject,
//         text: req.body.email,
//     }

//     transport.sendMail(mailoption,(err,info)=>{
//         if(err)
//         {
//             resp.send('mail operation failed')
//         }
//         else{
//             resp.send('mail send')
//         }
//     })

//     resp.send('mailsend')
// })

// app.listen(3200)

// send a file to post api

import express from 'express'
import multer from 'multer'

let app = express()

app.use(express.urlencoded({ extended: true }))
app.set("view engine", "ejs")

let storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'upload')
    },
    filename: function (req, file, cb) {
        cb(null, file.originalname)
    }
})

let upload = multer({ storage })

app.get("/", (req, resp) => {
    resp.render("files")
})

app.post("/upload", upload.single("myfile"), (req, resp) => {
    console.log(req.file)
    console.log(req.body)
    resp.send({
        message: 'file uploaded',
        info: req.file
    })

})
app.listen(3200)