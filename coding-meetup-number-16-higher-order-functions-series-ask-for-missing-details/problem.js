/*
 * Coding Meetup #16 - Higher-Order Functions Series - Ask for missing details
 * 
 * Given an array of developer objects, identify developers with missing details.
 * For each developer with a null/missing property value:
 * 1. Add a 'question' property asking for the missing detail
 * 2. Return only developers with missing details in original order
 * 
 * Example input:
 * [
 *   { firstName: null, lastName: 'I.', country: 'Argentina', continent: 'Americas', age: 35, language: 'Java' },
 *   { firstName: 'Lukas', lastName: 'X.', country: 'Croatia', continent: 'Europe', age: 35, language: null },
 *   { firstName: 'Madison', lastName: 'U.', country: 'United States', continent: 'Americas', age: 32, language: 'Ruby' } 
 * ]
 * 
 * Expected output:
 * [
 *   { firstName: null, lastName: 'I.', country: 'Argentina', continent: 'Americas', age: 35, language: 'Java', question: 'Hi, could you please provide your firstName.' },
 *   { firstName: 'Lukas', lastName: 'X.', country: 'Croatia', continent: 'Europe', age: 35, language: null, question: 'Hi, could you please provide your language.' }
 * ]
 */

function askForMissingDetails(list) {
  
}