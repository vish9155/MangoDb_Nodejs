// // how to create connection in nodejs using mongoDb

// // import express from 'express'
// // import {MongoClient} from 'mongodb'
// // let app=express()
// // const dbname='College'

// // const url=`mongodb://localhost:27017`
// // const client=new MongoClient(url)

// // async function dbConnection() {

// //     await client.connect()
// //     const db=client.db(dbname);
// //     const Collection=db.collection("student")
// //     const result=await Collection.find().toArray()
// //     console.log(result)

// // }
// // dbConnection()

// // app.listen(3200)

// // 1.(Get)->how to diplay the data in ui or get api method using thunder client or postman.
// // 2.(Post)->save data in mongo db using post methdod trough ui and thunder client or postman -> you use post the data in db use express.json() built-in-middleware.

// //3.(delete)-> you can delete the data using delete api using thunder client or postman or ui

// import express from 'express'
// import { Collection, MongoClient, ObjectId } from 'mongodb'

// let app = express()
// app.set("view engine", "ejs")
// app.use(express.urlencoded({ extended: false }))
// app.use(express.json())
// let dbName = 'Company';
// let url = `mongodb://localhost:27017`
// let client = new MongoClient(url);



// app.get("/", async (req, resp) => {
//     await client.connect()
//     let db = client.db(dbName);
//     let collection = db.collection('employee');
//     let result = await collection.find().toArray()
//     console.log(result)
//     resp.render('employee', { result }) // use for ui data diplaying
//     //resp.send(result) //use in thunder client for test get api work or not
// })
// app.get("/add", (req, rsp) => {
//     rsp.render('add')
// })
// app.post("/savedata", async (req, resp) => {
//     console.log(req.body)
//     await client.connect()
//     let db = client.db(dbName);
//     let collection = db.collection('employee');
//     let result = await collection.insertOne(req.body)
//     console.log(result)
//     resp.send('data saved')
// })

// app.post("/api/savedata", async (req, resp) => {
//     console.log(req.body)
//     let { name, _id, dsg } = req.body
//     if (!name || !_id || !dsg) {
//         resp.send({
//             message: 'Operation post failed any field (name,_id,dsg) is empty',
//             success: false,
//         })
//         return
//     }
//     else {
//         await client.connect()
//         let db = client.db(dbName);
//         let collection = db.collection('employee');
//         let result = await collection.insertOne(req.body)
//         console.log(result)
//         resp.send({
//             message: 'Data stored',
//             success: true,
//             result: req.body
//         })
//     }


// })


// app.delete("/delete/:name", async (req, resp) => {
//     console.log(req.params.name)
//     await client.connect()
//     let db = client.db(dbName);
//     let collection = db.collection('employee');
//     let result = await collection.deleteOne({ name: req.params.name })
//     console.log(result)

//     if (result) {
//         resp.send({
//             message: "Data IS Deleted",
//             success: true
//         })
//     }
//     else {
//         resp.send({
//             message: "Data IS Not Deleted",
//             success: false
//         })
//     }

// })

// app.get("/delete/ui/:name", async (req, resp) => {

//     console.log(req.params.name)
//     await client.connect()
//     let db = client.db(dbName);
//     let collection = db.collection('employee');
//     let result = await collection.deleteOne({ name: req.params.name })
//     console.log(result)

//     if (result) {
//         resp.send('data is deleted')
//     }
//     else {
//         resp.send(`data is not deleted`)
//     }

// })


// app.get("/emp/:_id", async (req, resp) => {

//     console.log(req.params._id)
//     let id = parseInt(req.params._id)
//     await client.connect()
//     let db = client.db(dbName);
//     let collection = db.collection('employee');
//     let result = await collection.findOne({ _id: id })
//     console.log(result)
//     resp.render("updateemp", { result })
// })

// // update through upi use post

// app.post("/emp/:_id", async (req, resp) => {

//     console.log(req.params._id)
//     let id = parseInt(req.params._id)
//     await client.connect()
//     let db = client.db(dbName);
//     let collection = db.collection('employee');
//     let data = req.body
//     delete data._id
//     console.log(data)
//     let result = await collection.updateOne({ _id: id }, { $set: data })
//     console.log(result)
//     if (result) {
//         resp.send('date is updated')
//     }
//     else {
//         resp.send('data is not updated')
//     }


// })

// // update through api use put

// // app.put("/emp/api/:_id", async (req, resp) => {

// //     console.log(req.params._id)
// //     let id = parseInt(req.params._id)
// //     await client.connect()
// //     let db = client.db(dbName);
// //     let collection = db.collection('employee');
// //     let data = req.body
// //     delete data._id
// //     console.log(data)
// //     let result = await collection.updateOne({ _id: id }, { $set: data })
// //     console.log(result)
// //     if (result) {
// //   resp.send({
// //             message: 'Data  updated',
// //             success: true
// //         })
// //     }
// //     else {
// //         resp.send({
// //             message: 'Data Not updated',
// //             success: false
// //         })
// //     }


// // })

// // app.listen(3200)


//_________________________________ Api Integration using mongoose____________________________________

// import express from 'express'
// import Mongoose from 'mongoose'
// let app = express()
// app.use(express.urlencoded({ extended: true }))
// app.set("view engine", 'ejs')
// app.use(express.json())
// let dbName = "Company";
// let url = `mongodb://localhost:27017/${dbName}`

