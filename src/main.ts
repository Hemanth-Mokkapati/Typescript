let arr = [];

let stringArr = ['one', 'hey', 'Dave'];

let guitars = ['Strat', 'Les Paul', 5150];

let mixedData = ['EVH', 1984, true];

// hover over all the above variables to see the inferred types by TypeScript

// if we try to assign a different type of value to any of the above variables, TypeScript will throw an error
stringArr[0] = 'John'; // valid
stringArr.push('king'); // valid
stringArr[1] = 42; // error: Type 'number' is not assignable to type 'string'

guitars[0] = 'Telecaster'; // valid
guitars[1] = 1234; // valid, because guitars is inferred as (string | number)[]
guitars[2] = true; // error: Type 'boolean' is not assignable to type 'string | number'

mixedData[0] = 'Van Halen'; // valid
mixedData[1] = 1986; // valid
mixedData[2] = false; // valid, because mixedData is inferred as (string | number | boolean)[]

stringArr = ['John', 'king', 'queen']; // valid, we can reassign the entire array as long as it is of the same type
guitars = ['Telecaster', 'Les Paul', 5150, 'SG']; // valid, we can reassign the entire array as long as it is of the same type
mixedData = ['Van Halen', 1986, false, 'Eruption']; // valid, we can reassign the entire array as long as it is of the same type

// if we try to reassign the entire array with a different type, TypeScript will throw an error
stringArr = [1, 2, 3]; // error: Type 'number' is not assignable to type 'string'
guitars = ['Telecaster', 'Les Paul', true]; // error: Type 'boolean' is not assignable to type 'string | number'
mixedData = ['Van Halen', 1986, false, { name: 'Eruption' }]; // error: Type '{ name: string; }' is not assignable to type 'string | number | boolean'

stringArr = guitars; // error: Type '(string | number)[]' is not assignable to type 'string[]'
// see we cannot assign an array containing both strings and numbers to an array that is supposed to contain only strings
// but the other way around is possible because string[] is a subset of (string | number)[]
guitars = stringArr; // valid, because string[] is a subset of (string | number)[]

mixedData = guitars; // valid, because (string | number)[] is a subset of (string | number | boolean)[]
mixedData = stringArr; // valid, because string[] is a subset of (string | number | boolean)[]

// we can also use type annotations to explicitly specify the type of the array
let myStringArray: string[] = ['one', 'hey', 'Dave'];
let myGuitarArray: (string | number)[] = ['Strat', 'Les Paul', 5150];
let myMixedDataArray: (string | number | boolean)[] = ['EVH', 1984, true];

// the above arrays are the same as the ones we declared without type annotations, but now we have explicitly specified the types of the arrays

// we can also use the Array generic type to declare arrays
let myStringArray2: Array<string> = ['one', 'hey', 'Dave'];
let myGuitarArray2: Array<string | number> = ['Strat', 'Les Paul', 5150];
let myMixedDataArray2: Array<string | number | boolean> = ['EVH', 1984, true];
// we will discuss generics in more detail later, but for now just know that Array<string> is the same as string[] and so on

// Tuples
// we have seen TS restricts only the Type of elements in the array
// but what if we want more strict array like
// we need an array that has fixed no of elements and each element has a specific type
// for that we have tuples in TypeScript

let myTuple: [string, number, boolean] = ['Hello', 42, true];
// every element in the tuple has a specific type,the places are fixed and the number of elements is fixed
// if we try to assign a different type of value to any of the elements in the tuple, TypeScript will throw an error
myTuple[0] = 'World'; // valid
myTuple[1] = 24; // valid
myTuple[2] = false; // valid

myTuple[0] = 42; // error: Type 'number' is not assignable to type 'string'
myTuple[1] = 'Hello'; // error: Type 'string' is not assignable to type 'number'
myTuple[2] = 'true'; // error: Type 'string' is not assignable to type 'boolean'

// if we try to add more elements to the tuple, TypeScript will also throw an error
myTuple.push('New Element'); // error: Tuple type '[string, number, boolean]' of length '3' has no element at index '3'

mixedData = myTuple; // valid, because [string, number, boolean] is a subset of (string | number | boolean)[]
myTuple = mixedData; // error: Type '(string | number | boolean)[]' is not assignable to type '[string, number, boolean]'
// Here mixedData may contain any number of elements , and the types and positions of elements are not fixed, so it cannot be assigned to a tuple that has a fixed number of elements with specific types and positions

