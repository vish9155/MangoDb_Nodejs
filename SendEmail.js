import express from 'express'
import nodemailer from 'nodemailer'

let app = express()

const transport = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: 'vishaljpkumar4970@gmail.com',
        pass: 'meyo awnw lygv judv'
    }
})

app.use(express.urlencoded({ extended: false }))
app.set("view engine", "ejs")

app.get("/mail", (req, resp) => {
    resp.render("email")
})
app.post("/email", (req, res) => {
    console.log(req.body)
    const mailoption = {
        from: req.body.to,
        to: req.body.to,
        subject: req.body.subject,
        text: req.body.email
    }
    transport.sendMail(mailoption, (err, info) => {
        if (err) {
            req.send('email operation failed')
        }
        else {
            res.send('email send')
        }
    })
    res.send('emailsend')
})
app.listen(3200)