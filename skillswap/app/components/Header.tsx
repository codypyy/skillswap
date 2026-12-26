import Link from "next/link";

export default function Header() {
    return (
        <header>
            <h1>SkillSwap</h1>

            <nav>
                <Link href="/">Home</Link>

                <Link href="/skills">Skills</Link>

                <Link href="/profile">Profile</Link>

                <Link href="/about">About</Link>
            </nav>
        </header>
    );
}