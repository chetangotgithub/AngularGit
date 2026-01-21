const model = require("../models/test.model")

const createTasks = async (req,res,next) => {

        const {title,description,status,priority,dueDate} = req.body

        const createModel = await model.create({
            title,
            description,
            status,
            priority,
            dueDate
        })

        console.log(createModel)
        return res.status(201).json({"status" : "success", "message": "Task added successfully"})
}

const getTask = async (req,res,next) => {
        const tasks = await model.find({}).lean()

        console.log(tasks)
        return res.status(200).json({"status" : "success", "message": "Task added successfully", "tasks" : tasks})
}

module.exports = {createTasks, getTask}