import { ShipFactory } from "../src/ship";

test("a new ship of length 3 is not sunk", () => {
  const ship = ShipFactory(3);
  expect(ship.isSunk()).toBe(false);
});

test("ship registers a hit", () => {
  const ship = ShipFactory(2);
  ship.hit();
  expect(ship.isSunk()).toBe(false);
});

test("ship sinks after last hit", () => {
  const ship = ShipFactory(2);
  ship.hit();
  ship.hit();
  expect(ship.isSunk()).toBe(true);
});

test("ship of length 3 is not sunk after 2 hits", () => {
  const ship = ShipFactory(3);
  ship.hit();
  ship.hit();
  expect(ship.isSunk()).toBe(false);
});
