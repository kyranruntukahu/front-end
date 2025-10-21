//Variabel & Operator
//1. JavaScript Variabel

let fullName = "John Doe" //Camel case
let full_name = "John Doe" //Snake case
let FullName = "John Doe" //Pascal case

console.log(fullName)
let gender = "Male" //String
let age = 30 //Number integer
let weight = 96.6 //Number Float
let isMarried = true // Boolean
let grade = null // tidak ada data
let address //undefined

console.log(gender, age, weight, isMarried, grade, address)

//2. JavaScript Operator
//a. Arithmetic Operator (=, -, *, /, %, **)
let bil1 = 20
let bil2 = 5
console.log(bil1 + bil2)
console.log(bil1 - bil2)
console.log(bil1 * bil2)
console.log(bil1 / bil2)
console.log(bil1 % bil2)
console.log(bil1 ** bil2)

// mini exercise
// buatlah program yang menghitung luas segitiga
// dimana alas adalah 5 dan tinggi adalah 5
// dan hasilnya
let alas = 5
let tinggi = 5
let luas = 0.5 * alas * tinggi
console.log(luas)

//b. Assigment Operator (=, +=, -=, *=, /=)
let bilangan = 5
bilangan = bilangan + 10 //15
bilangan += 5
console.log(bilangan) 

//c. String Operator (+) String Concatination
let firstName = "John"
let lastName = "Doe"

let fullNameConcat = firstName + " " + lastName
console.log(fullNameConcat)

//d. Relational Operator ()
let bilA = 10
let bilB = "10"
let bilC = 5

console.log(bilA == bilB) //true
console.log(bilA === bilB) //false
console.log(bilA > bilC) //true
console.log(bilA < bilC) //false

//e. Logical Operator (&&, ||, not)
console.log(true && true) // true
console.log(true && false) // false
console.log(false && true) // false
console.log(true || true) // true

//f. Ternary Operator (? :)
let userAge = 16
let isEligible = userAge >= 17 ? "Bisa buat KTP" : "Belum bisa buat KTP"
console.log(isEligible)

//mini exercise
// buat program yang menghitung BMI (Body mass index)
// rumus BMI: berat badan / (tinggi badan * tinggi badan)
// tampilkan hasilnya jika BMI > 25 -> kelebihan berat badan,
// BMI < 25 tampilkan berat badan anda normal.
let beratBadan = 41
let tinggiBadan = 1.55 // dalam meter

let bmi = beratBadan / (tinggiBadan * tinggiBadan)
console.log("BMI Anda adalah:", bmi)

if (bmi > 25) {
    console.log("Kelebihan berat badan")
} else {
    console.log("Berat badan anda normal")
}