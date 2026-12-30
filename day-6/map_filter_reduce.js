// map
const products = [
    { title: "Product 1", price: "$123", qty: 34 },
    { title: "Product 2", price: "$89", qty: 20 },
    { title: "Product 3", price: "$45", qty: 15 },
    { title: "Product 4", price: "$199", qty: 8 },
    { title: "Product 5", price: "$67", qty: 42 },
    { title: "Product 6", price: "$150", qty: 12 },
    { title: "Product 7", price: "$35", qty: 50 },
    { title: "Product 8", price: "$99", qty: 0 },
    { title: "Product 9", price: "$75", qty: 18 },
    { title: "Product 10", price: "$250", qty: 6 },
];

// console.log(products[0].title)
// console.log(products[1].title)
// console.log(products[2].title)
// console.log(products[3].title)

// console.log(products.map((prod) => {
//     console.log(prod.title)
// }).length)

// filter
// const filteredProducts = products.filter((product) => {
//     return product.qty == 0;
// })
// console.log(filteredProducts)


// reduce
// let nums = [12, 234, 45, 45, 34]
// console.log(nums.reduce((acc, val) => {
//     return acc + val;
// }, 100))