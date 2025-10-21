// String Literal, Arrow Function & Default Parameter

// 1. String Literal
let fullName = "Kyran Natalie Runtukahu"
let age = 19
let address = "Manado"

// cara lama 
let kalimat = "Halo nama saya " + fullName + ", umur saya " + (age + 1) + ", dan saya tinggal di " + address

// cara baru (pakai backtick)
let kalimat1 = `Hai Nama Saya ${fullName}, Saya tinggal di ${address}, umur Saya ${age} Tahun.`

console.log(kalimat)
console.log(kalimat1)


// 2. Arrow Function
// cara biasa
function greet(name) {
    return `Halo, ${name}!`
}
console.log(greet("Kyran"))

// cara baru (implicit return)
const sayHallo = (name) => `Halo, ${name}!`
console.log(sayHallo("Kyran (Arrow)"))


// Arrow Function pada Callback
let numbers = [1, 2, 3, 4, 5]

// cara biasa
let biasa = numbers.map(function (num) {
    return num * 2
})

// cara baru
let baru = numbers.map(num => num * 2)

console.log(biasa)
console.log(baru)


// Arrow Function pada IIFE (Immediately Invoked Function Expression)
let output = (() => "Hello")()
console.log(output)


// Default Parameter
const sayHai = (Name = "tidak diketahui", umur = 0, almt = "(tidak diketahui)") =>
    `Hai, Nama Saya ${Name}, Umur Saya ${umur}, dan Saya Tinggal di ${almt}`

console.log(sayHai("Kyran"))
console.log(sayHai()) // contoh tanpa parameter
