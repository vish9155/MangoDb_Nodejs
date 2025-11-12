import express from 'express'
import path from 'path'
import { MongoClient, ObjectId } from 'mongodb'

let dbName = 'Task'
let collectionName = 'todo'
let url = `mongodb://localhost:27017`
let client = new MongoClient(url)

await client.connect().then(() => {
    console.log('__________Connected____________')
})
    .catch((err) => {
        console.log('Erorr_______' + err)
    })

let db = client.db(dbName)
let collection = db.collection(collectionName)

let absPath = path.resolve('public')
//console.log(absPath)
let app = express()
app.use(express.urlencoded({ extended: true }))
app.use(express.static(absPath))
app.set("view engine", 'ejs')


//getdata

app.get("/", async (req, resp) => {

    let result = await collection.find().toArray()
    // console.log(result)
    resp.render('Home', { result })
})



app.get("/add", (req, resp) => {
    resp.render('AddTask')
})

// add data

app.post("/addtask", async (req, resp) => {
    //  console.log(req.body)
    let result = await collection.insertOne(req.body)
    if (result) {
        resp.redirect("/")
    }
    else {
        resp.redirect("/add")
    }
})



//populate data

app.get("/update/:_id", async (req, resp) => {
    let _id = req.params._id.trim()
    let result = await collection.findOne({ _id: new ObjectId(_id) })
    console.log(result)
    resp.render('Update', { result })
})

//updatedata

app.post("/updatedata/:_id", async (req, resp) => {
    let _id = req.params._id;

    console.log(_id)
    console.log(req.body)
    let result = await collection.updateOne({ _id: new ObjectId(_id) }, { $set: req.body })
    if (result) {
        resp.redirect('/')
    }
    else {
        resp.send("Some Error")
    }

})

// delete data


app.get("/delete/:_id", async (req, resp) => {
    let _id = req.params._id;

    console.log(_id)

    let result = await collection.deleteOne({ _id: new ObjectId(_id) })
    if (result) {
        resp.redirect('/')
    }
    else {
        resp.send("Some Error")
    }

})


//delete multiple item

app.post("/multi-delete", async (req, resp) => {
    console.log(req.body)
    let selectedtask = undefined;
    if (Array.isArray(req.body.selecttask)) {
        selectedtask = req.body.selecttask.map((id) => new ObjectId(id))
    }
    else {
        selectedtask = [new ObjectId(req.body.selecttask)]
    }

    console.log(selectedtask)
    let result = await collection.deleteMany({ _id: { $in: selectedtask } })
    if (result) {
        resp.redirect("/")
    }
    else {
        resp.send("some error")
    }
})

app.listen(3200)