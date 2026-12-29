//! Arrays
// are special objects to store multiple values into a single variable
// can store different datatype
// are mutable (once created can be changed)
// are dynamic in size (no need to fix the length of an array)

//! Creation of Array

//* 1)Array Literal
// let trainers = ["Pavan", "Monty", "Ajit", "Deva"]
// console.log(trainers)
// console.log(typeof trainers)

//* 2)Array Constructor
// let random = new Array("Hello", 19, true)
// console.log(random)
// console.log(typeof random)

//! Acessing the elements of an array
// using indexing
// index values starts from zero
// if the index value is equal to length or greater than the length it retutns undefined
// [] doesn't support -ve indexing
// let breakfast = ["Dosa", "Idli", "Bonda", "Puri", "Vada"]
// console.log(breakfast[0])
// console.log(breakfast[3])
// console.log(breakfast[5])
// console.log(breakfast[-1])

// //! Length
// is a property used to determine the total number of elements present in an array
// console.log(breakfast.length)
// console.log(breakfast[breakfast.length -1])
// console.log(breakfast[breakfast.length -2])

// //! Mutable
// Once created can be changed
// let subjects = ["Html", "Css", "Js"]
// console.log(subjects)
// subjects[1] = "Python"
// console.log(subjects)

//! Basic Methods
let reasonsForBeingLate = ["Bus","Lift"]
console.log(reasonsForBeingLate)

// *push() --> adds element at the end of an array
reasonsForBeingLate.push("Traffic","Sleep")
console.log(reasonsForBeingLate)

// *pop() --> removes the last element of an array
reasonsForBeingLate.pop()
console.log(reasonsForBeingLate)

// *unshift() --> adds element at the starting of the array
reasonsForBeingLate.unshift("Petrol","Puncture")
console.log(reasonsForBeingLate)

// *shift() --> removes the first element of an array
reasonsForBeingLate.shift()
console.log(reasonsForBeingLate)
