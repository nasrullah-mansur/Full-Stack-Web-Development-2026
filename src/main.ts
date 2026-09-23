

/*

string;
number;
boolean;
null;
undefined;

*/

let myString: string = "Hello, TypeScript!";
let myNumber: number = 42;
let myBoolean: boolean = true;
let myNull: null = null;
let myUndefined: undefined = undefined;

type MyObject = {
  id: number;
  name: string;
  class: number;
  address: string;
  email?: string;
  age: number;
};


let student: MyObject = {
  id: 1,
  name: "John Doe",
  class: 10,
  address: "Dhaka, Bangladesh",
  age: 20,
  email: "john.doe@example.com"
}


let myTuple: [string, number] = ["Hello", 42];


let test: null | string | undefined = null;

test = "Hello, World!";


enum Role {
  Admin = "ADMIN",
  User = "USER",
  Guest = "GUEST"
}

let status: "active" | "inactive" = "active";
let userRole: Role = Role.User;


userRole = Role.Guest;


interface Student {
  id: number;
  name: string;
  class: number;
  address: string;
  email?: string;
  age: number;
}

let studentTwo: Student = {
  id: 2,
  name: "Jane Smith",
  class: 12,
  address: "Chittagong, Bangladesh",
  age: 22,
  email: "admin@email.com"
}

let myArray: [number, boolean, string] = [100, false, "hello dunia"];


function myFunction(data: string | number): void {
  console.log(data);
}

myFunction("Hello from myFunction!");


let z: string | number;

// fetch("https://jsonplaceholder.typicode.com/todos/1")
//   .then(response => response.json())
//   .then((data) => {
//     z = data.title as string;
//   })

function myFunTwo<T>(value: T): T {
  return value;
}

let num: any = 100;

console.log(myFunTwo(num))


type Data = {
  status: boolean;
  message: string;
  data: {
    id: number;
    email: string;
  },
  onChange: (value: string) => string;
}


let data: Data = {
  status: true,
  message: "Data retrieved successfully",
  data: {
    id: 1,
    email: "email@email.com"
  },
  onChange: (value) => {
    return value;
  }
}


