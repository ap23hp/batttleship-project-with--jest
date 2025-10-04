import { PlayerFactory } from "../src/player";
const fakeBoard = {
  receiveAttack: jest.fn(), // this just records calls
};

test("randomAttack never attacks the same spot twice", () => {
  const player = PlayerFactory();

  const attacks = [];

  for (let i = 0; i < 10; i++) {
    const [x, y] = player.randomAttack(fakeBoard);
    const key = `${x},${y}`;

    // Check that this coordinate hasn’t been attacked before
    expect(attacks).not.toContain(key);

    attacks.push(key);
  }

  // check that receiveAttack was called 10 times
  expect(fakeBoard.receiveAttack).toHaveBeenCalledTimes(10);
});
