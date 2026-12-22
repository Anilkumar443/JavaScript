//! Execution Context
// Example1
// var a = 10;
// let b = 20;
// function example1() {
//     const c = 30;
//     console.log(a + b + c);
// }
// example1()

//  Example2
console.log("Start");
function one() {
    var name1 = "Monty";
    console.log(name1);
}
let two = function () {
    let name2 = "Pavan";
    console.log(name2);
}
const three = () => {
    const name3 = "Ajit";
    console.log(name3);
}
three()
two()
one()
console.log("End");
