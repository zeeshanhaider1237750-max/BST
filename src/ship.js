
let Ship = (lengthShip, name) => {
    if(lengthShip == 1){
        name = submarine;
    }
    else if(lengthShip == 2){
        name = frigate;
    }
    else if(lengthShip == 3){
        name = destroyer;
    }
    else if(lengthShip == 4){
        name = battleship;
    }
    else if(lengthShip == 5){
        name = carrier;
    }
  let hit = () => {
    let hits = 0;
    hits = hits + 1;
  };
  let isSunk = () => {
    if (hits >= lengthShip) {
      return hits >= lengthShip;
    } else {
      return hits <= lengthShip;
    }
  };
  return { lengthShip, hit, isSunk };
};
export { Ship };
