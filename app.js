// Importing the custom module
const mathOperations = require('./mathOperations');

const sum = mathOperations.add(10, 5);
const difference = mathOperations.subtract(10, 5);

console.log(`Sum: ${sum}`);         
console.log(`Difference: ${difference}`); 
