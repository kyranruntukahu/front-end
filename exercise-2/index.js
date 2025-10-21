//Nama: Runtukahu, Kyran Natalie
//execise 2

//ARRAY
let people = ["Greg", "Mary", "Devon", "James"];

// 1. Menggunakan for-loop
for (let i = 0; i < people.length; i++) {
  console.log(people[i]);
}

// 2. Menggunakan forEach()
people.forEach(function(person) {
  console.log(person);
});

//3. Remove Greg 
people.shift();
console.log(people);

//4. Remove James
people.pop();
console.log(people);

//5. Add Matt to the front
people.unshift("Matt");
console.log(people);

//6. Add Name to the end
people.push("Kyran");
console.log(people);

//7. Using a for-loop, iterate through this array and after console.log-ing "Mary", exit from the loop.
for (let i = 0; i < people.length; i++) {
  console.log(people[i]);
  if (people[i] === "Mary") {
    break; 
  }
}

//8. Using slice, not include Mary or Matt
let NewPeople = people.slice(2);
console.log(NewPeople);

//9. Using the splice command, remove "Devon" from the array and add "Elizabeth" and "Artie"
people.splice(2, 1, "Elizabeth", "Artie");
console.log(people);

//10. reate a new variable called withBob and set it equal to the people array concatenated with the string of "Bob".
let withBob = people.concat("Bob");
console.log(withBob);

//OBJECT
let programming = {
    languages: ["JavaScript", "Python", "Ruby"],
    isChallenging: true,
    isRewarding: true,
    difficulty: 8,
    jokes: "http://stackoverflow.com/questions/234075/what-is-your-best-programmer-joke"
};

// 1. Tambahkan bahasa "Go" ke akhir array languages
programming.languages.push("Go");
console.log(programming.languages);

// 2. Ubah difficulty menjadi 7 (pakai bracket notation)
programming["difficulty"] = 7;
console.log(programming.difficulty);

// 3. Hapus properti jokes (pakai delete)
delete programming.jokes;
console.log(programming);

// 4. Tambahkan properti baru isFun dengan nilai true (pakai dot notation)
programming.isFun = true;
console.log(programming);

// 5. Gunakan map() untuk iterasi languages dan tambahkan index di depannya
let updatedLanguages = programming.languages.map((lang, index) => {
    return `${index} - ${lang}`;
});
console.log(updatedLanguages);
