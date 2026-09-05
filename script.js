

let textContent = "<h1>this is our text content</h1>";


let divTag = document.querySelector('.test');

divTag.innerHTML = textContent;


// divTag.className = "text-red"

divTag.classList.add("text-red")
divTag.classList.remove("hello")
// divTag.classList.toggle("test")
divTag.classList.replace("test", "testy")

// console.dir(divTag);
// console.log(className);


// let myInput = document.getElementById("password");

// let inputType = myInput.getAttribute('type');

// myInput.setAttribute('type', 'password');

// console.dir(myInput);

// console.log(inputType);


// let myInput = document.getElementById("input")
// let textBtn = document.getElementById("text")
// let passwordBtn = document.getElementById("password")


// passwordBtn.addEventListener("click", () => {
//     myInput.setAttribute("type", "password")
// })

// textBtn.addEventListener("click", () => {
//     myInput.setAttribute("type", "text")
// })

let input2 = document.getElementById('input2');
let show_height_btn = document.getElementById('show_height_btn')

show_height_btn.addEventListener('click', () => {
    let input2Type = input2.getAttribute("type");

    if (input2Type == "password") {
        input2.setAttribute("type", "text");
        show_height_btn.innerText = "Hide"
    } else {
        input2.setAttribute("type", "password");
        show_height_btn.innerText = "Show"
    }

})


let myDiv = document.getElementById('div');
let myContent = "<h1>this is heading one</h1>"

// myDiv.innerHTML += myContent;

myDiv.insertAdjacentHTML("beforebegin", "<h1>this is heading one</h1>")

// let h1 = document.createElement('h1');

// h1.innerText = "this is heading tag from javasctip";
// h1.className = "test";

// document.body.prepend(h1);


