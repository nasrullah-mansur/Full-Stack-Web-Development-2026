
let day = 9;
let output = "";

// if (day === 1) {
//     output = "Saturday"
// }

// else if (day === 2) {
//     output = "Sunday"
// }

// else if (day === 3) {
//     output = "Monday";
// }

// else if (day === 4) {
//     output = "Tuesday"
// }

// else if (day === 5) {
//     output = "Wednesday";
// }

// else if (day === 6) {
//     output = "Thursday";
// }

// else if (day === 7) {
//     output = "Friday";
// }

// else {
//     output = "Invalid Day"
// }


switch (day) {
    case 1:
        output = "Saturday";
        break;

    case 2:
        output = "Sunday";
        break;

    case 3:
        output = "Monday";
        break;

    case 4:
        output = "Tuesday";
        break;

    case 5:
        output = "Wednesday";
        break;

    case 6:
        output = "Thursday";
        break;

    case 7:
        output = "Friday";
        break;

    default:
        output = "Invalid Day"
}


// for (let i = 1; i <= 10; i = i + 1) {
//     console.log(i);
// }

for (let i = 1; i <= 20; i++) {

    if (i === 2) {
        continue;
    }

    if (i === 5) {
        continue;
    }

    // console.log(i);

    // if (i === 10) {
    //     break;
    // }
}


// let arr = [10, 20, 30, 40, 50];

// for (let num in arr) {
//     console.log(num);

// }

let obj = {
    name: "my name",
    age: 10,
    phone: "01234",
    address: "Dhaka",
    "birth day": "12 june 2026"
}

for (const key in obj) {

    let output = `My ${key} is ${obj[key]}`

    console.log(output);

}




