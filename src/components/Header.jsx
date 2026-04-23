import { useState } from "react";
import Button from "./ui/Button";

/**
 * Header component for the Global Connect application.
 * @returns header
 */
export default function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const navigationLinks = [
        { href: "/", label: "Naviguer" },
        { href: "/", label: "Dashboard" },
    ];

    const actionLinks = [
        { href: "/", label: "S'identifier" },
    ];

    return (
        <header className="sticky top-0 z-50 border-b border-border-soft bg-background/90 backdrop-blur">
            <div className="mx-auto flex w-full max-w-7xl flex-col px-4 py-3">
                <div className="flex items-center justify-between gap-4">
                    <div className="min-w-0 flex-1">
                        <h1 className="text-base font-bold uppercase tracking-[0.18em] sm:text-lg">
                            Global Connect
                        </h1>
                    </div>

                    <nav className="hidden items-center justify-center md:flex md:flex-1">
                        <ul className="flex items-center gap-2 lg:gap-4">
                            {navigationLinks.map((link) => (
                                <li key={link.label}>
                                    <Link href={link.href}>{link.label}</Link>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <div className="hidden flex-1 items-center justify-end gap-2 md:flex lg:gap-4">
                        {actionLinks.map((link) => (
                            <Link key={link.label} href={link.href}>
                                {link.label}
                            </Link>
                        ))}
                        <Button name="Publier un projet" onClick={() => {}} />
                    </div>

                    <button
                        type="button"
                        onClick={() => setIsMenuOpen((open) => !open)}
                        className="inline-flex items-center justify-center rounded border border-charcoal p-2 text-charcoal transition hover:bg-canary md:hidden"
                        aria-expanded={isMenuOpen}
                        aria-controls="mobile-navigation"
                        aria-label={isMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
                    >
                        <span className="sr-only">{isMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}</span>
                        <svg
                            className="h-5 w-5"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                        >
                            {isMenuOpen ? (
                                <path d="M18 6 6 18M6 6l12 12" />
                            ) : (
                                <path d="M3 6h18M3 12h18M3 18h18" />
                            )}
                        </svg>
                    </button>
                </div>

                {isMenuOpen && (
                    <div
                        id="mobile-navigation"
                        className="mt-4 border-t border-border-soft pt-4 md:hidden"
                    >
                        <nav>
                            <ul className="flex flex-col gap-2">
                                {navigationLinks.map((link) => (
                                    <li key={link.label}>
                                        <Link href={link.href}>{link.label}</Link>
                                    </li>
                                ))}
                                {actionLinks.map((link) => (
                                    <li key={link.label}>
                                        <Link href={link.href}>{link.label}</Link>
                                    </li>
                                ))}
                                <li className="pt-2">
                                    <div className="w-full">
                                        <Button name="Publier un projet" onClick={() => {}} />
                                    </div>
                                </li>
                            </ul>
                        </nav>
                    </div>
                )}
            </div>
        </header>
    );
};

/**
 * Link component for navigation in the header.
 * @param {*} href, children : the destination URL and the text to display for the link  
 * @returns link
 */
function Link({ href, children }) {
    return (
        <a
            href={href}
            className="inline-flex w-full items-center px-1 py-3 text-sm font-medium uppercase transition hover:bg-canary-glow md:w-auto"
        >
            {children}
        </a>
    );
}
