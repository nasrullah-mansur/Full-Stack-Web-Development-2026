
// let formData = {
//   id: 1,
//   name: "my name",
//   age: 10
// }




// fetch('https://jsonplaceholder.typicode.com/todos/1', {
//   method: "POST",
//   // body: JSON.stringify(formData),
//   body: formData,
//   headers: {
//     "Content-Type": "Application/FormData"
//   }
// })



let myForm = document.getElementById('myForm');

myForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  // let formData = new FormData(myForm);
  // let entries = Object.fromEntries(formData);

  // fetch("http://myapi.com", {
  //   method: "POST",
  //   body: JSON.stringify(entries)
  // })


  let name = document.querySelector('[name="name"]')
  let email = document.querySelector('[name="email"]')
  let image = document.querySelector('[name="image"]')

  let formData = new FormData();

  formData.append("name", name.value);
  formData.append("email", email.value);
  formData.append("image", image.files[0]);


  // fetch("http://mywebsite.com", {
  //   method: "POST",
  //   body: formData,
  // })



  // try {
  //   const response = await axios.get(
  //     "https://jsonplaceholder.typicode.com/posts/1"
  //   );


  //   console.log(response.data);
  // } catch (error) {
  //   console.log(error);

  // }



})


let userInfo = {
  id: 1,
  email: "user@email.com"
}


// localStorage.setItem("user", JSON.stringify(userInfo))

// let user = localStorage.getItem("user")

// console.log(JSON.parse(user));

// localStorage.removeItem("user")


// localStorage.setItem("one", "one")
// localStorage.setItem("two", "two")
// localStorage.setItem("three", "three")


localStorage.clear();
