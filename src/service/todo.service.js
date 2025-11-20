const todoRepository = require('../repository/todo.repository');
module.exports.saveAllToDos = (req) => {
    return todoRepository.saveAll(req);
}

module.exports.getAllToDos = () => {
    return todoRepository.findAll();
}