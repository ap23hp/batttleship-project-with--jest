import { gameBoardFactory } from "./src/gameboard.js";
import { ShipFactory } from "./src/ship.js";
import { PlayerFactory } from "./src/player.js";

const game = gameBoardFactory();
const ship = ShipFactory(3);
game.placeShip(ship, [0, 1]);
game.placeShip(ship, [1, 1]);
console.log(game.getShipAt([0, 1]));
game.receiveAttack([0,1])
game.receiveAttack([0,1])
game.receiveAttack([0,1])
game.allShipsSunk()

const player1Board = gameBoardFactory();
const player2Board = gameBoardFactory();

const player1 = PlayerFactory(player1Board);
const player2 = PlayerFactory(player2Board);

// Player1 attacks Player2
player1.randomAttack(player2Board);

// Player2 attacks Player1
player2.randomAttack(player1Board);