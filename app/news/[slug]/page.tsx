import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function ArticleTemplate() {
    return (
        <div className="flex flex-col w-full bg-brand-bg relative pb-24">
            {/* Back Link Header */}
            <div className="w-full border-b border-brand-border sticky top-20 z-40 bg-white/95 backdrop-blur-sm">
                <div className="container-readily py-4 flex items-center">
                    <Link href="/news" className="text-sm font-semibold text-brand-body hover:text-brand-accent flex items-center gap-2 transition-colors">
                        <ArrowLeft className="w-4 h-4" /> All News
                    </Link>
                </div>
            </div>

            {/* Hero Image */}
            <div className="container-readily py-8">
                <div className="w-full aspect-video md:aspect-[21/9] bg-brand-alt-bg border border-brand-border rounded-xl flex items-center justify-center text-brand-body text-sm font-medium shadow-soft-sm">
                    [PHOTO placeholder, full width max 1100px]
                </div>
            </div>

            {/* Article Content */}
            <article className="w-full">
                <div className="w-full max-w-[720px] mx-auto px-6">
                    <div className="flex flex-col gap-6 w-full pt-4 pb-12">
                        <div className="flex items-center gap-3">
                            <span className="inline-block px-3 py-1 bg-brand-primary/10 border border-brand-primary/20 text-brand-primary text-xs font-bold rounded-full">Research</span>
                            <span className="text-sm text-brand-body font-medium">March 10, 2026</span>
                        </div>

                        <h1 className="text-3xl md:text-4xl lg:text-[40px] font-bold text-brand-dark leading-[1.2] tracking-tight">
                            Readily's RCA Technology Achieves Clinical Validation Milestone
                        </h1>

                        <div className="flex items-center gap-2 text-brand-body text-sm font-medium pb-8 border-b border-brand-border">
                            By <span className="text-brand-dark">Readily Press Team</span>, Company Communications
                        </div>

                        <div className="prose prose-neutral prose-lg max-w-none text-brand-body marker:text-brand-accent prose-headings:text-brand-dark prose-a:text-brand-accent hover:prose-a:text-brand-accent-hover">
                            <p className="lead text-xl text-brand-dark font-medium pb-2">
                                A comprehensive multicenter study confirms the exceptional sensitivity and ease of use in diverse point-of-care environments, cementing RCA as a transformative tool in infectious disease diagnostics.
                            </p>

                            <p>
                                [Body text placement. This section should hold the main narrative of the news piece, clearly discussing the implications of the clinical trials.]
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                            </p>

                            <h2>Pioneering the Future of Diagnostics</h2>

                            <p>
                                Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                            </p>

                            <ul>
                                <li>High sensitivity ensuring reliable accuracy</li>
                                <li>Isothermal processes completely bypassing PCR restrictions</li>
                                <li>Rapid readouts tailored for front-line deployment</li>
                            </ul>

                            <p>
                                Our vision remains resolute on driving technological shifts from legacy lab limitations towards accessible, fast, and remarkably robust bedside or clinical responses.
                            </p>
                        </div>
                    </div>
                </div>
            </article>

            {/* Related News */}
            <section className="w-full max-w-[720px] mx-auto px-6 pt-16 border-t border-brand-border">
                <h3 className="text-2xl font-bold text-brand-dark mb-8">Related News</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-brand-alt-bg p-6 rounded-[8px] border border-brand-border flex flex-col gap-3 shadow-soft-sm hover:border-brand-accent transition-colors">
                        <span className="inline-block px-2 py-1 bg-brand-accent/10 border border-brand-accent/20 text-brand-accent text-[10px] font-bold rounded-full w-fit">Company</span>
                        <h4 className="text-base font-bold text-brand-dark leading-snug">
                            <Link href="/news/seed-funding" className="hover:text-brand-accent">Readily Diagnostics Secures Seed Funding</Link>
                        </h4>
                        <p className="text-sm text-brand-body line-clamp-2 mt-auto">New round of investment will aggressively expand production capabilities.</p>
                    </div>

                    <div className="bg-brand-alt-bg p-6 rounded-[8px] border border-brand-border flex flex-col gap-3 shadow-soft-sm hover:border-brand-accent transition-colors">
                        <span className="inline-block px-2 py-1 bg-[#4A4A6A]/10 border border-[#4A4A6A]/20 text-[#4A4A6A] text-[10px] font-bold rounded-full w-fit">Partnership</span>
                        <h4 className="text-base font-bold text-brand-dark leading-snug">
                            <Link href="/news/uppsala-partnership" className="hover:text-brand-accent">New Collaboration with Uppsala University</Link>
                        </h4>
                        <p className="text-sm text-brand-body line-clamp-2 mt-auto">Bringing next-generation point-of-care diagnostics to patient bedsides.</p>
                    </div>
                </div>
            </section>

        </div>
    );
}
