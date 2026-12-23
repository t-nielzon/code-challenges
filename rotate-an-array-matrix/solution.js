function rotate(matrix, direction) {
  const n = matrix.length;
  
  // Transpose the matrix
  const transposed = Array.from({ length: n }, (_, i) =>
    Array.from({ length: n }, (_, j) => matrix[j][i])
  );

  if (direction === 'clockwise') {
    // Reverse each row for clockwise rotation
    return transposed.map(row => row.reverse());
  } else {
    // Reverse row order for counter-clockwise rotation
    return transposed.reverse();
  }
}