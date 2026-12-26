import type { Skill } from "../types/skill";

type SkillCardProps = {
    skill: Skill;
};

function SkillCard({ skill }: SkillCardProps) {
    return (
        <article>
            <h2>{skill.title}</h2>
            <p>Owner: {skill.owner}</p>
            <p>Level: {skill.level}</p>
            <p>
                {skill.isActive ? "Active" : "Inactive"}
                {skill.isActive && (
                    <button>Send Request</button>
                )}
            </p>
            
        </article>
    );
}

export default SkillCard;