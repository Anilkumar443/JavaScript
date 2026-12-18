 //scopes
 //!1) global scope
 var a=10;
 let b=20;
 const c=30;
 console.log(a);
 console.log(b);
 console.log(c);
 // accessing inside  a function 
 function demo1(){
    console.log(a);
    console.log(b);
    console.log(c);
}
demo1()

 // accesing the inside a block
 {
 console.log(a);
 console.log(b);
 console.log(c);
 }

 // ! global vs scripts
 console.log(window.a);   //10
 console.log(window.b);     //undefined
 console.log(window.c);      //undefined


//!2) function / local scope
function demo2(){

    {
    var sub1 ="html";
    let sub2 = "css";
    const sub3 = "js";
}
    //  * even though the variables declared inside the block which is inside a function let and const cant be accessed outside the block which is inside the function therefore only var keyword belongs to local / function scope 
    console.log(sub1);
    console.log(sub2);
    console.log(sub3);
}
demo2();

//  !3) block scope
{
    var name1 = "bhargav";
    let name2 = "raju";
    const name3 ="sai";
    console.log(name1);
    console.log(name2);
    console.log(name3);
}

console.log(name1);
console.log(name2);
console.log(name3);


//!lexical scope
function outer(){
    let user = "someone"
    let age = 20;
    function inner(){
        console.log(age);
    } 
    inner();
}
outer();