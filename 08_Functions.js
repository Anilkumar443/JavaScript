// ! 1) Function Declaration
// It is the most common or traditional way of creating function

//! i)Normal Function
// It is a function declared or created using function keyword and specifying function name.
// They dont accept any parameters or return any value.
// Example 1
// function greet() {
//     console.log("Good Morning Guys");
// }
// greet()
// greet()

// // Example 2
// function add() {
//     let a = 10;
//     let b = 30;
//     console.log(a + b);
// }
// add();

// //! ii)Parameterized Fn
// // It is a type of functions which accepts inputs from the user through parameters
// // Arguments - are the values sent to the function
// // Parameters - are the variables which stores arguments

// // Example 1
// function findingPow(x, y) {
//     console.log(x ** y)
// }
// findingPow(10, 2)
// findingPow(30, 2)
// findingPow(1)
// findingPow(1, 2 ,5)

// //! iii)Return Function
// // It is type of function which sends a value back.
// // Code after return keyword will not be executed.

// // Example 1
// function proposal() {
//     return "I Like Anime ❤️"
// }
// let rightTime = proposal()
// console.log(rightTime)

// // Example 2
// function sub(a, b) {
//     console.log("Hello")
//     return a + b;
// }
// console.log(sub(10, 5))
// console.log(sub(1, 3))

// // ! 2)Function Expressions
// // If the functions are stored in a variable, they are referred as function expression
// // Functions are treated as values.

// // Example:
// let example = function demo() {
//     console.log("Bye")
// }
// example()

// //! i)Anonymous Function
// // They are the type of function which don't have a function name.
// // store them in a variable, commonly used as callback functions.

// // Example 1
// let something = function() {
//     console.log("How are You?")
// }
// something()

// // Example 2
// const product = function(a, b) {
//     console.log(a*b)
// }
// product(3,5)
// product(10,4)

// // Example 3
// const wish = function (user) {
//     return "Welcome" + user;
// }
// console.log(wish("Pavan"));
// let output = wish("Monty");
// console.log(output)

// //! ii)Arrow Function
// // ES6 (2015)
// // shorter syntax to create a function
// // does not have function keyword as well as function name
// // modern js and react applications
// // lambda expreesions

// // Example 1: (normal Arrow Function)
// let breakfast = () => {
//     console.log("had breakfast?")
// }
// breakfast()

// // Types (Based on return keyword)
// //! i)Explicit Return Arrow Function
// // If you need to return a value and if you use return keyword then it is a explicit return arrow function
// let explicit = (a, b) => {
//     return a+b
// }
// console.log(explicit(6, 3))

// //! ii)Implicit Return Arrow Function
// // If you need to return a value and we dont us ereturn keyword then it is a implicit return arrow function
// // Single line expreesions
// // remove return keyword as well as curly braces{}
// let implicit = (a,b)=> a+b
// console.log(implicit(2, 3))

// //! Behavior 
// //* a)Single Parameter (No need to specify paranthesis for parameters)
// const askSomething = msg => msg
// console.log(askSomething("How are you?"))

// //* b)No parameters (If there are no parameters then we can  replace parameters with underscore)
// const hadChai = _ => true
// console.log(hadChai())

//! iii)Immediately invoked function expression(IIFE)
// This type of functions are executed immediately after their declaration
// This type of functions are wrapped inside () and executed immediately using the same pair of paranthesis
// Single time use 
// avoids global space pollution

// //* Exaample 1
// (() => {
//     console.log("Please dont be late to the class")
// })();

// //* Example 2
// (function (a,b) {
//     console.log(a + b)
// })(10 , 20);

// //* Example3
// (() => {
//     var trainer = "Ajit";
//     console.log(trainer)
// })();

//* Higher order Function(HOF)
// A function can be called as HOF if - 
// i)Function takes another function as an argument
// ii)Function returns another function

//* Example 1
// function user(trainer, msg, fn) {
//     return fn(trainer, msg) //askQuestion("Pavan", "How is your life going on?"
// }
// function askQuestion(trainer, msg,) {
//     console.log("Hello" + trainer, msg)
// }
// user("Pavan", "How is your life going on?",askQuestion);

// //* Example 2
// let add = (a, b) => a > b;
// let sub = (a, b) => a > b;
// let mul = (a, b) => a > b;
// let div = (a, b) => a > b;

// let calculator = (a,b,fn) => {
//     return fn(a,b)
// }
// console.log(calculator(10,20,add))
// console.log(calculator(10,20,sub))
// console.log(calculator(10,20,mul))
// console.log(calculator(10,20,div))

//* Note: The function which is passed as an argument to hof is called as callback function.

//! ii) Function returns another function
// Example 1
// function outer() {
//     console.log("Outer Function Executed")
//     return function inner() {
//         console.log("Inner Function Executed")
//     }
// }
// // @1st way of executing
// let result = outer()
// result()
// // @2nd way of executing
// outer()()

// // Example 2
// const qspiders = ()=> {
//     let trainer = "Monty"
//     return () => {
//         let subject = "Python"
//         return () => {
//             let durationInDays = 90
//             return () => {
//                 console.log("Hi There! Myself"+ trainer+ "teach"+ "subject"+ "in"+ durationInDays+ "days")
//             }
//         }
//     }
// }
// // @1st way of executing
// let step1 = qspiders()
// let step2 = step1()
// let step3 = step2()
// step3()
// // @2nd way of executing
// qspiders()()()()

// // Example 3 
// function lunch() {
//     const restaurant = "Paradise"
//     return function () {
//         return () => {
//             console.log(restaurant)
//         }
//     }
// }
// // @1st way of executing
// let l1 = lunch()
// let l2 = l1()
// l2()
// // @2nd way of executing
// lunch()()()

//! Function Currying
//* It is the process of transforming a function taking multiple arguments into nested series of function each taking single argument

//* Function taking multiple arguments
function add1(a, b, c) {
    return a + b + c;
}
console.log(add1(10, 29, 30))

// Nested series of function each taking single argument
let add2 = a => b => c => a + b + c;
console.log(add2(10)(20)(30))
