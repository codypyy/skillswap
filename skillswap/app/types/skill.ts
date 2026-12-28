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

export type CreateSkillInput = {
    title: string;
    description: string;
    level: SkillLevel;
    isActive: boolean;
};

export type SkillFormErrors = {
    title?: string;
    description?: string;
    level?: string;
};