// await Mongoose.connect(url)
//     .then(() => { console.log("________connected________") })
//     .catch(() => { console.log("Database can't connected...........") })

// let schema = Mongoose.Schema({
//     name: String,
//     age: Number,
//     dsg: String,

// }, { versionKey: false })

// let empModel = Mongoose.model("employee", schema, "employee")

// console.log(empModel)

// app.get("/", async (req, res) => {

//     let result = await empModel.find()
//     // console.log(result)
//     res.send(result)
// })

// app.get("/ui", async (req, res) => {

//     let result = await empModel.find()
//     // console.log(result)
//     res.render("employee", { result })
// })

// // add data through mongoose using ui


// app.get("/add", async (req, res) => {

//     res.render("add")
// })

// app.post("/savedata", async (req, resp) => {

//     console.log(req.body)
//     let result = await empModel.create(req.body)
//     // console.log(result)
//     resp.send("New Employee Added")

// })

// // using api



// app.post("/savedata/api", async (req, resp) => {

//     console.log(req.body)
//     let { name, age, dsg } = req.body
//     let result = await empModel.create(req.body)
//     // console.log(result)
//     if (!req.body || !name || !age || !dsg) {
//         resp.send({
//             message: "New Employee Not Added",
//             success: false,
//             ressult: null
//         })
//     }
//     else {
//         resp.send({
//             message: "New Employee Added",
//             success: true,
//             ressult: req.body
//         })
//     }

// })



// app.get("/delete/ui/:_id", async (req, resp) => {

//     let id = req.params._id;
//     console.log(id)
//     // let data = req.body
//     // delete data.id
//     console.log(req.body)

//     let result = await empModel.deleteOne({ _id: id })
//     // let result = await empModel.findByIdAndDelete(id)
//     console.log(result)
//     resp.send('data is deleted')


// })

// app.delete("/delete/:_id", async (req, resp) => {

//     let id = req.params._id;
//     console.log(id)
//     // let data = req.body
//     // delete data.id
//     console.log(req.body)

//     // let result = await empModel.deleteOne({ _id: id })
//     let result = await empModel.findByIdAndDelete(id)
//     console.log(result)
//     if (result) {
//         resp.send({
//             message: "New Employee Not deleted",
//             success: true,
//             ressult: result
//         })
//     }
//     else {
//         resp.send({
//             message: "New Employee Not deleted",
//             success: false,
//             ressult: null
//         })
//     }
// })


// // update through ui


// app.get("/update/ui/:_id", async (req, resp) => {


//     let result = await empModel.findOne({ _id: req.params._id })
//     console.log(result)
//     resp.render("updateemp", { result })

// })


// app.post("/emp/:_id", async (req, resp) => {

//     console.log(req.body)
//     let id = req.params._id
//     let result = await empModel.updateOne({ _id: req.params._id }, { $set: req.body })
//     //let result = await empModel.findByIdAndUpdate(id,{...req.body})
//     console.log(result)

//     resp.send('updated')


// })

// app.put("/emp/api/:_id", async (req, resp) => {

//     console.log(req.body)
//     let id = req.params._id
//     //let result = await empModel.updateOne({ _id: req.params._id }, { $set: req.body })
//     let result = await empModel.findByIdAndUpdate(id, { ...req.body })
//     console.log(result)


//     if (result) {
//         resp.send({

//             message: "New Employee updated",
//             success: true,
//             ressult: req.body
//         })
//     }
//     else {
//         resp.send({
//             message: "New Employee Not updated",
//             success: false,
//             ressult: null
//         })
//     }

// })


// app.listen(3200)

import express from 'express'
import mongoose from 'mongoose'

let app = express()
app.use(express.urlencoded({ extended: true }))
app.use(express.json())
let dbName = "College"
let collection = 'student'
let url = `mongodb://localhost:27017/${dbName}`

let schema = mongoose.Schema({
    name: String,
    roll: Number,
    course: String
})

let stmodel = mongoose.model(collection, schema, collection)

await mongoose.connect(url).then(() => {
    console.log("___________connected__________")
})
    .catch((err) => { console.log("database not connected " + err) })

app.get("/", async (req, resp) => {
    let result = await stmodel.find()
    console.log(result)
    resp.send(result)
})

app.post("/send", async (req, resp) => {
    console.log(req.body)
    let { name, course } = req.body
    let result = await stmodel.create(req.body)
    console.log(result)
    if (name, course) {
        resp.send({
            message: "data is recorded",
            success: true,
            result: req.body
        })
    }
    else {
        resp.send({
            message: "data is not recorded",
            success: false,
            result: null
        })
    }
})

app.put("/update/:_id", async (req, resp) => {
    console.log(req.body)
    let { name, course } = req.body
    let id = req.params._id
    let result = await stmodel.findByIdAndUpdate(id, { ...req.body })
    console.log(result)
    if (result) {
        resp.send({
            message: "data is updated",
            success: true,
            result: req.body
        })
    }
    else {
        resp.send({
            message: "data is not updated",
            success: false,
            result: null
        })
    }
})


app.delete("/delete/:_id", async (req, resp) => {
 

    let id = req.params._id
    let result = await stmodel.findByIdAndDelete(id)
    console.log(result)
    if (result) {
        resp.send({
            message: "data is delete",
            success: true,
            result: result
        })
    }
    else {
        resp.send({
            message: "data is not delete",
            success: false,
            result: null
        })
    }
})

app.listen(3200)
