type Guitarist = {
  name?: string;
  active: boolean;
  albums: (string | boolean)[];
};
console.log('hello');

// we can use types aliases inside of another type aliases
type StringOrNumber = string | number;

type Guitarist2 = {
  name?: string;
  active: boolean;
  albums: StringOrNumber[]; // Here we used another type
};

// Literal types
type Easy = 'yes' | 'no';
type role = 'admin' | 'user' | 'super-admin';
// These variables can only take the values of these types --> hover and see the types
const easy: Easy = 'yes';
let myRole: role = 'admin';

myRole = 'hello'; // Error

// Defining types for functions

type MathFunction = (a: number, b: number) => number;

const add: MathFunction = (a, b) => a + b;
const sub: MathFunction = (a, b) => a - b;

console.log(add(1, 3));
console.log(sub(1, '3')); // error-->a,b should be numbers

// we can also use an interface for this
interface MathFunction2 {
  (a: number, b: number): number;
}
// but this is not recommended and not used often in practice

//
// optional params for functions
const addAll = (a: number, b: number, c?: number): number => {
  if (typeof c !== 'undefined') {
    // if we don't have this 'type guard' we will get an error
    return a + b + c;
  }
  return a + b;
};

console.log(addAll(1, 3)); // 4
console.log(addAll(1, 3, 5)); // 9
// we will explore all kinds of errors while passing the optional params
const sumAll = (a: number, b: number, c?: number): number => {
  return a + b + c; // c is optional ==> so possibly undefined--> we will get an error
};

// so we have to have a type guard
const sumAll2 = (a: number, b: number, c?: number): number => {
  // if we miss the ending return  also we will get an error
  if (c !== undefined) {
    return a + b + c;
  }
};

// so even if we add type guard we have to return all possible situations
const sumAll3 = (a: number, b: number, c?: number): number => {
  // if we miss the ending return  also we will get an error
  if (c !== undefined) {
    return a + b + c;
  }
  return a + b;
};

// default params
const sumAll4 = (a: number, b: number, c: number = 10): number => {
  return a + b + c;
};

console.log(sumAll4(10, 30, 40)); // 80
console.log(sumAll4(10, 30)); //50 since c has a default value

// default params should be at last
const sumAll5 = (a: number, b: number, c: number = 10, d: number): number => {
  return a + b + c + d;
};

console.log(sumAll5(1, 2, 3, 4)); // 10

// but if we want to pass only 3 arguments we will get an error
console.log(sumAll5(1, 2, 3)); // NaN --> error

// so to use the default value we have to pass undefined in place of c
console.log(sumAll5(1, 2, undefined, 4)); // 17

// rest params
const total = (a: number, ...nums: number[]): number => {
  return a + nums.reduce((prev, curr) => prev + curr, 0);
};

console.log(total(10, 2, 3)); // 15
console.log(total(10, 2, 3, 4, 5, 6, 7, 8, 9, 10)); // 64

// Never Type

// mainly used for functions that never return
// Function that always throws
function fail(message: string): never {
  throw new Error(message);
}

// Infinite loop
function infiniteLoop(): never {
  while (true) {
    console.log('Running forever...');
  }
}

// Process exit
function exitProcess(): never {
  process.exit(1);
}

// we rarely use never type
// but in some situations it is useful

// see below function, although the function accects number or string and returns a string TS is not smart enough
const numberOrString = (value: number | string): string => {
  if (typeof value === 'string') return 'string';
  if (typeof value) return 'number';
};

const numberOrString2 = (value: number | string): string => {
  if (typeof value === 'string') return 'string';
  if (typeof value) return 'number';
  createError('this should never happen'); // the execution won't reach here but to satisfy TS we will use never Type as return
};

// exhaustive type checking
type Shape =
  | { kind: 'circle'; radius: number }
  | { kind: 'square'; size: number }
  | { kind: 'triangle'; base: number; height: number };

function area(shape: Shape): number {
  switch (shape.kind) {
    case 'circle':
      return Math.PI * shape.radius ** 2;
    case 'square':
      return shape.size ** 2;
    case 'triangle':
      return (shape.base * shape.height) / 2;
    default: {
      // If you add new shape but forget to handle it, TS error!
      const exhaustive: never = shape;
      throw new Error(`Unhandled shape: ${exhaustive}`);
    }
  }
}

// if you add rectangle to Shape but forget to add case 'rectangle', TypeScript will error at `const exhaustive: never = shape.`
