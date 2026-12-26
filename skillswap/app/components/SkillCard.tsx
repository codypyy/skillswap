import Link from "next/link";

import type { Skill } from "../types/skill";

type SkillCardProps = {
    skill: Skill;
};

export default function SkillCard({
    skill
}: SkillCardProps) {
    return (
        <article className="skill-card">
            <h2>{skill.title}</h2>

            <p>Owner: {skill.owner}</p>

            <p>Level: {skill.level}</p>

            <p>
                {skill.isActive
                    ? "Active"
                    : "Inactive"}
            </p>

            <Link href={`/skills/${skill.id}`}>
                View Details
            </Link>
        </article>
    );
}