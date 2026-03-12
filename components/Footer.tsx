import Link from "next/link";
import { Linkedin, Mail, MapPin } from "lucide-react";

export default function Footer() {
    return (
        <footer className="w-full bg-brand-alt-bg py-12 mt-auto">
            <div className="container-readily grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Company Info */}
                <div className="flex flex-col gap-4">
                    <span className="text-xl font-bold text-white tracking-tight">Readily Diagnostics</span>
                    <p className="text-white/80 text-sm max-w-xs">
                        Rapid, affordable diagnostics for infectious disease based on advanced Uppsala University technology.
                    </p>
                </div>

                {/* Contact Info */}
                <div className="flex flex-col gap-4">
                    <h3 className="text-white font-semibold">Contact</h3>
                    <div className="flex items-start gap-3 text-white/80 text-sm">
                        <MapPin className="w-5 h-5 text-white mt-0.5 shrink-0" />
                        <span>Husargatan 3<br />BMC D7:5<br />Uppsala, Sweden</span>
                    </div>
                    <div className="flex items-center gap-3 text-white/80 text-sm">
                        <Mail className="w-5 h-5 text-white shrink-0" />
                        <a href="mailto:info@readily.se" className="hover:text-white transition-colors">info@readily.se</a>
                    </div>
                </div>

                {/* Links */}
                <div className="flex flex-col gap-4">
                    <h3 className="text-white font-semibold">Connect &amp; Legal</h3>
                    <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-white/80 text-sm hover:text-white transition-colors">
                        <Linkedin className="w-5 h-5" />
                        <span>LinkedIn</span>
                    </a>
                    <Link href="/news" className="text-white/80 text-sm hover:text-white transition-colors">
                        News
                    </Link>
                    <Link href="/privacy" className="text-white/80 text-sm hover:text-white transition-colors">
                        Privacy Policy
                    </Link>
                    <Link href="/accessibility" className="text-white/80 text-sm hover:text-white transition-colors">
                        Accessibility Statement
                    </Link>
                </div>
            </div>
        </footer>
    );
}
