import { gameBoard, renderBoard } from "./board";
import "./style.css";
let Body = document.getElementById("content");
let Chp1, Chp2, Chp31, Chp32;

Chp1 = document.createElement('div');
Body.appendChild(Chp1);
Chp1.className = "chp1";

const p1Up = document.createElement('div');
p1Up.className = "p1up";
const p1Down = document.createElement('div');
p1Down.className = "p1down";
const  p1Left = document.createElement('div');
p1Left.className = "p1left";
const p1Right = document.createElement('div');
p1Right.className = "p1right";

Chp1.appendChild(p1Up);
Chp1.appendChild(p1Down);
p1Up.appendChild(p1Left);
p1Up.appendChild(p1Right);

const p1Start = document.createElement('button');
p1Start.type = "submit";
// p1Start.onclick = ;
p1Left.appendChild(p1Start);
p1Start.textContent = "Start";
p1Start.className = "p1start";

const player1 = document.createElement('div');
Chp1.appendChild(player1);
player1.className = "player1";

const p1 = document.createElement('div');
player1.appendChild(p1);
p1.textContent = "Player-One";
p1.className = "p1";

const p1Name = document.createElement('input');
player1.appendChild(p1Name);
p1Name.type = "text";
p1Name.value = "Human";
p1Name.className = "p1name";

const player1Board = gameBoard();
let p1Board = document.createElement('div');
renderBoard(player1Board.Board, p1Board);
p1Left.appendChild(p1Board);
p1Board.style.display = 'grid';
p1Board.style.gridTemplateColumns = 'repeat(10, 35px)';
p1Board.style.gridTemplateRows = 'repeat(10, 35px)';
p1Board.className = "p1board";

let p1Dockyard = document.createElement('div');
p1Left.appendChild(p1Dockyard);
p1Dockyard.className = "p1dockyard";

let p1Carrier = document.createElement('div');
p1Carrier.draggable = true;
p1Carrier.dataset.length = 5;
p1Carrier.dataset.name = "Carrier";
p1Carrier.dataset.axis = "horizontal";
p1Dockyard.appendChild(p1Carrier);
p1Carrier.className = "p1carrier";

let p1BattleShip = document.createElement('div');
p1BattleShip.draggable = true;
p1BattleShip.dataset.length = 4;
p1BattleShip.dataset.name = "Battleship";
p1BattleShip.dataset.axis = "horizontal";
p1Dockyard.appendChild(p1BattleShip);
p1BattleShip.className = "p1battleship";

let p1Destroyer = document.createElement('div');
p1Destroyer.draggable = true;
p1Destroyer.dataset.length = 3;
p1Destroyer.dataset.name = "Destroyer";
p1Destroyer.dataset.axis = "horizontal";
p1Dockyard.appendChild(p1Destroyer);
p1Destroyer.className = "p1destroyer";

let p1Frigate = document.createElement('div');
p1Frigate.draggable = true;
p1Frigate.dataset.length = 2;
p1Frigate.dataset.name = "Frigate";
p1Frigate.dataset.axis = "horizontal";
p1Dockyard.appendChild(p1Frigate);
p1Frigate.className = "p1frigate";

let p1submarine = document.createElement('div');
p1submarine.draggable = true;
p1submarine.dataset.length = 1;
p1submarine.dataset.name = "Submarine";
p1submarine.dataset.axis = "horizontal";
p1Dockyard.appendChild(p1submarine);
p1submarine.className = "p1submarine";

Array.from(p1Dockyard.children).forEach((Element) => {
    Element.addEventListener("click", () => {
        if(Element.dataset.axis = "horizontal"){
            Element.dataset.axis == "vertical";
            return;
        }
        else if(Element.dataset.axis = "vertical"){
            Element.dataset.axis == "horizontal";
        }
    })
})
let data = "";
Array.from(p1Dockyard.children).forEach((Element) => {
    Element.addEventListener("dragstart", (event) => {
      data = event.target;
    });
    p1Board.addEventListener("dragover", (event) => {
        event.preventDefault();
    })
    p1Board.addEventListener("drop", (event) => {
        event.preventDefault();

        if(data){
            p1Board.appendChild(data);
            data = "";
        }
    })
});
let auto = document.createElement('button');
auto.type = "button";
p1Left.appendChild(auto);
auto.textContent = "Automatically Place";
auto.className = "auto";

p1Down.textContent = "Click on the ship to change it's axis on the board";
p1Down.style.textAlign = "center";