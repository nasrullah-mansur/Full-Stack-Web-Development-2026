
// let arr1 = [1, 2, 3, 4, 5];
// let arr1 = Array.of(5, 4, 3);

// let length = 10;

// let arr1 = Array.from({ length: length }, (value, index) => {
//     return index + 1926
// })

let reviewCount = 3;
let reviewElement = document.getElementById("review");

let reviewArr = Array.from({ length: reviewCount }, () => {
    return "<span>★</span>"
})

// let a = [1, 2, 3]

// "123"


// reviewElement.innerHTML = reviewArr.join("");



// console.log(reviewArr);

// let arr1 = [1, 2, 3, 4, 5];
// let divs = document.querySelectorAll("div");

// let newDivs = Array.from(divs)

// console.log(arr1, divs, newDivs);

let aArr = [1, 2, 3];

let bArr = [4, 5, 6];

let finalArr = [...aArr, ...bArr, 9, 10] // 1,2,3,4,5,6

// console.log(finalArr);


let cArr = [50, 100, 300, 500, [5, 6, 7], [9, 0]];
// [v1, v2]

// let v1 = cArr[0];
// let v2 = cArr[1];

// let [v1, v2, ...rest] = cArr;

// cArr.push(700)
// cArr.unshift(700)
// cArr.pop()
// cArr.shift()
// cArr.splice(1, 1, 0);

// let v5 = cArr.slice(1, 3)
let v5 = cArr.flat()


console.log(cArr, v5);


