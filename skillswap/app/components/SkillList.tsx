"use client";

import { useState } from "react";

import SkillCard from "../components/SkillCard";

import type { Skill } from "../types/skill";

type SkillListProps = {
    skills: Skill[];
};

export default function SkillList({
    skills
}: SkillListProps) {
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
        <section>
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

            <div className="skills-grid">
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
            </div>
        </section>
    );
}