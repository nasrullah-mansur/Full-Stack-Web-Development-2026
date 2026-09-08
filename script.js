
// let myObj = {
//     name: "my name",
// }

// let myObj2 = new Object({
//     name: "my name",
//     age: 10,
// });

// // myObj.age = 10;

// // myObj2.age = 30;

// // delete myObj2.name;


// let key = "name";

// let output = myObj["name"];



// console.log(myObj, myObj2, output);



let student = {
    id: 1,
    name: "abdullah",
    age: 15,
    className: "class one",
    address: "Dhaka",
    another: "another",
    key: "hello"
}

let student2 = {
    id: 1,
    name: "abdullah",
    age: 15,
    className: "class one",
    address: "Dhaka",
    another: "another",
    key: "hello",
    price: undefined,
    info: function () {
        return `my name is ${this.name} and my age is ${this.age}`;
    }
}


// console.log(student2.info());



// let { id, name } = student2;

// let objectId = student.id;
// let objectName = student.name;

// console.log(objectId, objectName);

// let { id: objectId, name: objectName, price = 0, ...rest } = student2;

// console.log(objectId, objectName, price, rest);






// let keys = Object.keys(student);

// console.log(keys);


// for (let key in student) {

//     // "key is id and value is 1";

//     console.log(`key is ${key} and value is ${student[key]}`);


// }


// let one = {
//     id: 1,
//     name: "abdullah"
// }

// let two = {
//     age: 15,
//     address: "Dhaka"
// }

// let final = {
//     ...one,
//     ...two,
//     test: "test"
// }


// console.log(final);

// {
//     name: "abdullah",
//     age: 15
// }


function testFn({ name, age }) {

    console.log(`my name is ${name} and my age is ${age}`);

}


let obj = {
    name: "abc",
    age: 10
}

let { name, age } = obj


testFn({
    name: "abdullah",
    age: 15
})

