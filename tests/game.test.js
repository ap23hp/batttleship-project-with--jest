// switchTurn.test.js
import { gameBoardFactory } from "../src/gameboard";
import { PlayerFactory } from "../src/player";
test("switchTurn switches the current player", () => {
  const playerA = { name: "A" };
  const playerB = { name: "B" };

  let currentPlayer = playerA;

  function switchTurn() {
    currentPlayer = currentPlayer === playerA ? playerB : playerA;
  }

  // initial player
  expect(currentPlayer).toBe(playerA);

  // first switch
  switchTurn();
  expect(currentPlayer).toBe(playerB);

  // second switch
  switchTurn();
  expect(currentPlayer).toBe(playerA);
});

test("playTurn attacks opponent and switches turn", () => {
  const board1 = gameBoardFactory();
  const board2 = gameBoardFactory();

  const player1 = PlayerFactory(board1);
  const player2 = PlayerFactory(board2);

  let currentPlayer = player1;

  function switchTurn() {
    currentPlayer = currentPlayer === player1 ? player2 : player1;
  }

  function playTurn(coordinate) {
    const opponent = currentPlayer === player1 ? player2 : player1;
    const result = opponent.board.receiveAttack(coordinate);
    switchTurn();
    return result;
  }

  expect(currentPlayer).toBe(player1);
  playTurn([0, 0]);
  expect(currentPlayer).toBe(player2);
});
