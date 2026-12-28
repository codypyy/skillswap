import type {
    CreateSkillInput,
    SkillFormErrors
} from "../../app/types/skill";

export function validateSkill(
    form: CreateSkillInput
): SkillFormErrors {
    const errors: SkillFormErrors = {};

    if (form.title.trim().length < 3) {
        errors.title =
            "Title must be at least 3 characters.";
    }

    if (form.description.trim().length < 10) {
        errors.description =
            "Description must be at least 10 characters.";
    }

    if (
        !["beginner", "intermediate", "advanced"]
            .includes(form.level)
    ) {
        errors.level = "Invalid skill level.";
    }

    return errors;
}
