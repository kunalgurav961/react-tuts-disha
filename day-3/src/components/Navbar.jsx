import { useState } from "react";
import { FiMenu, FiMoreVertical, FiShare2, FiX } from "react-icons/fi";

const links = [
    { label: "Chat", href: "/" },
    { label: "Explore", href: "/explore" },
    { label: "Pricing", href: "/pricing" },
];

const focusRing =
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-500";

const iconButton = `flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-lg transition-colors hover:bg-gray-100 ${focusRing}`;

const Navbar = () => {
    const [open, setOpen] = useState(false);
    const path = window.location.pathname;

    const renderLinks = () =>
        links.map(({ label, href }) => (
            <li key={href}>
                <a
                    href={href}
                    aria-current={path === href ? "page" : undefined}
                    onClick={() => setOpen(false)}
                    className={`flex min-h-11 items-center rounded-lg px-3 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-100 hover:text-neutral-900 aria-[current=page]:bg-gray-100 aria-[current=page]:text-neutral-900 ${focusRing}`}
                >
                    {label}
                </a>
            </li>
        ));

    return (
        <header
            onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
            className="relative z-20 shrink-0 border-b border-neutral-200 bg-white"
        >
            <nav aria-label="Primary" className="flex h-16 items-center justify-between gap-2 px-4 sm:px-6">
                <div className="flex min-w-0 items-center gap-2">
                    <label htmlFor="sidebar-toggle" className={`${iconButton} -ml-2 md:hidden`}>
                        <FiMenu size={20} aria-hidden="true" />
                    </label>
                    <a href="/" className={`rounded text-lg font-semibold tracking-tight ${focusRing}`}>
                        ChatAI
                    </a>
                </div>

                <ul className="hidden items-center gap-1 lg:flex">{renderLinks()}</ul>

                <div className="flex items-center gap-1">
                    <button type="button" className={`flex min-h-11 items-center gap-2 rounded-full px-4 text-sm font-medium transition-colors hover:bg-gray-100 ${focusRing}`}>
                        <FiShare2 size={16} aria-hidden="true" />
                        Share
                    </button>
                    <button
                        type="button"
                        aria-label={open ? "Close menu" : "Open menu"}
                        aria-expanded={open}
                        aria-controls="navbar-menu"
                        onClick={() => setOpen(!open)}
                        className={`${iconButton} lg:hidden`}
                    >
                        {open ? <FiX size={20} aria-hidden="true" /> : <FiMoreVertical size={20} aria-hidden="true" />}
                    </button>
                </div>
            </nav>

            {open && (
                <ul
                    id="navbar-menu"
                    className="absolute inset-x-0 top-full space-y-1 border-b border-neutral-200 bg-white p-3 shadow-lg lg:hidden"
                >
                    {renderLinks()}
                </ul>
            )}
        </header>
    );
};

export default Navbar;