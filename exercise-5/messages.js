import helloWorld from "./helloWorld.js"; // import function dari helloWorld.js

// buat function async
async function messages() {
  // tunggu hasil dari helloWorld()
  const msg = await helloWorld();
  // tampilkan hasilnya
  console.log(msg);
}

// panggil function
messages();
