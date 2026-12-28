import type { CreateSkillInput } from "../../app/types/skill";

export async function createSkill(
    data: CreateSkillInput
) {
    return new Promise<CreateSkillInput>((resolve) => {
        setTimeout(() => {
            resolve(data);
        }, 1500);
    });
}
