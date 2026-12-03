// console.log("Program started");

// setTimeout (() => {
//     console.log("Function called")
// }, 2000)

// setInterval (() => {
//     console.log("Function called")
// }, 2000)

// console.log("Program End")

fetch('https://fakestoreapi.com/products')
    .then(res => res.json())
    .then(data => console.log(data[0].description))
    .catch(err => console.log(err))