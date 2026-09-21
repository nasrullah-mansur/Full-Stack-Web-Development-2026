
// let totalPrice = null;


// let one = (callback) => {
//     console.log("Keep the order");

//     callback();
// }

// let two = (callback) => {
//     setTimeout(() => {
//         console.log("Calculate price");
//         totalPrice = 200;

//         callback();
//     }, 2000);
// }

// let three = () => {
//     // console.log("this is function number three");
//     console.log(`You have to pay ${totalPrice} Taka`);

// }


// one(() => {
//     two(() => {
//         three();
//     });
// });



// let myPromise = new Promise((resolve, reject) => {
//     let payment = false;

//     if (payment) {
//         resolve("You can pay now");
//     } else {
//         reject("You can't pay now");
//     }

// });


// myPromise.then((data) => {
//     console.log("Promise done", data);

// }).catch((error) => {
//     console.log("this is rejected promise", error);

// }).finally(() => {
//     console.log("hello this is final");

// });


// let url = "https://jsonplaceholder.typicode.com/users"
// let url = "https://admin.insafgallery.com/api/products/midnight-glow-sequined-outfit"

// let data = fetch(url);

// data.then((response) => {
//     console.log("this is our response", response);

//     return response.json();
// }).then((data) => {
//     console.log("this is data", data);

// })

// console.log(data);


async function getData() {

    try {
        let url = "https://ajsonplaceholder.typicode.com/users"
        let response = await fetch(url);
        let data = await response.json();
        console.log(data);
    }

    catch (error) {

        // throw new Error("vai ki korala tumi?");

        console.error(error.message);

    }

    finally {
        console.log("Nice try");

    }


}


getData();

