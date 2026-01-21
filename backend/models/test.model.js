const mongoose = require("mongoose")

const schema = new mongoose.Schema({
    title: {
        type: String,
        Required : true,
        Unique: true
    },
    description : {
        type: String,
    },
    status : {
        type : String,
        enum : ["pending", "in-progress", "completed"]
    },
    priority : {
        type: String
    },
    dueDate : {
        type: Date
    },
    
},{timestamps : true})

schema.index({status : 1, priority : 1})

module.exports = mongoose.model("test",schema)