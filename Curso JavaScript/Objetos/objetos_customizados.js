function changeName(name) {
    this.name = name
    this.updatedAt = new Date()
}
// function expres tem this dinamico, depende de quem chama

// const changeName = name => {
//     console.log(name)
//     console.log(this)
// }
// arow function tem o this fixo 

const task1 = {
    name: "task 1",
    createdAt: new Date(),
    updatedAt: null,
    completed: false,
    changeName
}

const task2 = {
    name: "task 2",
    createdAt: new Date(),
    updatedAt: null,
    completed: false,
    changeName
}

task1.name = "task 1 updated"
task1.updatedAt = new Date()

task1.changeName("nome atualizado")
task2.changeName("novo nome")

console.log(task1)
console.log(task2)