if (typeof document !== "undefined") {
  import("./style.css").then(() => {
    const app = document.querySelector<HTMLParagraphElement>("#app");
    if (app) {
      app.textContent = "If you can see this, Tailwind is working.";
    }
  });
}

console.log("Hello from src/main.ts");

// const seats = [
//   [0, 1, 0, 0, 1, 0, 0, 0, 0, 0],
//   [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
//   [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
//   [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
//   [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
//   [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
//   [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
// ];


const SEAT_TYPE = {
  avalible : 0,
  ocuppied: 1,
  preselected: 2
}

type Seat = 0 | 1 | 2;

interface Room {
  name: string;
  rows: number;
  columns: number;
  seats: Seat[][];
  preselecedSeats: Seat[][];
  ocuppiedSeats: number;
  totalSeats: number;

  buildSeatsRoom(): void;
  getSeats(): Seat[][];
  getPreselectedSeats(): void;
  getOcuppiedTotalSeats(): number;
  getTotalSeats(): number;
  reservedSeat(indexRow:number, columnRow:number): void;
}

const room: Room = {
  name: 'Room1',
  rows: 9,
  columns: 9,
  seats: [],
  ocuppiedSeats: 0,
  totalSeats: 0,
  preselecedSeats: [],
  buildSeatsRoom(){
    const seats: Seat[][] = [];
    for(let row = 0; row < this.rows; row++){
      const rowList = [];

      for(let column = 0; column < this.columns; column++){
        rowList.push(SEAT_TYPE.avalible);
      }
      seats.push(rowList);
    }
    this.seats = seats;
  },
  getSeats() {
    return this.seats;
  },
  // Hacer una mejora de la busqueda -> evitar bucles foreach o for
  getPreselectedSeats(){
    if(!this.seats.length){
      console.log('[ERROR]: No hay asientos en la matrix');
      return;
    }

    this.seats.forEach((row, rowIndex) => {
      if(this.preselecedSeats.length){
        return;
      }
      row.forEach((seat, seatIndex) => {
        if(this.preselecedSeats.length){
          return;
        }

        if (seat ===  SEAT_TYPE.avalible){

          if(seatIndex === row.length -1){
            return;
          }

          const nextSeatIndex = seatIndex + 1;
          if(row[nextSeatIndex] === SEAT_TYPE.ocuppied){
            return;
          }
          this.seats[rowIndex][seatIndex] = SEAT_TYPE.preselected;
          this.seats[rowIndex][nextSeatIndex] = SEAT_TYPE.preselected;
          this.preselecedSeats = [
            [rowIndex, seatIndex],
            [rowIndex, nextSeatIndex]
          ]
        }
      });
    });
  },
  getOcuppiedTotalSeats(){
    const flatSeats = this.seats.flat();
    const ocuppiedSetsList = flatSeats.filter( seat => seat === SEAT_TYPE.ocuppied);
    const ocuppiedSeat = ocuppiedSetsList.length;
    this.ocuppiedSeats = ocuppiedSeat;
    return ocuppiedSeat;
  },
  reservedSeat(indexRow, columnRow){
    if(this.seats[indexRow][columnRow] === SEAT_TYPE.avalible){
      this.seats[indexRow][columnRow] = SEAT_TYPE.ocuppied;
      return;
    }
    console.log(`[ERROR]: el asiento en la fila ${indexRow} y en la columna ${columnRow} esta ocupado`);
  },
  getTotalSeats(){
    const flatSeats = this.seats.flat();
    const totalSeats = flatSeats.length;
    this.totalSeats = totalSeats;
    return totalSeats;

  }
}

room.buildSeatsRoom();
room.getPreselectedSeats();
console.log(room.getSeats());
console.log(room.preselecedSeats);

room.reservedSeat(0,2);
room.reservedSeat(0,3);
room.reservedSeat(0,5);
room.reservedSeat(0,8);

console.log('[ROOM] Ocuppeid seats', room.getOcuppiedTotalSeats());
console.log(room.getSeats());

room.reservedSeat(0,8);
console.log('[ROOM] Total Seats', room.getTotalSeats());


export {};
