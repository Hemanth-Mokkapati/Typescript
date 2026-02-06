let firstName = 'Dave';
let greeting = 'Hello';
console.log(`${greeting}, ${firstName}!`);

// here TS infers the types of a,b,c variables based on the assigned values
let a = 10;
let b = 20;
let c = '2';

// js is a dynamically typed language
// so it allows type coercion
// but typescript is a statically typed language
// so it does not allow type coercion--> you can see TS warns you about it
console.log(a / c);
console.log(a * c);

// to make TS allow type coercion, you can use type assertions
// here we are asserting that c is of type number
// but here also it gives runtime error because
// TS wont allow direct type coercion from string to number
console.log(a / (c as number));
console.log(a * (c as number));

// we can can convert c to unknown first and then to number
// ts doesn't allow direct type assertion from string to number
// because TS allows type assertion from unknown to any other type
console.log(a / (c as unknown as number));
console.log(a * (c as unknown as number));

// to make it work, we can convert c to number using Number() function
console.log(a / Number(c));
console.log(a * Number(c));

// * All the above code is valid in JS and it doesn't give any compile time errors
// * But in TS, it gives compile time errors for type coercion
// * So TS helps us to catch such errors at compile time itself
// * Thus making our code more robust and less error prone
// * This is one of the main advantages of using TypeScript over JavaScript

// * TypeScript helps us to write better code by providing static type checking
// * which helps us to catch errors at compile time rather than at runtime
// * This ultimately leads to better maintainability and scalability of the codebase
