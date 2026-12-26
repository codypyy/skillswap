let username = "Ali";
const age = 25;
let isActive = true;

console.log(username);
console.log(age);
console.log(isActive);


const name = "Ali";
const rating = 4.5;
isActive = true;
const location = null;

let phoneNumber;

console.log(typeof name);
console.log(typeof age);
console.log(typeof isActive);
console.log(typeof location);
console.log(typeof phoneNumber);


console.log(5 == "5");
console.log(5 === "5");

// username = f"name {name}"
const message = `Hello ${name}`;

console.log(message);


function greet(name) {
    return `Hello ${name}`;
}

console.log(greet("Alireza"));

// const greetUser = (name) => {
//     return `Hello ${name}`;
// };

const greetUser = (name) => `Hello ${name}`;

console.log(greetUser("Ali"));