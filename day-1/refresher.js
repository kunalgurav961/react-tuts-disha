const sayHello = (name, cb) =>{
    cb();
    console.log(name)
}

// sayHello('disha', () => {
//     console.log('callback')
// })

console.log(this)
