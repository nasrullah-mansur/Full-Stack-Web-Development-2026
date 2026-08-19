
// birth year
// running year

// Hello <name>. You are <age> year old. 



function ageViewer(name, age) {

    let birthYear = age;
    let currentYear = 2026;

    let ageCount = currentYear - birthYear;

    return "Hello " + name + ". You are " + ageCount + " years old."
}

let a = {
    firstName: "Hello",
    lastName: "Dunia",
    fullName: function () {
        return this.firstName + " " + this.lastName;
    }
}

// console.log(a.fullName());



one.innerText = ageViewer("Student One", 2015);
two.innerText = ageViewer("Student Two", 2005);





let myFn = () => console.log("hello arrow function");

let myFn2 = () => "Ami valo asi"

let myFn3 = name => (
    "hello " + name
)



console.log(myFn3("Student"));



let calculate = (n1, ...rest) => {
    return rest;
}


console.log(calculate(10, 20, 30, 40, 50, 60, 70));



let finalTest = (num) => {
    return "this is " + num;
}


console.log(finalTest.bind(20));




