import { ShipFactory } from "./ship";
import { gameBoardFactory } from "./gameboard";
import { PlayerFactory } from "./player";
// create boards
const board1 = gameBoardFactory();
const board2 = gameBoardFactory();

// create players
const player1 = PlayerFactory(board1);
const player2 = PlayerFactory(board2);

// track whose turn it is
let currentPlayer = player1;

// simple function to switch turns
function switchTurn() {
  currentPlayer = currentPlayer === player1 ? player2 : player1;
}

function playTurn(coordinate) {
  const opponent = currentPlayer === player1 ? player2 : player1;

  // currentPlayer attacks opponent's board
  const result = opponent.board.receiveAttack(coordinate);

  // switch turn after attack
  switchTurn();

  return result; // "hit" or "miss"
}

function isGameOver() {
  /* check if player1's ships all sunk */
if (player1.board.allShipsSunk()) {
    return player2;
  }
  /* check if player2's ships all sunk */
if (player2.board.allShipsSunk()) {
    return player1;
  }
  return null;
}
