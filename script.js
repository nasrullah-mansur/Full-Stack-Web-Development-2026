
// string
// number
// null
// boolean
// undefined

let a = 10;

let b = [101, 102, 103, 104]

// Array
let me = [
    "nasrullah", // name
    30, // age
    "Dhaka", // address
    "018737646465", // phone
    true // is married
]

let meObj = {
    name: "nasrullah",
    age: 30,
    address: "Dhaka",
    phone: "0182774645",
    isMarried: true
}



// console.log(me);
// console.log(meObj.isMarried);


let students = [
    {
        name: "s one",
        roll: 1,
        class: 0
    },
    {
        name: "s two",
        roll: 2,
        class: 0
    },
    {
        name: "s three",
        roll: 3,
        class: 0
    },
]


let products = [
    {
        name: "Iphone",
        price: 100,
        category: [
            "Phone", "Iphone", "Smartphone"
        ]
    },

    {
        name: "Iphone",
        price: 100,
        category: [
            "Phone", "Iphone", "Smartphone"
        ]
    }
]


let guardians = [
    {
        name: "g one",
        age: 50,
        phone: "123",
        children: [
            {
                name: "c one",
                age: 10,
                class: 2,
            },
            {
                name: "c two",
                age: 10,
                class: 2,
            }
        ]
    },
    {
        name: "g two",
        age: 10,
        phone: "123",
        children: [
            {
                name: "c one",
                age: 10,
                class: 2,
            },
            {
                name: "c two",
                age: 10,
                class: 2,
            }
        ]
    }
]


let anotherObj = {
    a: 10,
    b: true,
    c: undefined,
    d: function () { }
}


let aj = 100;




document.write("kicu ekta")

console.log("hello console")


// console.log(guardians[0].children[1].class);

// let myObj2 = {
//     name: "abdullah",
//     age: 20
// }

// myObj2.name = "hasan"

// console.log(myObj2);


// console.dir(test);

// test.innerText = "another thing"


let totalCount = function () {

    let price = 100;
    let discount = 10;

    let payable = price - discount;

    console.log(payable);

    return payable;


}

totalCount()


console.log(totalCount());

test.innerHTML = totalCount();

