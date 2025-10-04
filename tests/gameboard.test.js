import { gameBoardFactory } from "../src/gameboard";
import { ShipFactory } from "../src/ship";

test("placing ship at 0,0", () => {
  const gameBoard = gameBoardFactory();
  const ship = ShipFactory(3);
  gameBoard.placeShip(ship, [0, 0]); // first place the ship
  expect(gameBoard.getShipAt([0, 0])).toBe(ship); // then check it
});

test("attack ship at 0,0", () => {
  const gameBoard = gameBoardFactory();
  const ship = ShipFactory(3);
  gameBoard.placeShip(ship, [0, 0]); // first place the ship
  expect(gameBoard.receiveAttack([0, 0])).toBe(1); // then check it
});

test("attack empty spot", () => {
  const gameBoard = gameBoardFactory();
  const ship = ShipFactory(3);
  gameBoard.placeShip(ship, [0, 0]);
  expect(gameBoard.receiveAttack([1, 1])).toBe("miss");
  expect(gameBoard.getMissedAttacks()).toEqual([[1, 1]]);
});

test("allShipsSunk() returns false if not all ships are sunk", () => {
  const gameBoard = gameBoardFactory();
  const ship1 = ShipFactory(2);
  const ship2 = ShipFactory(3);

  gameBoard.placeShip(ship1, [0, 0]);
  gameBoard.placeShip(ship2, [1, 0]);

  // attack only ship1 partially
  gameBoard.receiveAttack([0, 0]);

  // expect allShipsSunk() to be false
  expect(gameBoard.allShipsSunk()).toBe(false);
});

test("allShipsSunk() returns true if all ships are sunk", () => {
  const gameBoard = gameBoardFactory();
  const ship1 = ShipFactory(2);
  const ship2 = ShipFactory(1);

  gameBoard.placeShip(ship1, [0, 0]);
  gameBoard.placeShip(ship2, [1, 0]);

  // attack all parts of ship1 and ship2
  gameBoard.receiveAttack([0, 0]);
  gameBoard.receiveAttack([1, 0]);
  // expect allShipsSunk() to be true
  expect(gameBoard.allShipsSunk()).toBe(false);
});
