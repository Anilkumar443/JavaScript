//! Hoisting 
//  it is default mechanism
// is a process of moving the declaration of variable and functions are moved to the top of their scope.
// if memory is allocated to the variables even before we reach till that line then ghoisting is done.

//! Variables
// debugger;
// console.log("Start");
// var a = 10;
// let b = 20;
// const c = 30;
// console.log("End");

// Example 1
// function demo() {
//     console.log("Start");
//     var a = 10;
//     let b = 20;
//     const c = 30;
//     console.log("End");
// }
// demo()

// Example 2: var keyword
// hoisting is done for var keyword and its initial value is undefined
// function demo1() {
//     console.log(a);
//     var a = 10;
// }
// demo1

// Example 3: let keyword
// Hoisting is done but the value is not initialized or unavailalble (because od TDZ) due to this accessible before their declaration will return an error 
// function demo2() {
//     console.log(b); 
//     //  Uncaught ReferenceError: Cannot access 'b' before initialization
//     let b = 20;
// }
// demo2()

// Example 4: const keyword
// Hoisting is done but the value is not initialized or unavailable (because of TDZ) due to this before their declaration will return an error 
// function demo3() {
//     console.log(c);
//     // Uncaught ReferenceError: Cannot access 'b' before initializtion 
//     const c = 20;
// }
// demo3()

// Functions

// Normal Functions
// Hoisting is done and its initial value is entire function due to this can call the function even before its declaration 
// console.log("Start")
// something()
// function something() {
//     console.log("Nothing")
// }
// console.log("End")

// //! var 
// // Hoisting is done and the value allocated is undefined due to which accessing before declaration throws an error 
// console.log("start")
// expr1()
// var expr1 = () => {
//     console.log("Hello")
// }
// console.log("end")

//! let
// Hoisting is done and the value is not initialized due to which accessing before declaration throws an error 
// console.log("start")
// expr2()
// let expr2 = () => {
//     console.log("Hello")
// }
// console.log("end")

//! const
// Hoisting is done and value is not initialized due to which accessing before declaration throws an error
console.log("start")
expr3()
const expr3 = () => {
    console.log("Hello")
}
console.log("end")
