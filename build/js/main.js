"use strict";
console.log('hello');
// These variables can only take the values of these types --> hover and see the types
const easy = 'yes';
let myRole = 'admin';
myRole = 'hello'; // Error
const add = (a, b) => a + b;
const sub = (a, b) => a - b;
console.log(add(1, 3));
console.log(sub(1, '3')); // error-->a,b should be numbers
// but this is not recommended and not used often in practice
//
// optional params for functions
const addAll = (a, b, c) => {
    if (typeof c !== 'undefined') {
        // if we don't have this 'type guard' we will get an error
        return a + b + c;
    }
    return a + b;
};
console.log(addAll(1, 3)); // 4
console.log(addAll(1, 3, 5)); // 9
// we will explore all kinds of errors while passing the optional params
const sumAll = (a, b, c) => {
    return a + b + c; // c is optional ==> so possibly undefined--> we will get an error
};
// so we have to have a type guard
const sumAll2 = (a, b, c) => {
    // if we miss the ending return  also we will get an error
    if (c !== undefined) {
        return a + b + c;
    }
};
// so even if we add type guard we have to return all possible situations
const sumAll3 = (a, b, c) => {
    // if we miss the ending return  also we will get an error
    if (c !== undefined) {
        return a + b + c;
    }
    return a + b;
};
// default params
const sumAll4 = (a, b, c = 10) => {
    return a + b + c;
};
console.log(sumAll4(10, 30, 40)); // 80
console.log(sumAll4(10, 30)); //50 since c has a default value
// default params should be at last
const sumAll5 = (a, b, c = 10, d) => {
    return a + b + c + d;
};
console.log(sumAll5(1, 2, 3, 4)); // 10
// but if we want to pass only 3 arguments we will get an error
console.log(sumAll5(1, 2, 3)); // NaN --> error
// so to use the default value we have to pass undefined in place of c
console.log(sumAll5(1, 2, undefined, 4)); // 17
// rest params
const total = (a, ...nums) => {
    return a + nums.reduce((prev, curr) => prev + curr, 0);
};
console.log(total(10, 2, 3)); // 15
console.log(total(10, 2, 3, 4, 5, 6, 7, 8, 9, 10)); // 64
// Never Type
// mainly used for functions that never return
// Function that always throws
function fail(message) {
    throw new Error(message);
}
// Infinite loop
function infiniteLoop() {
    while (true) {
        console.log('Running forever...');
    }
}
// Process exit
function exitProcess() {
    process.exit(1);
}
// we rarely use never type
// but in some situations it is useful
// see below function, although the function accects number or string and returns a string TS is not smart enough
const numberOrString = (value) => {
    if (typeof value === 'string')
        return 'string';
    if (typeof value)
        return 'number';
};
const numberOrString2 = (value) => {
    if (typeof value === 'string')
        return 'string';
    if (typeof value)
        return 'number';
    createError('this should never happen'); // the execution won't reach here but to satisfy TS we will use never Type as return
};
function area(shape) {
    switch (shape.kind) {
        case 'circle':
            return Math.PI * shape.radius ** 2;
        case 'square':
            return shape.size ** 2;
        case 'triangle':
            return (shape.base * shape.height) / 2;
        default: {
            // If you add new shape but forget to handle it, TS error!
            const exhaustive = shape;
            throw new Error(`Unhandled shape: ${exhaustive}`);
        }
    }
}
// if you add rectangle to Shape but forget to add case 'rectangle', TypeScript will error at `const exhaustive: never = shape.`
