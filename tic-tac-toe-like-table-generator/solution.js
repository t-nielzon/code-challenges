// solution.js
function generateTableString(array, width) {
  const rows = [];
  
  for (let i = 0; i < array.length; i += width) {
    const row = array.slice(i, i + width);
    const formattedRow = ' ' + row.join(' | ') + ' ';
    rows.push(formattedRow);
  }
  
  const separator = '-'.repeat(rows[0].length);
  return rows.join('\n' + separator + '\n');
}