const anotherMixedData = [...myTuple];
myTuple = anotherMixedData; // error: Type '(string | number | boolean)[]' is not assignable to type '[string, number, boolean]'
// if we assign the same data in the same order also it will give error
// because array can have any no of elements and order is not fixed

// ================================================================================================================================================

// Objects
let myObj: object;
let myObj2 = {}; // we can also declare objects like this
myObj = {
  name: 'hemanth',
  age: 25,
  isAdmin: true,
};

myObj = [12, 'hello', true]; // since array is an object TS will not throw any error

myObj2 = [12, 'hello', true]; //valid
myObj2 = guitars; // valid

let user = {
  name: 'hemanth',
  age: 25,
  isAdmin: true,
};
// hover to see the inferred type of user

// if we try to assign a different type of value to any of the properties of the user object, TypeScript will throw an error
user.name = 'john'; // valid
user.age = 30; // valid
user.isAdmin = false; // valid

user.name = 42; // error: Type 'number' is not assignable to type 'string'
user.age = 'thirty'; // error: Type 'string' is not assignable to type 'number'
user.isAdmin = 'false'; // error: Type 'string' is not assignable to type 'boolean'

// we can also add new properties to the user object,
// but TypeScript will throw an error if we try to access those properties without first declaring them in the type of the user object
user.email = 'K8H2F@example.com'; // error: Property 'email' does not exist on type '{ name: string; age: number; isAdmin: boolean; }'

// we can also use type annotations to explicitly specify the type of the object
let myUserObject: { name: string; age: number; isAdmin: boolean } = {
  name: 'hemanth',
  age: 25,
  isAdmin: true,
};

// the above object is the same as the one we declared without type annotations, but now we have explicitly specified the type of the object

// but this is not the cleaner way

// we use types to declare the shape of an object
// we use interfaces to declare the shape of an object
// we use classes to declare the shape of an object

type User = {
  name: string;
  age: number;
  isAdmin: boolean;
  someArr: (string | number)[];
};

let myUserObject2: User = {
  name: 'hemanth',
  age: 25,
  isAdmin: true,
  someArr: ['hello', 12, 34, 43, 'hi'],
};

//---------------------------------------------

interface UserInterface {
  name: string;
  age: number;
  isAdmin: boolean;
  someArr: (string | number)[];
}

let myUserObject3: UserInterface = {
  name: 'hemanth',
  age: 25,
  isAdmin: true,
  someArr: ['hello', 12, 34, 43, 'hi'],
};

//----------------------------------------------

class UserClass {
  name: string;
  age: number;
  isAdmin: boolean;
  someArr: (string | number)[];

  constructor(name: string, age: number, isAdmin: boolean, someArr: (string | number)[]) {
    this.name = name;
    this.age = age;
    this.isAdmin = isAdmin;
    this.someArr = someArr;
  }
}

let myUserObject4 = new UserClass('hemanth', 25, true, ['hello', 12, 34, 43, 'hi']);

// we mostly use interfaces because they are more flexible
// types are used for complex objects

myUserObject3 = myUserObject4; // valid same shape

myUserObject4 = myUserObject3; // valid same shape

// but without same shape we cannot assign

// OPTIONAL PROPERTIES
interface UserInterface2 {
  name: string;
  age?: number; // age is optional here
  isAdmin: boolean;
  someArr: (string | number)[];
}

let myUserObject5: UserInterface2 = {
  name: 'hemanth',
  isAdmin: true,
  someArr: ['hello', 12, 34, 43, 'hi'],
};

let myUserObject6: UserInterface2 = {
  name: 'hemanth',
  age: 25,
  isAdmin: true,
  someArr: ['hello', 12, 34, 43, 'hi'],
};

const myFunc = (user: UserInterface2) => {
  return user.age.toFixed(2); // Ts throws an error because age is optional
};

const myFunc2 = (user: UserInterface2) => {
  return user.age?.toFixed(2); //  we can use optional chaining to handle optional props
};

const myFunc3 = (user: UserInterface2) => {
  if (user.age) {
    return user.age.toFixed(2); // or we can explicitly check for age prop
  }
  return 'hello';
};

// hover over above functions to see the inferred type

// ENUM
// unlike types and interfaces, enums are added at runtime

// enums start with 0
enum Grade {
  A,
  B,
  C,
  D,
  E,
}

console.log(Grade.A); // 0
console.log(Grade.B); // 1
// we can hover to see the values

// we can also give the starting value
enum Grade2 {
  A = 5,
  B,
  C,
  D,
  E,
}
// now hover and see the values
