const todoService = require('../service/todo.service');

module.exports.saveToDoTask = (req, res) => {
    console.log(`req body: ${req}`);
    const task = req.body;
    return res.status(200).json(todoService.saveAllToDos(task));
}

module.exports.getAllToDoTasks = (req, res) => {
    return res.status(200).json(todoService.getAllToDos());
}