import { Ship } from "./ship";
let gameBoard = () => {
  let ships = [];
  let Board = [];
  for (let x = 0; x <= 9; x++) {
    let row = [];
    for (let y = 0; y <= 9; y++) {
      row.push(null);
    }
    Board.push(row);
  }
  let place = (shipLength, x, y, axis) => {
    let stats = "";
    if (
      axis == "horizontal" &&
      x + shipLength <= 10 &&
      x >= 0 &&
      y >= 0 &&
      y < 10
    ) {
      stats = true;
    } else if (
      axis == "vertical" &&
      y + shipLength <= 10 &&
      x >= 0 &&
      y >= 0 &&
      x < 10
    ) {
      stats = true;
    } else {
      stats = false;
    }
    if (stats == false) {
      return;
    }
    let deploy = true;
    for (let i = 0; i < shipLength; i++) {
      if (axis == "horizontal" && Board[y][x + i] !== null) {
        deploy = false;
      }
      if (axis == "vertical" && Board[y + i][x] !== null) {
        deploy = false;
      }
    }

    if (stats == true && deploy == true) {
      const newShip = Ship(shipLength);
      ships.push(newShip);
      for (let i = 0; i < shipLength; i++) {
        if (axis == "horizontal") {
          Board[y][x + i] = newShip;
        } else if (axis == "vertical") {
          Board[y + i][x] = newShip;
        }
      }
      return true;
    }
  };

  return { Board, place };
};
let renderBoard = (board, boardElement) => {
  boardElement.innerHTML = "";
  for (let y = 0; y < 10; y++) {
    for (let x = 0; x < 10; x++) {
      const cell = document.createElement("div");
      cell.style.border = "1px solid black";

      cell.dataset.x = x;
      cell.dataset.y = y;

      if (board[y][x] !== null) {
        cell.style.backgroundColor = "grey";
      }
      boardElement.appendChild(cell);
    }
  }
};
export { gameBoard, renderBoard };
