
// components/Navbar.tsx
"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import Logo from "./webx/Logo"; // ← your logo component

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    const navItems = [
        { name: "About", href: "/about" },
        { name: "Projects", href: "/projects" },
        { name: "Experience", href: "/experience" },
        { name: "Contact", href: "/contact" },
    ];

    return (
        <>
            {/* Desktop + Mobile Navbar */}
            <nav
                className={`
                    fixed top-0 left-0 right-0 z-[100]
                    border-b border-white/10 bg-slate-200/70 backdrop-blur-xl
                    transition-all duration-300
                `}
            >
                <div className="mx-auto max-w-7xl px-5 sm:px-8">
                    <div className="flex h-16 md:h-18 items-center justify-between">
                        {/* Logo */}
                        <Link href="/" className="relative z-50 flex items-center">
                            <Logo />
                        </Link>

                        {/* Desktop Navigation */}
                        <div className="hidden md:flex items-center gap-1.5 text-gray-700">
                            {navItems.map((item) => (
                                <NavLink key={item.href} href={item.href}>
                                    {item.name}
                                </NavLink>
                            ))}
                        </div>

                        {/* Mobile menu button */}
                        <button
                            className="z-50 md:hidden text-white p-2 -mr-2"
                            onClick={() => setIsOpen(!isOpen)}
                            aria-label="Toggle menu"
                        >
                            {isOpen ? <X size={28} /> : <Menu size={28} />}
                        </button>
                    </div>
                </div>
            </nav>

            {/* Mobile Menu - Slide from right */}
            <div
                className={`
                    fixed inset-0 z-[90] bg-black/60 backdrop-blur-sm transition-opacity duration-300 md:hidden
                    ${isOpen ? "opacity-100" : "opacity-0 pointer-events-none"}
                `}
                onClick={() => setIsOpen(false)}
            >
                <div
                    className={`
                        absolute right-0 top-0 h-full w-[80%] max-w-sm
                        bg-gradient-to-b from-slate-950/95 to-slate-900/95
                        backdrop-blur-xl shadow-2xl
                        transform transition-transform duration-400 ease-out
                        ${isOpen ? "translate-x-0" : "translate-x-full"}
                    `}
                    onClick={(e) => e.stopPropagation()}
                >
                    <div className="flex flex-col h-full px-8 pt-20 pb-12">
                        {/* Close button inside menu */}
                        <button
                            className="absolute top-6 right-6 text-white/80 hover:text-white"
                            onClick={() => setIsOpen(false)}
                        >
                            <X size={32} />
                        </button>

                        <div className="flex-1 flex flex-col items-center justify-center gap-12">
                            {navItems.map((item) => (
                                <MobileNavLink
                                    key={item.href}
                                    href={item.href}
                                    onClick={() => setIsOpen(false)}
                                >
                                    {item.name}
                                </MobileNavLink>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Extra spacer so content doesn't hide under navbar */}
            <div className="h-16 md:h-18" />
        </>
    );
}

/* ───────────────────────────────────────────────
   Reusable NavLink Component (Desktop)
───────────────────────────────────────────────── */
function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
    return (
        <Link
            href={href}
            className={`
                group relative px-5 py-2.5 text-base font-medium text-gray-800
                transition-all duration-300 rounded-xl
                hover:text-blue-400 hover:bg-white/10
                active:scale-95
            `}
        >
            <span className="relative z-10">{children}</span>

            {/* Underline indicator */}
            <span
                className={`
                    absolute inset-x-4 bottom-1.5 h-0.5 bg-gradient-to-r from-indigo-400/70 to-purple-500/70
                    rounded-full scale-x-0 group-hover:scale-x-100
                    transition-transform duration-300 origin-center
                `}
            />
        </Link>
    );
}

/* ───────────────────────────────────────────────
   Mobile Nav Link
───────────────────────────────────────────────── */
function MobileNavLink({
    href,
    children,
    onClick,
}: {
    href: string;
    children: React.ReactNode;
    onClick?: () => void;
}) {
    return (
        <Link
            href={href}
            onClick={onClick}
            className={`
                relative text-3xl sm:text-4xl font-medium
                text-white/90 hover:text-white
                transition-all duration-300 hover:scale-105 active:scale-95
                after:content-[''] after:absolute after:-bottom-2 after:left-0
                after:w-0 after:h-0.5 after:bg-gradient-to-r
                after:from-indigo-400 after:to-purple-500
                hover:after:w-full after:transition-all after:duration-400
            `}
        >
            {children}
        </Link>
    );
}




// "use client";

// import Link from "next/link";
// import { useState, useEffect } from "react";
// import { Menu, X } from "lucide-react"; // ← install: npm install lucide-react
// import Logo from "./webx/Logo";

// export default function Navbar() {
//     const [isOpen, setIsOpen] = useState(false);
//     const [activeLink, setActiveLink] = useState("/");

//     // Optional: close mobile menu when route changes (if using next/navigation)
//     // const pathname = usePathname();
//     // useEffect(() => { setIsOpen(false); }, [pathname]);

//     const navItems = [
//         { name: "About", href: "/about" },
//         { name: "Projects", href: "/projects" },
//         { name: "Contact", href: "/contact" },
//     ];

//     return (
//         <>
//             {/* Main Navbar - full width */}
//             <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-slate-950  backdrop-blur-xl md:top-4 md:left-1/2 md:right-auto md:-translate-x-1/2 md:w-[95%] md:max-w-8xl md:rounded-2xl md:border md:border-white/20 md:shadow-lg">
//                 <div className="mx-auto flex w-full items-center justify-between px-5 py-4 md:px-8">
//                     {/* Logo */}
//                     <Link href="/" className="flex items-center">
//                     <Logo/>
//                         {/* <img src={"/icon4.png"} style={{width:'40px', height:'40px'}} /> */}
//                     </Link>

//                     {/* Desktop Menu */}
//                     <div className="hidden items-center gap-2 md:flex">
//                         {navItems.map((item) => (
//                             <Link
//                                 key={item.href}
//                                 href={item.href}
//                                 onClick={() => setActiveLink(item.href)}
//                                 className={`
//                   relative px-5 py-2.5 rounded-xl font-medium transition-all duration-300
//                   ${activeLink === item.href
//                                         ? "bg-white/15 text-white shadow-md scale-105"
//                                         : "text-slate-300 hover:bg-white/10 hover:text-white hover:scale-105"
//                                     }
//                 `}
//                             >
//                                 {item.name}
//                             </Link>
//                         ))}
//                     </div>

//                     {/* Mobile Hamburger Button */}
//                     <button
//                         className="z-50 text-white focus:outline-none md:hidden"
//                         onClick={() => setIsOpen(!isOpen)}
//                         aria-label="Toggle menu"
//                     >
//                         {isOpen ? (
//                             <X className="h-7 w-7" />
//                         ) : (
//                             <Menu className="h-7 w-7" />
//                         )}
//                     </button>
//                 </div>
//             </nav>

//             {/* Mobile Menu Overlay */}
//             <div
//                 className={`
//           fixed inset-0 z-40 bg-black/60 backdrop-blur-sm transition-opacity duration-300 md:hidden
//           ${isOpen ? "opacity-100" : "opacity-0 pointer-events-none"}
//         `}
//                 onClick={() => setIsOpen(false)}
//             >
//                 <div
//                     className={`
//             absolute right-0 top-0 h-full w-4/5 max-w-sm bg-gradient-to-b from-slate-900/95 to-slate-950/95 backdrop-blur-xl shadow-2xl transform transition-transform duration-300 ease-in-out
//             ${isOpen ? "translate-x-0" : "translate-x-full"}
//           `}
//                     onClick={(e) => e.stopPropagation()}
//                 >
//                     <div className="flex flex-col items-center justify-center h-full gap-10 px-6 py-20">
//                         {navItems.map((item) => (
//                             <Link
//                                 key={item.href}
//                                 href={item.href}
//                                 onClick={() => {
//                                     setActiveLink(item.href);
//                                     setIsOpen(false);
//                                 }}
//                                 className={`
//                   text-2xl font-medium transition-all duration-300 hover:scale-110
//                   ${activeLink === item.href
//                                         ? "bg-gradient-to-r from-blue-400 via-purple-500 to-pink-400 bg-clip-text text-transparent"
//                                         : "text-slate-200 hover:text-white"
//                                     }
//                 `}
//                             >
//                                 {item.name}
//                             </Link>
//                         ))}
//                     </div>
//                 </div>
//             </div>
//         </>
//     );
// }