import SkillForm from "../../components/SkillForm";

export default function CreateSkillPage() {
    return (
        <main className="max-w-xl mx-auto p-6">
            <h1 className="text-2xl font-bold mb-6">
                Create a new skill
            </h1>

            <SkillForm />
        </main>
    );
}
