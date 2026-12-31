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
// let reasonsForBeingLate = ["Bus","Lift"]
// console.log(reasonsForBeingLate)

// // *push() --> adds element at the end of an array
// reasonsForBeingLate.push("Traffic","Sleep")
// console.log(reasonsForBeingLate)

// // *pop() --> removes the last element of an array
// reasonsForBeingLate.pop()
// console.log(reasonsForBeingLate)

// // *unshift() --> adds element at the starting of the array
// reasonsForBeingLate.unshift("Petrol","Puncture")
// console.log(reasonsForBeingLate)

// // *shift() --> removes the first element of an array
// reasonsForBeingLate.shift()
// console.log(reasonsForBeingLate)

//! Methods

//! 1)Array.isArray()
// checks whether the given value is an array or not
// if it is an array returns true else false
// console.log(Array.isArray("Hello"))
// console.log(Array.isArray["Hello"])
// console.log(Array.isArray({}))
// console.log(Array.isArray([]))

// //! 2)toString()
// // converts given array to string
// let subjects = ["html","Css","Js"]
// console.log(subjects.toString())
// console.log(typeof subjects.toString)

// //! 3)concat()
// // combines given array into a new array
// let java = ["pavan","Praveen","Ajit"];
// let python = ["Monty","Deva","Neeha"]
// console.log(java.concat(python))
// console.log(python.concat("Ravi sir","Pramod",java))

// //! 4)join(separator)
// // combine the array elements based on the separator in between
// // output will be returned in the form of dtring
// let reasonsForGettingSleep = ["Late","Boring","Ac"]
// console.log(reasonsForGettingSleep.join("-"))
// console.log(reasonsForGettingSleep.join("😴"))
// console.log(reasonsForGettingSleep.join(""))

// //! 5)reverse()
// // reverses the array
// let softDrinks = ["Coke","Sprite","Sting"]
// console.log(softDrinks.reverse())

// //! 6)includes(searchElement,startIndex)
// // checks whether the searchElement is present in the given original array or not
// // returns true if the element is present else returns false
// // supports -ve indexing
// let lunch = ["FriedRice","TigerRice","Biryani","CurdRice"]
// console.log(lunch.includes("Biryani"))
// console.log(lunch.includes("Egg"))
// console.log(lunch.includes("FriedRice"))
// console.log(lunch.includes("Biryani", 2))
// console.log(lunch.includes("Biryani" -3))
// console.log(lunch.includes("Biryani", -1))

// //! 7)indexOf(searchElement,searchIndex)
// // returns the index of the first occurence of the searchElement from the Original Array
// // if the element is present it returns index els returns -1
// // supports -ve indexing
// let distraction = ["Instagram","Call","Late","Girls","Call"]
// console.log(distraction.indexOf("Instagram"))
// console.log(distraction.indexOf("Call"))
// console.log(distraction.indexOf("Whatsapp"))
// console.log(distraction.indexOf("Call", 2))
// console.log(distraction.indexOf("Late", 3))
// console.log(distraction.indexOf("Late", -4))
// console.log(distraction.indexOf("Late", -2))

//! 8)slice(startIndex, endIndex)
// extract a portion of an array and returns a new array
// startIndex is included whereas endIndex is excluded
// supports -ve indexing
// If startIndex is greater than endIndex it returns empty array
// doesnot modify origin array
// let lastDayOfYear = ["Drinking","Sleep","Cake","Dancing","Roam"]
// console.log(lastDayOfYear.slice(1, 4))
// console.log(lastDayOfYear.slice(2, 3))
// console.log(lastDayOfYear.slice(0, 0))
// console.log(lastDayOfYear.slice(5, -3))
// console.log(lastDayOfYear.slice(-4, 3))
// console.log(lastDayOfYear.slice(4, 3))
// console.log(lastDayOfYear)

//!9)splice(startIndex, deleteCount, elementsToBeAdded)
// used to modify the elements of an array
// in  single words this method helps to add update, delete the elements of an array
// supports -ve indexing
// splice method returns array of deleted eleents
// modifies original array
// let newyear = ["Gym","WakeUpEarly"]
// console.log(newyear)

// // @add
// newyear.splice(1, 0, "EatHealthy", "StopDrinking")
// console.log(newyear)

// //@Update
// newyear.splice(3, 1, "WakeUpLate")
// console.log(newyear)

// //@Delete
// newyear.splice(1, 2)
// console.log(newyear)

// //@ Negative Index
// newyear.splice(-2, 1, "LearnNewSkill", "EarnMoney")
// console.log(newyear)

// !Higher Order Methods
// accept callback functions as an argument
// they simplifying the concept of looping-
// widely used in modern javascript and react applications

//! 1)forEach(fn(element, index,array))
// iterates upon the array elements and perform a specific operation.
// it cannot return values if returned give undefined
// let trainers = ["Monty","Pavan","Deva"]
// trainers.forEach((element,index,array) => {
//     console.log(element+" 😂")
//     console.log(element.toUpperCase())
//     console.log(element.length)
//     console.log(element[0])
//     console.log(index)
//     console.log(array)
// })

// let forEachOutput = trainers.forEach((hero) => {
//     return 'Namaste ${hero}'
// })
// console.log(forEachOutput)

// // 2)map(fn(element, index,array))
// // iterates upon the array elements and perform a specific operation.
// // it returns an array of transformed elements 
// trainers = ["Monty","Pavan","Deva"]
// trainers.map((element,index,array) => {
//     console.log(element+" 😂")
//     console.log(element.toUpperCase())
//     console.log(element.length)
//     console.log(element[0])
//     console.log(index)
//     console.log(array)
// })

// let mapOutput = trainers.map((hero) => {
//     return 'Namaste ${hero}'
// })
// console.log(mapOutput)

// !3)filter(fn(element,index,array))
// returns all the elements of n array that satisfy the condition
// if none of the elements satisfy the condition it returns empty array
// let marks = [15, 55, 35, 95, 65]
// let filteredMarks = marks.filter((value) => {
//     return value = 50
// })
// console.log(filteredMarks)

//!4)find(fn(element,index,array))
// returns first element that satisfy the condition
// if none of the elements satisfy the condition it returns undefined

// let findMarks = marks.find((value) => {
//     return value = 60
// })
// console.log(findMarks)

// //!5)some(fn(element,index,array))
// // returns true if atleast one of the array element satisfy the condition
// // if none of the elements satisfy te condition it return false
// let someOutput = marks.some((value) => {
//     return value > 50
// })
// console.log(someOutput)

// // !6)every(fn(element,index,array))
// // returns true if all of the array element satisfy the condition else false
// let everyOutput = marks.every((value) => {
//     return value > 50
// })
// console.log(everyOutput)

// // !7)reduce(fn(accumulator,element,index,array),initial value)
// // transforms entire array into a single value
// let numbers = [1, 2, 3, 4, 5]
// let output = numbers.reduce((sum,element,index,array) => {
//     return sum+=element
// },0)
// console.log(output)

//!8)sort(compareFn)
// arranges the array elements in ascending order
// Note:
//  a - b => Ascending Order
// b - a => Descending Order
//  ---> If compareFunction returns a negative value, 'a' comes before 'b'
//  ---> If compareFunction returns a positive value, 'b' comes before 'a'
//  ---> If compareFunction returns 0, positions remain unchanged
let marks = [15, 55, 35, 100, 65]
console.log(marks.sort((a, b) => a - b));
console.log(marks.sort((a, b) =>  b- a));
