// // JavaScript Function
// // cara 1. Function declaration
// function greetings(){
//     console.log("Hello World")
// }
// greetings() // call function

// //cara 2. function expression
// let greetings2 = function (){
//     console.log("Hello World 2")
// }
// greetings2()

// // function with return value (output) and argument (input)
// //cara 1.
// function greetings1(fullName){
//     return "Hello " + fullName
// }
// // argument
// let output = greetings1("John Doe")
// console.log(output)

// //cara 2.
// const greetings3 = function (fullName){
//     return "Hello " + fullName
// }
// let output2 = greetings3("John Doe")
// console.log(output2)


// //mini exercise 
// // buatlah fungsi yang menghitung BMI dimana input adalah berat & tinggi
// // dan outputnya BMI

// mini exercise 
// buatlah fungsi yang menghitung BMI dimana input adalah berat & tinggi
// dan outputnya BMI

function calculateBMI(berat, tinggi) {
    return berat / (tinggi * tinggi);
}

let bmi = calculateBMI(90, 1.77);
let kategori = bmi > 25 ? "Kelebihan berat badan" : "Berat badan anda normal";
console.log(kategori);
