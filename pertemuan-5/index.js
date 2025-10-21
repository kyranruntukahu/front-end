// // 1. IIFE (Immediately Invoked Function Expression)
// // self-executing anonymous Function

// (function (){
//     console.log("Hello world");
// })();

// //with parameter & return value 
// let output = (function (fullName) {
//     return "Hello world" + fullName;
// })("John Doe");

// console.log(output);

// //2. callback function
// // function passed into antoher function as an argument

// function greetings(callback){
//     callback();
// }

// // function as args must be a anonymous function
// greetings(function () {
//     console.log("Hello Callback");
// })


// // callback function with parameter & return value
//  function greetings(callback) {
//     let output = callback("John Doe");
//     console.log(output);

//  }

//  // function as args must be a anonymous function
// let output2 = greetings(function (fullName) {
//     return "Hello" + fullName;
// });

// console.log(output2);

// //execise 1
// // Buatlah program untuk menghitung BMI dengan menggunakan 
// //IIFE & Callback Function (with parameter & return value)
// // bisa dilihat di mini exercise di pertemuan 4
