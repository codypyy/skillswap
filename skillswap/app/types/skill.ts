export type SkillLevel =
    | "beginner"
    | "intermediate"
    | "advanced";

export type Skill = {
    id: number;
    title: string;
    owner: string;
    level: SkillLevel;
    isActive: boolean;
};
