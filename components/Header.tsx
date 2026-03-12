import Link from "next/link";

export default function Header() {
    return (
        <header className="w-full border-b border-brand-border bg-brand-bg sticky top-0 z-50">
            <div className="container-readily flex h-20 items-center justify-between">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2 text-brand-primary">
                    <span className="text-2xl font-bold tracking-tight">Readily Diagnostics</span>
                </Link>

                {/* Navigation */}
                <nav className="hidden md:flex items-center gap-8">
                    <Link href="/technology" className="text-brand-body hover:text-brand-accent transition-colors font-medium">
                        Technology
                    </Link>
                    <Link href="/about" className="text-brand-body hover:text-brand-accent transition-colors font-medium">
                        About
                    </Link>
                    <Link href="/news" className="text-brand-body hover:text-brand-accent transition-colors font-medium">
                        News
                    </Link>
                    <Link href="/contact" className="text-brand-body hover:text-brand-accent transition-colors font-medium">
                        Contact
                    </Link>
                </nav>
            </div>
        </header>
    );
}
