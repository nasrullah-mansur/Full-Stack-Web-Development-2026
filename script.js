

// let student1 = {
//     name: "student one",
//     age: 10
// };

// let student2 = {
//     name: "student two",
//     age: 15
// };

// let student3 = {
//     name: "student three",
//     age: 20
// };


// function Student(name, age) {
//     this.name = name;
//     this.age = age;
// }

// // Student.prototype.info = function () {
// //     console.log("this is proto");
// // }


// Object.prototype.info = function () {
//     console.log("this is proto");
// }


// let student1 = new Student("student one", 10)


// console.log(student1);
// console.log(student1.name);
// console.log(student1.age);
// console.log(student1.info());




// function one(n1, n2) {
//     console.log(n1 + n2);
// }


// one(10, 20);



// function createCounter() {
//     let count = 0; // Outer scope variable

//     return function () {
//         // Inner function forms a closure over 'count'
//         count++;
//         return count;
//     };
// }


// const counter = createCounter();

// console.log(counter());
// console.log(counter());
// console.log(counter());



// function countDown(number) {
//     // 1. Base Case
//     if (number <= 0) {
//         console.log("All done!");
//         return; // Stops the execution
//     }

//     // Action
//     console.log(number);

//     // 2. Recursive Case (subtracts 1 to move closer to 0)
//     countDown(number - 1);
// }




// // countDown(10)

// let myStr = " I love JavaScript ";

// let output = myStr.includes("JavaScript");
// // output = myStr.indexOf("JavaScript");
// // output = myStr.startsWith("I");
// // output = myStr.endsWith(".pdf");
// // output = myStr.replace("JavaScript", "Sleeping");
// // output = myStr.repeat(5);
// // output = myStr.trim();
// output = myStr.padStart(20, "Hello");


// console.log(output);



// let myNum = 100.4958746394759;


// let output = Number.isInteger(myNum);
// output = Number.parseFloat(myNum);
// output = myNum.toFixed(2);

// console.log(output);

let date = new Date();

console.log(date.getDate());
console.log(date.getMonth());
console.log(date.getDay());
console.log(date.getHours());

