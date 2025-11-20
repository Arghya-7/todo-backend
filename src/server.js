const express = require('express');
const cors = require('cors');
const toDoRouter = require('./routers/todo.router');
const app = express();

app.use(cors());
app.use(express.json());
app.use('/api', toDoRouter);

module.exports = app;