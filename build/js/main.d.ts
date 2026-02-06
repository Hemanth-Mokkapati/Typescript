declare let arr: any[];
declare let stringArr: string[];
declare let guitars: (string | number)[];
declare let mixedData: (string | number | boolean)[];
declare let myStringArray: string[];
declare let myGuitarArray: (string | number)[];
declare let myMixedDataArray: (string | number | boolean)[];
declare let myStringArray2: Array<string>;
declare let myGuitarArray2: Array<string | number>;
declare let myMixedDataArray2: Array<string | number | boolean>;
declare let myTuple: [string, number, boolean];
declare const anotherMixedData: (string | number | boolean)[];
declare let myObj: object;
declare let myObj2: {};
declare let user: {
    name: string;
    age: number;
    isAdmin: boolean;
};
declare let myUserObject: {
    name: string;
    age: number;
    isAdmin: boolean;
};
type User = {
    name: string;
    age: number;
    isAdmin: boolean;
    someArr: (string | number)[];
};
declare let myUserObject2: User;
interface UserInterface {
    name: string;
    age: number;
    isAdmin: boolean;
    someArr: (string | number)[];
}
declare let myUserObject3: UserInterface;
declare class UserClass {
    name: string;
    age: number;
    isAdmin: boolean;
    someArr: (string | number)[];
    constructor(name: string, age: number, isAdmin: boolean, someArr: (string | number)[]);
}
declare let myUserObject4: UserClass;
interface UserInterface2 {
    name: string;
    age?: number;
    isAdmin: boolean;
    someArr: (string | number)[];
}
declare let myUserObject5: UserInterface2;
declare let myUserObject6: UserInterface2;
declare const myFunc: (user: UserInterface2) => string;
declare const myFunc2: (user: UserInterface2) => string | undefined;
declare const myFunc3: (user: UserInterface2) => string;
declare enum Grade {
    A = 0,
    B = 1,
    C = 2,
    D = 3,
    E = 4
}
declare enum Grade2 {
    A = 5,
    B = 6,
    C = 7,
    D = 8,
    E = 9
}
//# sourceMappingURL=main.d.ts.map