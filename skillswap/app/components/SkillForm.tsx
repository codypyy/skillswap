"use client";

import { useState } from "react";
import type { FormEvent } from "react";

import type {
    CreateSkillInput,
    SkillFormErrors,
    SkillLevel
} from "../types/skill";

import { validateSkill } from "@/lib/validation/skill";
import { createSkill } from "@/lib/api/skills";

const initialForm: CreateSkillInput = {
    title: "",
    description: "",
    level: "beginner",
    isActive: true
};

export default function SkillForm() {
    const [form, setForm] =
        useState<CreateSkillInput>(initialForm);

    const [errors, setErrors] =
        useState<SkillFormErrors>({});

    const [isSubmitting, setIsSubmitting] =
        useState(false);

    const [success, setSuccess] =
        useState(false);

    const [submitError, setSubmitError] =
        useState("");

    const handleSubmit = async (
        event: FormEvent<HTMLFormElement>
    ) => {
        event.preventDefault();

        if (isSubmitting) {
            return;
        }

        setSuccess(false);
        setSubmitError("");

        const validationErrors = validateSkill(form);

        setErrors(validationErrors);

        if (Object.keys(validationErrors).length > 0) {
            return;
        }

        try {
            setIsSubmitting(true);

            await createSkill({
                ...form,
                title: form.title.trim(),
                description: form.description.trim()
            });

            setSuccess(true);
            setForm(initialForm);

        } catch {
            setSubmitError(
                "Something went wrong. Please try again."
            );

        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <form
            onSubmit={handleSubmit}
            noValidate
            className="space-y-5"
        >
            <fieldset
                disabled={isSubmitting}
                className="space-y-5"
            >
                <div>
                    <label
                        htmlFor="title"
                        className="block font-medium"
                    >
                        Skill title
                    </label>

                    <input
                        id="title"
                        type="text"
                        value={form.title}
                        onChange={(event) =>
                            setForm((previous) => ({
                                ...previous,
                                title: event.target.value
                            }))
                        }
                        className="w-full border rounded-lg p-3"
                    />

                    {errors.title && (
                        <p className="text-red-600 text-sm">
                            {errors.title}
                        </p>
                    )}
                </div>

                <div>
                    <label
                        htmlFor="description"
                        className="block font-medium"
                    >
                        Description
                    </label>

                    <textarea
                        id="description"
                        value={form.description}
                        onChange={(event) =>
                            setForm((previous) => ({
                                ...previous,
                                description: event.target.value
                            }))
                        }
                        className="w-full border rounded-lg p-3"
                        rows={4}
                    />

                    {errors.description && (
                        <p className="text-red-600 text-sm">
                            {errors.description}
                        </p>
                    )}
                </div>

                <div>
                    <label
                        htmlFor="level"
                        className="block font-medium"
                    >
                        Skill level
                    </label>

                    <select
                        id="level"
                        value={form.level}
                        onChange={(event) =>
                            setForm((previous) => ({
                                ...previous,
                                level: event.target.value as SkillLevel
                            }))
                        }
                        className="w-full border rounded-lg p-3"
                    >
                        <option value="beginner">
                            Beginner
                        </option>

                        <option value="intermediate">
                            Intermediate
                        </option>

                        <option value="advanced">
                            Advanced
                        </option>
                    </select>

                    {errors.level && (
                        <p className="text-red-600 text-sm">
                            {errors.level}
                        </p>
                    )}
                </div>

                <label className="flex items-center gap-2">
                    <input
                        type="checkbox"
                        checked={form.isActive}
                        onChange={(event) =>
                            setForm((previous) => ({
                                ...previous,
                                isActive: event.target.checked
                            }))
                        }
                    />

                    Active skill
                </label>

                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full rounded-lg bg-[#FDA413]
                               text-[#031940] p-3 font-bold
                               disabled:opacity-50"
                >
                    {isSubmitting
                        ? "Creating skill..."
                        : "Create skill"}
                </button>
            </fieldset>

            {success && (
                <p role="status" className="text-green-600">
                    Skill submitted successfully.
                </p>
            )}

            {submitError && (
                <p role="alert" className="text-red-600">
                    {submitError}
                </p>
            )}
        </form>
    );
}