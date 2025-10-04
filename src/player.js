export function PlayerFactory(gameBoard) {
  const alreadyAttackedCoordinates = []; // keeps track of all previous attacks

  function randomAttack(opponentBoard) {
    let x, y;

    //  Generate a unique coordinate
    do {
      x = Math.floor(Math.random() * 10); // assuming 10x10 board
      y = Math.floor(Math.random() * 10);
    } while (
      alreadyAttackedCoordinates.some(
        (coord) => coord[0] === x && coord[1] === y
      )
    );

    //  Attack the opponent board
    opponentBoard.receiveAttack([x, y]);

    //  Remember this coordinate so it won't repeat
    alreadyAttackedCoordinates.push([x, y]);

    return [x, y]; // optional, can help with testing/debugging
  }

  return { board: gameBoard, randomAttack };
}
