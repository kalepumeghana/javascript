// console.log("Program started");

// setTimeout (() => {
//     console.log("Function called")
// }, 2000)

// setInterval (() => {
//     console.log("Function called")
// }, 2000)

// console.log("Program End")

// fetch('https://fakestoreapi.com/products')
//     .then(res => res.json())
//     .then(data => console.log(data[0].description))
//     .catch(err => console.log(err))


let container = document.getElementById("container")

const getData = async () => {
    try {
        const res = await fetch('https://fakestoreapi.com/products')
        const data = await res.json()

        data.map((value) => {
            console.log(value);

            container.innerHTML += `
                <div class="card">
                    <img src="${value.image}" alt="" />
                    <p>$ ${value.price}</p>
                    <p>${value.title}</p>
                </div>
            `
        })
    } catch(err) {
        document.getElementById("message").innerHTML = "data loading"
        console.log(err);
    }
}
getData()