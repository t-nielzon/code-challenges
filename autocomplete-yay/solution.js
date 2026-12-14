function autocomplete(input, dictionary) {
  const cleanInput = input.replace(/[^a-zA-Z]/g, '').toLowerCase();
  
  return dictionary
    .filter(word => word.toLowerCase().startsWith(cleanInput))
    .slice(0, 5);
}