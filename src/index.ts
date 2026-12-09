import { subtract } from "./subModule.ts";

console.log("Log processor ready. Add your log processing here.");

export const add = (a: number, b: number) => {
    return a + b;
}

export const asyncAdd = async (a: number, b: number) => {
    return new Promise((resolve) => resolve(a + b))
}

const someFunction = (data: any) => {
    console.log(data);
}

someFunction({ name: "John", age: 30 });

console.log(add(1, 2));
console.log(subtract(1, 2));
