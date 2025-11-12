// import express from 'express'
// import { MongoClient, ObjectId } from 'mongodb'
// let app = express()
// app.use(express.urlencoded({ extended: true }))
// app.use(express.json())
// const dbName = 'College';
// const url = 'mongodb://localhost:27017';
// const client = new MongoClient(url)

// await client.connect().then(() => {
//     console.log('________________connected___________________')
// })
//     .catch((err) => { console.log('Error on connection.....') })

// let db = client.db(dbName)
// let collection = db.collection('student');
// app.set('view engine', 'ejs')

// app.get("/", async (req, res) => {
//     let result = await collection.find().toArray()
//     res.send(result)
// })


// app.get("/ui", async (req, res) => {

//     let result = await collection.find().toArray()
//     res.render('StudentTable', { result })

// })

// app.get("/student", (re, res) => {
//     res.render('AddStudent')
// })

// app.post("/studentadd", async (req, res) => {

//     console.log(req.body)
//     let result = await collection.insertOne(req.body)
//     res.send('Data is successfully recorded')

// })

// app.post("/studentadd/api", async (req, res) => {

//     console.log(req.body)
//     let { name, course, roll } = req.body
//     let result = await collection.insertOne(req.body)
//     if (!req.body || !name || !roll || !course) {

//         res.send({
//             message: 'Data is not recorded',
//             success: false,
//             result: null
//         })
//     }
//     else {
//         res.send({
//             message: 'Data is  recorded',
//             success: true,
//             result: req.body
//         })
//     }
// })

// // to populate data

// app.get("/student/update/:_id", async (req, res) => {

//     console.log(req.params._id)
//     let id = req.params._id
//     let result = await collection.findOne({ _id: new ObjectId(id) })
//     console.log(result)
//     res.render("UpdateStudent", { result })

// })

// // to update data through ui
// app.post("/student/update/ui/:_id", async (req, res) => {
//     console.log(req.body)
//     console.log(req.params._id)
//     let id = req.params._id
//     let result = await collection.updateOne({ _id: new ObjectId(id) }, { $set: req.body })
//     console.log(result)
//     res.send('Data is updated')

// })

// // to update data through api

// app.put("/update/:_id", async (req, res) => {
//     console.log(req.body)
//     console.log(req.params._id)
//     let id = req.params._id
//     let result = await collection.updateOne({ _id: new ObjectId(id) }, { $set: req.body })
//     console.log(result)
//     if (result) {
//         res.send({
//             message: 'Data is  updated',
//             success: true,
//             result: req.body
//         })
//     }
//     else {
//         res.send({
//             message: 'Data is not updated',
//             success: false,
//             result: null
//         })
//     }

// })


// // delete data through ui

// app.get("/student/delete/:_id", async (req, res) => {

//     console.log(req.params._id)
//     let id = req.params._id
//     let result = await collection.deleteOne({ _id: new ObjectId(id) })
//     console.log(result)
//     res.send('Data is Deleted')

// })

// // delete data through api


// app.delete("/delete/:_id", async (req, res) => {
   
//     console.log(req.params._id)
//     let id = req.params._id
//     let result = await collection.deleteOne({ _id: new ObjectId(id) })
//     console.log(result)
//       if (result) {
//         res.send({
//             message: 'Data is  Deleted',
//             success: true,
//             result: req.body
//         })
//     }
//     else {
//         res.send({
//             message: 'Data is not Deleted',
//             success: false,
//             result: null
//         })
//     }

// })


// app.listen(3200)