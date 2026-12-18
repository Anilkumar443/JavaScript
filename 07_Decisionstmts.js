// if statement
let age=21;
if(age>=18){
    console.log("you are eligible to vote!!")
}

// else statement
let password="12345"
if(password==="12345"){
    console.log("Login Successful")
}else{
    console.log("Password incorrect")
}

// else-if ladder
let marks=85;
if(marks>=90){
    console.log("❤️‍🔥")
} else if(marks>=85){
    console.log("😊")
} else if(marks>=60){
    console.log("😂")
} else{
    console.log("🐘")
}

// nested-if 
let trainer="Rahul";
let bike="GT650";
if(trainer=="Rahul"){
    if(bike=="GT650"){
        console.log("drive safe guru!")
    }
}

//Switch
let day=4;
switch(day){
    case 1:
        console.log("it is boring monday!");
        break;
    case 2:
        console.log("it is eager to tuesday!!");
        break;
    default:
        console.log("Everyday is holiday!!!")
}