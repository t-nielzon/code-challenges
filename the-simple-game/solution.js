function solve(s) {
  if (s.length === 0) return [];
  
  const queue = [[s, []]]; // [state, moves]
  const shortestDist = { [s]: 0 }; // state -> shortest distance
  const solutions = []; // winning sequences
  let minSolutionLength = Infinity;
  
  while (queue.length > 0) {
    const [current, moves] = queue.shift();
    
    // Skip if we already found shorter solutions
    if (moves.length > minSolutionLength) continue;
    
    // Skip if this is not on a shortest path to this state
    if (shortestDist[current] < moves.length) continue;
    
    const leftmost = parseInt(current[0]);
    
    // Try all possible moves
    for (let k = 1; k <= leftmost && k <= current.length; k++) {
      let valid = false;
      let next = "";
      
      if (k === current.length) {
        // Final move - must be exact
        if (k === leftmost) {
          valid = true;
          next = "";
        }
      } else {
        // Intermediate move
        const newLeftmost = parseInt(current[k]) - k;
        if (newLeftmost > 0) {
          valid = true;
          next = newLeftmost.toString() + current.substring(k + 1);
        }
      }
      
      if (valid) {
        const newMoves = [...moves, k];
        
        if (next === "") {
          // Found a solution
          if (newMoves.length < minSolutionLength) {
            minSolutionLength = newMoves.length;
            solutions.length = 0;
            solutions.push(newMoves);
          } else if (newMoves.length === minSolutionLength) {
            solutions.push(newMoves);
          }
        } else {
          // Continue exploration
          if (shortestDist[next] === undefined || shortestDist[next] > newMoves.length) {
            shortestDist[next] = newMoves.length;
            queue.push([next, newMoves]);
          } else if (shortestDist[next] === newMoves.length) {
            // Multiple shortest paths to this state
            queue.push([next, newMoves]);
          }
        }
      }
    }
  }
  
  // Remove duplicates and sort lexicographically
  const unique = new Set();
  solutions.forEach(seq => {
    unique.add(JSON.stringify(seq));
  });
  
  return Array.from(unique)
    .map(s => JSON.parse(s))
    .sort((a, b) => {
      for (let i = 0; i < Math.min(a.length, b.length); i++) {
        if (a[i] !== b[i]) return a[i] - b[i];
      }
      return a.length - b.length;
    });
}