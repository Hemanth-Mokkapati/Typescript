let myName = 'john'; // TS infers that myName is of type string based on the assigned value

myName = 23;
// this gives compile time error , this is valid in JS but not in TS because of type safety
// so in the lifetime of the variable myName it can only hold string values
//  and cannot be assigned a number or any other type of value
// so initial assignment determines the type of the variable and it cannot be changed later on

myName = 'jane';
myName = 'doe';
// this is valid because we are assigning string values to myName which is of type string

// but if we declare a variable without initializing it, TS infers it as type 'any'
let myAge; // TS cannot infer the type of myAge, so it is of type 'any'

myAge = 25; // valid, myAge is now a number
myAge = 'twenty five'; // also valid, myAge is now a string
myAge = true; // also valid, myAge is now a boolean
// this is not ideal because it defeats the purpose of type safety,
//  so it's better to initialize variables with a value to allow TS to infer the correct type

// or we can explicitly declare the type of the variable without initializing it
let myCity: string; // explicitly declaring myCity as a string

myCity = 'New York'; // valid, myCity is now a string
myCity = 'London'; // valid, myCity is now a string
myCity = 123; // compile time error, cannot assign a number to a string variable
// this is better than using 'any' because it enforces type safety and prevents unintended assignments

const sum = (a, b) => a + b; // TS cannot infer the types of a and b, so they are of type 'any'
console.log(sum(5, 10)); // 15
console.log(sum('5', '10')); // '510'
// in the above example, TS cannot infer the types of a and b, so they are of type 'any'
// this can lead to unintended behavior, like string concatenation instead of numeric addition
// to avoid this, we can explicitly declare the types of a and b

const add = (a: number, b: number) => a + b; // explicitly declaring a and b as numbers, and return type as number
// hover over the function name 'add' to see the inferred types

const addition = (a: number, b: string) => a + b;
console.log(addition(5, '10')); // '510'
// in the above example, we explicitly declared a as number and b as string
// hover over the function name 'addition' to see the inferred types

// so TS supports all the basic types like string, number, boolean,null,undefined.
// it also supports more complex types like arrays, tuples, enums, interfaces, and classes.
// we will cover these in more detail in later lessons.
// we have seen additional 'any' type which is used when TS cannot infer the type of a variable.
// but it's better to avoid using 'any' as much as possible to maintain type safety in our code.

// Union Types
let mixedType: string | number; // mixedType can be either string or number

mixedType = 'Hello'; // valid, mixedType is now a string
mixedType = 42; // valid, mixedType is now a number
mixedType = true; // compile time error, cannot assign a boolean to mixedType
// union types allow a variable to hold values of multiple specified types
// this provides flexibility while still maintaining type safety

// Example with function parameters
const display = (value: string | number) => {
  console.log(`Value: ${value}`);
};

display('Hello'); // valid
display(100); // valid
display(true); // compile time error

// we can have as many types as we want in a union type
let multiType: string | number | boolean;

// sometimes we dont know what type to use for a variable like regular expressions
// in such cases simply assign the value and let TS infer the type for us
let re = /abc/; // now hover over 're' to see that it is of type RegExp
//now we can define variables with RegExp type explicitly if we want to
let regex: RegExp = /abc/; // explicitly declaring regex as type RegExp

// type aliases
