// how to set and get cookies

import express from 'express'

let app = express()

app.use(express.urlencoded({ extended: true }))
app.set("view engine", "ejs")

app.get("/login", (req, resp) => {
    resp.render("login")
})

// to set the cookies

app.post("/save", (req, resp) => {
    resp.setHeader("set-cookie", 'login=true')
    resp.setHeader("set-cookie", "name=" + req.body.name)
    let result = req.body
    console.log(result)
    resp.render("profile", { result })
})

// to get the cookies

app.get("/", (req, resp) => {
    let cookiedata = req.get("cookie")
    console.log(cookiedata)
    cookiedata = cookiedata.split(";")
    console.log(cookiedata)
    cookiedata = cookiedata[1].split("=")
    console.log(cookiedata)
    resp.render("home", { name: cookiedata[1] })
})

app.listen(3200)