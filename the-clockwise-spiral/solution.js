function createSpiral(N) {
  // Validate input: must be integer >= 1
  if (!Number.isInteger(N) || N < 1) {
    return [];
  }
  
  // Initialize NxN matrix filled with zeros
  const matrix = Array(N).fill(null).map(() => Array(N).fill(0));
  
  // Direction vectors for clockwise movement: right, down, left, up
  const directions = [[0, 1], [1, 0], [0, -1], [-1, 0]];
  let dirIndex = 0;
  
  let row = 0, col = 0;
  
  // Fill the spiral with numbers 1 to N*N
  for (let num = 1; num <= N * N; num++) {
    matrix[row][col] = num;
    
    if (num < N * N) {
      // Calculate next position in current direction
      let nextRow = row + directions[dirIndex][0];
      let nextCol = col + directions[dirIndex][1];
      
      // Turn clockwise if next position is out of bounds or already filled
      if (nextRow < 0 || nextRow >= N || nextCol < 0 || nextCol >= N || matrix[nextRow][nextCol] !== 0) {
        dirIndex = (dirIndex + 1) % 4;
        nextRow = row + directions[dirIndex][0];
        nextCol = col + directions[dirIndex][1];
      }
      
      row = nextRow;
      col = nextCol;
    }
  }
  
  return matrix;
}