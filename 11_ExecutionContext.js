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
// console.log("Start");
// function one() {
//     var name1 = "Monty";
//     console.log(name1);
// }
// let two = function () {
//     let name2 = "Pavan";
//     console.log(name2);
// }
// const three = () => {
//     const name3 = "Ajit";
//     console.log(name3);
// }
// three()
// two()
// one()
// console.log("End");

// Example 3 (Closure)
// console.log("Start")
// function outer() {
//     var a = 10;
//     let b = 20;
//     function inner() {
//         const c = 30;
//         console.log(b + c);
//     }
//     inner()
// }
// outer()
// console.log("End")

// Example 4

console.log("Start")
function counter() {
    let count = 0;
    return function () {
        count++;
        console.log(count);
    };
}
const increment = counter();
increment();
increment();
console.log("End")

