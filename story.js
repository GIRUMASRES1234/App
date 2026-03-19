// Simple JavaScript example

// Function to greet a user
function greet(name) {
    return `Hello, ${name}! Welcome to JavaScript.`;
}

// Arrow function version
const add = (a, b) => a + b;

// Array example
const fruits = ['apple', 'banana', 'orange'];

// Object example
const person = {
    name: 'John',
    age: 30,
    job: 'developer'
};

// Using the functions
console.log(greet('World'));
console.log(`5 + 3 = ${add(5, 3)}`);

// Loop through array
console.log('\nFruits:');
fruits.forEach(fruit => console.log(`- ${fruit}`));

// Display person info
console.log('\nPerson:');
console.log(`Name: ${person.name}`);
console.log(`Age: ${person.age}`);
console.log(`Job: ${person.job}`);

// Simple conditional
const number = 10;
if (number > 5) {
    console.log(`\n${number} is greater than 5`);
} else {
    console.log(`\n${number} is less than or equal to 5`);
}