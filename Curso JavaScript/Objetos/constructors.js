// para criar uma função construtora usamos letra maiuscula para nomea-la 
function Task(){
    this.name = "task 1"
    this.createdAt = new Date()
}

const task1 = new Task()