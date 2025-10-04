import { ShipFactory } from "./ship.js";

export function gameBoardFactory() {
  const board = {};
  const missedAttacks = [];
  function placeShip(ship, [x, y]) {
    board[`${x},${y}`] = ship;
  }

  function getShipAt([x, y]) {
    return board[`${x},${y}`];
  }

  function receiveAttack([x, y]) {
    const target = getShipAt([x, y]);
    if (target) {
      return target.hit(); // return result from ship’s hit()
    } else {
      missedAttacks.push([x, y]);
      return "miss"; // so test can check it
    }
  }

  function getMissedAttacks() {
    return missedAttacks;
  }

  function allShipsSunk(){
const ships = Object.values(board); // Object.values(board) to get an array of all ships.
if(ships.every(ship => ship.isSunk())){
 return true
}else {
return false
}
}
  return { placeShip, getShipAt, receiveAttack, getMissedAttacks,allShipsSunk };
}
