
// let parent = document.querySelector(".parent");

// let child = document.querySelector(".child");


// parent.addEventListener("click", () => {
//     console.log("hello I am parent");
// })


// child.addEventListener("click", (e) => {
//     e.stopPropagation();
//     console.log("hello I am child");
// })


// let lis = document.querySelectorAll('li');

// lis.forEach((li) => {
//     li.addEventListener('click', (e) => {
//         console.log(e.target.innerText);
//     })
// })


// let ul = document.querySelector('ul');

// ul.addEventListener('click', (e) => {
//     if (e.target.localName == "li") {
//         console.log(e.target.innerText);

//     }
// })


// let testUl = document.getElementById('test');
// let liList = [];


// Array.from({ length: 1500 }).forEach((item, index) => {
//     // testUl.innerHTML += `<li>${index + 1}</li>`

//     liList.push(`<li>${index + 1}</li>`)
// })

// testUl.innerHTML = liList.join('');


// let a = document.querySelector('a');

// a.addEventListener('click', (e) => {
//     e.preventDefault();

//     // let myId = document.querySelector("[data-id]")
//     // let myId = e.target.getAttribute('data-id');
//     let myId = e.target.dataset.userId;

//     console.log(myId);


// })


// let myChild = document.querySelector('.child');

// let rect = myChild.getBoundingClientRect();

// console.dir(rect);



let btn = document.querySelector('button');
let h2 = document.querySelector('h2');

btn.addEventListener('click', () => {

    h2.scrollIntoView({
        behavior: "smooth"
    })
})


let scrollToTop = document.getElementById('scrollToTop')

window.addEventListener('scroll', () => {

    let scrollY = window.scrollY;


    if (scrollY > 100) {
        scrollToTop.classList.add('show')
        scrollToTop.classList.remove('hide')
    }

    else {
        scrollToTop.classList.add('hide')
        scrollToTop.classList.remove('show')
    }



})

scrollToTop.addEventListener('click', () => {


    window.scrollTo({
        behavior: "smooth",
        top: 0
    })



})


setTimeout(() => {

    console.log("Ghum theke jago");


}, 2000);

setInterval(() => {

    console.log("Sorry");



}, 2000)



