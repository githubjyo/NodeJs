const { json } = require("stream/consumers");

console.log("Nodejs day1");


// const user =(name)=>{
// console.log("my name is"+ name)
// }

const greet =(msg, callback)=>{
    callback("Jyoti")
    console.log(msg)
}

//greet("Good morning");

greet("Good morning" , (name)=>{
    console.log(name)
});

/ *Notes*/

// What is Node js

// 1) Js library for bakend Development
// 2)Runtime Enviroment- Used to run javascript 