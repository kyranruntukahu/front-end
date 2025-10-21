//Nama: Runtukahu, Kyran Natalie
// //execise 1
// // Buatlah program untuk menghitung BMI dengan menggunakan 
// //IIFE & Callback Function (with parameter & return value)
// // bisa dilihat di mini exercise di pertemuan 4


// 1. IIFE 
let bmiIIFE = (function (berat, tinggi) {
  let bmi = berat / (tinggi * tinggi);
  return "BMI Anda adalah " + bmi.toFixed(2);
})(43, 1.55);

console.log(bmiIIFE);

// 2. Callback Function
function hitungBMI(berat, tinggi, callback) {
  let bmi = berat / (tinggi * tinggi);
  return callback(bmi);
}

// Callback function dengan parameter & return value
let bmiCallback = hitungBMI(43, 1.55, function (bmi) {
  if (bmi < 18.5) {
    return "Berat badan kurang (" + bmi.toFixed(2) + ")";
  } else if (bmi >= 18.5 && bmi <= 25) {
    return "Berat badan normal (" + bmi.toFixed(2) + ")";
  } else {
    return "Kelebihan berat badan (" + bmi.toFixed(2) + ")";
  }
});

console.log(bmiCallback);
