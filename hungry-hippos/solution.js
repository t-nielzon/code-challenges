// solution.js
class Game {
  constructor(board) {
    this.board = board;
  }

  play() {
    if (!this.board || this.board.length === 0) {
      return 0;
    }

    const rows = this.board.length;
    const cols = this.board[0].length;
    const visited = Array.from({ length: rows }, () => Array(cols).fill(false));
    let leaps = 0;

    const bfs = (startRow, startCol) => {
      const queue = [[startRow, startCol]];
      visited[startRow][startCol] = true;

      while (queue.length > 0) {
        const [row, col] = queue.shift();
        const directions = [[-1, 0], [1, 0], [0, -1], [0, 1]];

        for (const [dr, dc] of directions) {
          const newRow = row + dr;
          const newCol = col + dc;

          if (
            newRow >= 0 &&
            newRow < rows &&
            newCol >= 0 &&
            newCol < cols &&
            !visited[newRow][newCol] &&
            this.board[newRow][newCol] === 1
          ) {
            visited[newRow][newCol] = true;
            queue.push([newRow, newCol]);
          }
        }
      }
    };

    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        if (this.board[row][col] === 1 && !visited[row][col]) {
          bfs(row, col);
          leaps++;
        }
      }
    }

    return leaps;
  }
}