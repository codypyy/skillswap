import Link from "next/link";
import { notFound } from "next/navigation";

import { skills } from "../../data/skills";

type SkillDetailsProps = {
    params: Promise<{
        id: string;
    }>;
};

export function generateStaticParams() {
     return skills.map((skill) => {
        return {
            id: String(skill.id)
        };
    });
}

export default async function SkillDetailsPage({
    params
}: SkillDetailsProps) {
    const { id } = await params;

    const skill = skills.find(
        (item) => item.id === Number(id)
    );

    if (!skill) {
        notFound();
    }

    return (
        <main>
            <h1>{skill.title}</h1>

            <p>Owner: {skill.owner}</p>

            <p>Level: {skill.level}</p>

            <p>
                Status: {skill.isActive
                    ? "Active"
                    : "Inactive"}
            </p>

            <Link href="/skills">
                Back to Skills
            </Link>
        </main>
    );
}