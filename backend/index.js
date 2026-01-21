const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv")
const taskControler = require("./routes/app.routes")
const app = express();

dotenv.config()
app.use(express.json())
app.use((err,req,res,next) => {
    if(err.code == "11000"){
        res.status(409).json({"status": "failure", "message": "title already exists"})
    }
    res.status(500).json({status :"Failure", "message" :"Internal Server Error"})
})

app.use("/api",taskControler)


app.get("/",(req,res,next) => {
    res.status(200).send("Hello World")
})


console.log(process.env.MONGODB_URI)

const mongodbConnection = async () => {
    try {
    const connection  = await mongoose.connect(process.env.MONGODB_URI);
    app.listen(3000, () => {
        console.log("Server Listening at PORT 3000")
    })
    } catch (error) {
        console.log(error)
        process.exit(1)
    }

}

mongodbConnection()