const prompt = require('prompt-sync')();

const username = prompt('What is your name? ');

console.log(`Your name is ${username}`);


console.log('Welcome to the CRM')

console.log('What would you like to do? ')
console.log('1. Create a customer')
console.log('2. View all customers')
console.log('3. Update a customer')
console.log('4. Delete a customer')
console.log('5. Quit')

const customerChoice = prompt ('Number of Action to run: ')

//First we grab the value with customerChoice. Now we can create an
// 'if' sequence using the value that we have from customerChoice

if (customerChoice === '3');



