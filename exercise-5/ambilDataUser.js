// ambilDataUser.js
function ambilDataUser() {
  fetch("https://jsonplaceholder.typicode.com/users")
    .then((response) => response.json())
    .then((data) => {
      data.forEach(({ name, email }) => {
        console.log(`Nama Lengkap: ${name}, Email: ${email}`);
      });
    })
    .catch((error) => {
      console.error("Terjadi error:", error);
    });
}

export default ambilDataUser;
