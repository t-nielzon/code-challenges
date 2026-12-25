function board(squares, width) {
  const rows = [];
  
  for (let i = 0; i < squares.length; i += width) {
    const row = squares.slice(i, i + width);
    const formattedRow = row.map(cell => ` ${cell} `).join('|');
    rows.push(formattedRow);
  }
  
  const separator = '-'.repeat(rows[0].length);
  return rows.join('\n' + separator + '\n');
}