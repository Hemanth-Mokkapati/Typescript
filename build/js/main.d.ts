type Guitarist = {
    name?: string;
    active: boolean;
    albums: (string | boolean)[];
};
type StringOrNumber = string | number;
type Guitarist2 = {
    name?: string;
    active: boolean;
    albums: StringOrNumber[];
};
type Easy = 'yes' | 'no';
type role = 'admin' | 'user' | 'super-admin';
declare const easy: Easy;
declare let myRole: role;
type MathFunction = (a: number, b: number) => number;
declare const add: MathFunction;
declare const sub: MathFunction;
interface MathFunction2 {
    (a: number, b: number): number;
}
declare const addAll: (a: number, b: number, c?: number) => number;
declare const sumAll: (a: number, b: number, c?: number) => number;
declare const sumAll2: (a: number, b: number, c?: number) => number;
declare const sumAll3: (a: number, b: number, c?: number) => number;
declare const sumAll4: (a: number, b: number, c?: number) => number;
declare const sumAll5: (a: number, b: number, c: number | undefined, d: number) => number;
declare const total: (a: number, ...nums: number[]) => number;
declare function fail(message: string): never;
declare function infiniteLoop(): never;
declare function exitProcess(): never;
declare const numberOrString: (value: number | string) => string;
declare const numberOrString2: (value: number | string) => string;
type Shape = {
    kind: 'circle';
    radius: number;
} | {
    kind: 'square';
    size: number;
} | {
    kind: 'triangle';
    base: number;
    height: number;
};
declare function area(shape: Shape): number;
//# sourceMappingURL=main.d.ts.map