const skills = [
    {
        id: 1,
        title: "Python",
        level: "advanced",
        isActive: true
    },
    {
        id: 2,
        title: "Django",
        level: "intermediate",
        isActive: true
    },
    {
        id: 3,
        title: "Photoshop",
        level: "beginner",
        isActive: false
    }
];

const titles = skills.map((skill) => {
    return skill.title;
});

console.log(titles);

const activeSkills = skills.filter(
    (skill) => skill.isActive
);

console.log(activeSkills);


const skill = skills.find(
    (skill) => skill.id === 2
);
console.log(skill);

const activeTitles = skills
    .filter((skill) => skill.isActive)
    .map((skill) => skill.title);

console.log(activeTitles);