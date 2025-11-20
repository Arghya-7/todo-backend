const express = require('express');
const router = express.Router();
const todoController = require('../controller/todo.controller');

router.post('/todo', todoController.saveToDoTask);
router.get('/todo', todoController.getAllToDoTasks);

module.exports = router;