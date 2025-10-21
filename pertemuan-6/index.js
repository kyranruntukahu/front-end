//Array & Obeject in JavaSript
// menyimpan banyak data
//tanpa array 
let student1 = "John";
let student2 = "Bob";
let student3 = "Kyran";
let student = "Tika";

//cara mendeklarasikan Array
//cara 1. array literal
let students = ["John", "Bob", "Kyran", "Tika"];
let john = ["John", 30, true]; //bisa beda tipe data

//cara 2. Kata kunci "New"
let employees = new Array("John", "Bob", "Kyran", "Tika");

console.log(students); //menampilkan semua array sekaligus
students[1] = "Edgar"; 
console.log(students[1]); //akses elemen dalam array melalui index
console.log(students.length); //menampilkan panjang array
//akses element terakhir dalam array
console.log(students[students.length - 1]);

//array method
let array = [1, 2, 3, "Hello", false, true];
//1. toString()
console.log(array.toString()); 
//2. join()
console.log(array.join("-"));
console.log(array.join(" "));
console.log(array.join("#"));
//3. pop() -mendelete element terakhir
array.pop();
console.log(array);
//4. push() -tambah element terakhir
array.push("Selamat pagi");
console.log(array);
//5. shift() -hapus element pertama
array.shift();   // ✅ perbaikan
console.log(array);
//6. unshift() -tambah di pertama
array.unshift("Selamat Pagi");
console.log(array);
//7. splice
array.splice(3, 0, 4);
console.log(array);
//8. slice - memisahkan(potong)
let numbers = array.slice(1, 5);
console.log(numbers);
//9. concat() - menggabungkan array
let num1 = [1, 2, 3];
let num2 = [4, 5, 6];
let combineNum = num1.concat(num2);
console.log(combineNum);

//Object
//cara deklarasi object
let johnObj = {
    fullName: "John Doe",
    age: 30,              
    isActive: true,    
    grade: [90, 80, 100], 
    address: {
        street: "Jl. Arnold Monomutu",
        city: "Minahasa Utara",
        province: "Sulawesi Utara",
    },
    sayHello: function () {
        console.log("Hello World");
    }
};
console.log(johnObj);
// cara akses element dalam objek
// cara 1. dot notation
console.log(johnObj.fullName);
johnObj.sayHello();
console.log(johnObj.address.street);
console.log(johnObj.grade[1]);
//cara 2. bracket notation
console.log(johnObj["fullName"]);
console.log(johnObj["grade"]);
console.log(johnObj["address"]["street"]);
johnObj["sayHello"](); //function

johnObj.job = "Programmer"; //jika tidak ada maka tambah properti baru
console.log(johnObj);
delete johnObj.isActive; //menghapus properti dlm object
console.log(johnObj);