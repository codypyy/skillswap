const username: string = "ali";
const age: number = 25;
const isActive: boolean = true;

// const skills: string[] = [
//     "Python",
//     "Django"
// ];

const calculatePrice = (price: number, quantity: number): number => {
    return price * quantity;
};

console.log(calculatePrice(100, 2));


type SkillLevel =
    | "beginner"
    | "intermediate"
    | "advanced";

type Skill = {
    id: number;
    title: string;
    level: SkillLevel;
    isActive: boolean;
};


const skill: Skill = {
    id: 1,
    title: "Python",
    level: "advanced",
    isActive: true
};


const skills: Skill[] = [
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
    }
];

const getActiveSkills = (items: Skill[]): Skill[] => {
    return items.filter(
        (skill) => skill.isActive
    );
};

console.log(getActiveSkills(skills));