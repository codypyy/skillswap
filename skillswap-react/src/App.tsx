import { useState } from "react";

import Header from "./components/Header";
import SkillCard from "./components/SkillCard";

import { skills } from "./data/skills";


function App() {
    const [search, setSearch] = useState("");
    const [onlyActive, setOnlyActive] =
        useState(false);

    const filteredSkills = skills.filter((skill) => {
        const matchesSearch = skill.title
            .toLowerCase()
            .includes(search.toLowerCase());

        const matchesActive =
            !onlyActive || skill.isActive;

        return matchesSearch && matchesActive;
    });

    return (
        <div className="container">
            <Header />

            <input
                type="text"
                placeholder="Search skills..."
                value={search}
                onChange={(event) =>
                    setSearch(event.target.value)
                }
            />

            <button
                onClick={() =>
                    setOnlyActive((previous) => !previous)
                }
            >
                {onlyActive
                    ? "Show all skills"
                    : "Show active skills"}
            </button>

            <p>
                {filteredSkills.length} skills found
            </p>

            <main className="skills-grid">
                {filteredSkills.length === 0 ? (
                    <p>No skills found</p>
                ) : (
                    filteredSkills.map((skill) => (
                        <SkillCard
                            key={skill.id}
                            skill={skill}
                        />
                    ))
                )}
            </main>
        </div>
    );
}


export default App;

// function App() {
//     const handleClick = () => {
//         alert("Button clicked");
//     };

//     return (
//         <button onClick={handleClick}>
//             Click Me
//         </button>
//     );
// }

// export default App;


// function App() {
//     // let count = 0;
//     const [count, setCount] = useState(0);

//     const increase = () => {
//         // count += 1;
//         // console.log(count);
//         setCount((alpha) => alpha + 1);
//     };

//     return (
//         <>
//             <h1>{count}</h1>

//             <button onClick={increase}>
//                 Increase
//             </button>
//         </>
//     );
// }

// export default App;