let arr = [ {id: 1, description: "Item1"},
            {id: 2, description: "Item2"}];
module.exports.saveAll = (req) => {
    console.log(`req in repo: ${req}`);
    arr = [...req]; 
    return arr;
}

module.exports.findAll = () => {
    return arr;
}