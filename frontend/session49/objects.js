const user = {
    id: 1,
    username: "ali",
    email: "ali@example.com",
    isActive: true,
    skills: ["Python", "Django", "PostgreSQL"],
    city: "tehran"
};

console.log(typeof user);
console.log(user.username);
console.log(user.skills);

// const username = user.username;
// const email = user.email;

const { username, email, city = null } = user;

console.log(username);
console.log(email);
console.log(city);

const updatedUser = {
    ...user,
    username: "ali_dev"
};

console.log(user);
console.log(updatedUser);

console.log("-----------------------");

const jsonData = JSON.stringify(user);

console.log(jsonData);
console.log(typeof jsonData);


const parsedUser = JSON.parse(jsonData);

console.log(parsedUser.username);