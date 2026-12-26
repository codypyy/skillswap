console.log("Start");

setTimeout(() => {
    console.log("Response received");
}, 500);

console.log("End");


const getSkills = () => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve([
                { id: 1, title: "Python" },
                { id: 2, title: "Django" }
            ]);
        }, 1000);
    });
};

console.log("-------")
console.log(getSkills())
console.log("-------")
getSkills().then((data) => {
    console.log(data);
});

const loadSkills = async () => {
    const data = await getSkills();

    console.log(data);
};

loadSkills();