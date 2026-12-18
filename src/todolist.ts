interface Task {
  id: number;
  title: string;
  isCompleted: boolean;
  priority: number;
  user: {
    name: string;
    lastname: string;
  }
}

const task: Task = {
  id: 1,
  title: 'Aprendiendo Typescript',
  isCompleted: false,
  priority: 1,
  user: {
    name: 'pepito',
    lastname: 'margarita'
  }
};

// console.log(task.title);
// console.log(task["id"]);
// const key = 'isCompleted';

// console.log(task[key]);

//mutuaciones 
task.isCompleted = true;
task.priority = 3;
task.title = 'Aprendiendo a programar';

console.log('antes de la copia',task);

//inmutable
const task2 = structuredClone(task);
task2.title = 'aprendiendo objetos';
task2.user.name = 'hola que tal!';

console.log('la copia', task2);
console.log('despues de la copia',task);