//! Strings
// are sequence of characters used to represent textual data in javascript.
// are enclosed in Single Quotes(''), Double Quotes(""), backticks(``).
// are immutable (after creation cannot be changed).

//! Ways of creating a string

//*1)Using Single Quotes ('')
// let trainer = 'Pavan';
// console.log(trainer);
// console.log(typeof trainer)

// //*2)Using Double Quotes ("")
// let subject = "Core Java";
// console.log(subject);
// console.log(typeof subject)

// //*3)Using Backticks (``)
// ES6
// Template Literals
// Supports interpolation using ${} and multi-line strings
// Interpolation means writing expression inside strings
// let duration = `90`
// console.log(duration)
// console.log(typeof duration)
// console.log(`My name is ${trainer} I teach ${subject} in ${duration - 5} days`);
// console.log(`
// H
// I
// `)

// //!Accessing the characters of a string.
// To access the characters of a string we use indexing concept
// Index value always starts from 0.
// If the index value is equal to length or greater than length it returns undefined.
// Negative indexing is not supported.
// let breakfast = 'Dosa';
// console.log(breakfast[0]) //D
// console.log(breakfast[2]) //s
// console.log(breakfast[4]) //undefined
// console.log(breakfast[-1]) //undefined

// //!Length
// is a property which returns the total number of characters in a string.
// let dosaType = "Masala Dosa"
// console.log(dosaType.length) //11
// console.log(dosaType[dosaType.length - 1]) //a
// console.log(dosaType[dosaType.length - 2]) //s

// //!Strings are immutable?
//Once created cannot be changed.
// let data = "Hi";
// console.log(data);
// data[1] = "a";
// console.log(data);

//!Methods:

//1)toLowerCase()
// converts to lowercase
// let market = 'PVT';
// console.log(market.toLowerCase())

//2)toUpperCase()
// converts to uppercase
// let restaurant = "Krishnapatnam";
// console.log(restaurant.toUpperCase())

//3)at(index)
// returns the character at the specified index.
// If the index value is equal to length or greater than length it returns undefined.
// Negative indexing is supported.
// let classStatus = "Sleeping";
// console.log(classStatus.at(0)) //S
// console.log(classStatus.at(5)) //i
// console.log(classStatus.at(8)) //undefined
// console.log(classStatus.at(-2)) //n

//4)trim()
// removes the spaces at the beginning and end of a string.
// let fullName = "   Model Monty   ";
// console.log(fullName.trim())

//!5) Slice(startIndex, endIndex)
// extract a portion a string
// startIndex is included where as endIndex is excluded
// extraction always takes from left to right side
// -ve Index values are accepted (considered from the end)
// If startIndex is greater than endIndex it returns empty string
// doesn't effect original string
// let icecream = "vanilla Cone";
// console.log(icecream.slice(1, 5))
// console.log(icecream.slice(3, 9))
// console.log(icecream.slice(5, 0))
// console.log(icecream.slice(-9, 10))
// console.log(icecream.slice(5, 2))
// console.log(icecream)
// console.log(icecream.slice(-100, 5))

//! 6) Substring(startIndex, endIndex)
// extract a portion of string
// startIndex is included where as endIndex is excluded
// extraction always takes from left to right side
// -ve Index values are considered to zero (0)
// If startIndex is greater than endIndex it swipe the index
// doesn't effect original string
// let cake = "Chocolate cake";
// console.log(cake.substring(0, 5))
// console.log(cake.substring(3, 9))
// console.log(cake.substring(-9, 4))
// console.log(cake.substring(-1000, 6))
// console.log(cake.substring(5, 2))
// console.log(cake.substring(6, 9))
// console.log(cake)

//! 7)replace(old string, new String)
// replaces only the first oocurence of old string with a new string
// replaceAll() - replaces all the occurences of the old string with a new string
// let something = "I Love You I Love Me"
// console.log(something.replace("Love","Hate"))
// console.log(something.replaceAll("Love","Hate"))

//! 8) includes(searchString, startIndex)
// checks whether the given substring is present in the original string or not
// if present it returns true else returns false.
// -ve index are converted to zero.
// let subject = "Core Java";
// console.log(subject.includes("r"))
// console.log(subject.includes("z"))
// console.log(subject.includes("re", 3))
// console.log(subject.includes("re", 4))
// console.log(subject.includes("ava",6))

//! 9)indexOf(searchString,startindex)
// checks whether the given substring is present in the original string or not
// if present it returns true else returns false.
// -ve index are converted to zero.
// let subject = "Core Java"
// console.log(subject.indexOf("r"))
// console.log(subject.indexOf("z"))
// console.log(subject.indexOf("re", 2))
// console.log(subject.indexOf("re", 3))
// console.log(subject.indexOf("ava", -100))

// //! 10)Split(separator)
// divides the string based on the separator and returns output in the form of array
// let iplTeams = "SRH RCB MI KKR"
// console.log(iplTeams.split(""))
// console.log(iplTeams.split("R"))

//! 11)StartsWith(searchValue, startIndex)
//checks whether the given string starts with the search value
// If it starts with the search value it returns true else returns false
// -ve index are treated as Zero
// default startIndex is considered as zero
let str11 = "Good Morning Guys"
console.log(str11.startsWith("G"))
console.log(str11.startsWith("r"))
console.log(str11.startsWith("Go",0))
console.log(str11.startsWith("Go",5))
console.log(str11.startsWith("Go",-100))

//! 12)EndsWith(searchValue, length)
//checks whether the given string ends with the search value
// If it ends with the search value it returns true else returns false
// -ve length are treated as Zero
// default length depends upon the string length
let str12 = "Chicken Biryani"
console.log(str12.endsWith("ni"))
console.log(str12.endsWith("ri"))
console.log(str12.endsWith("ryan",14))
console.log(str12.endsWith("ryan",-100))
console.log(str12.endsWith("",-100))