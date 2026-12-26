import SkillList from "../components/SkillList";
import { skills } from "../data/skills";

export default function SkillsPage() {
    // todo connect to api server side (call api)
    return (
        <main>
            <h1>Available Skills</h1>

            <SkillList skills={skills} />
        </main>
    );
}