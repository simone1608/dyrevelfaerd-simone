import Link from "next/link";
import "../style/header.scss";

export default function Header() {
    return (
        <header className="header">
            <Link href="/" className="logo">
                <img src="/content/logo.png" alt="Dyrevelfærd" />
                <span>Foreningen for Dyrevelfærd</span>
            </Link>

            <nav className="navigation">
                <Link href="/">Hjem</Link>
                <Link href="/frivillig">Bliv frivillig</Link>
                <Link href="/dyr">Adoptér et dyr</Link>
            </nav>
        </header>
    );
}
