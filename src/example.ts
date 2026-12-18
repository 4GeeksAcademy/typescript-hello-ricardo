if (typeof document !== "undefined") {
  import("./style.css").then(() => {
    const app = document.querySelector<HTMLParagraphElement>("#app");
    if (app) {
      app.textContent = "If you can see this, Tailwind is working.";
    }
  });
}

console.log("Hello from src/main.ts");
const avalibleSeat = 0;
const ocupatedSeat = 1;

const seats = [
  [0, 1, 0, 0, 1, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
];

const insitalOcupatedSeds = [
  [1,4,5,8], // 0
  [0,3,6,7,9], // 1
  [2,4,8], // 2
];

console.log('seats iniciales', seats);
console.log('seats iniciales ocupados', insitalOcupatedSeds);

const initalState = () => {
  insitalOcupatedSeds.forEach((fila, indiceFila) => {
    fila.forEach((indiceAsiento => {
      seats[indiceFila][indiceAsiento] = 1;
    }));
  });
}

initalState();
console.log(seats);

export {};

