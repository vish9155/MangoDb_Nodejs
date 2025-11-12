import express from 'express'
import session from 'express-session'


let app = express()

app.use(session({
    secret: 'apple',
    resave: false,
    saveUninitialized: true
}))
app.use(express.urlencoded({ extended: true }))
app.set("view engine", "ejs")
app.get("/login", (req, res) => {
    res.render("login")
})
app.post("/save", (req, resp) => {
    req.session.data = req.body
    let result = req.session.data
    console.log(req.session.data = req.body)
    resp.render("profile", { result })

})
app.get("/", (req, resp) => {
    let result = req.session.data
    console.log(result)
    resp.render("home", { result })
})

app.listen(3200)