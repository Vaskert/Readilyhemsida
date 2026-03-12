import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function News() {
    return (
        <div className="flex flex-col w-full">
            {/* 1. PAGE HERO */}
            <section className="w-full py-24 border-b border-brand-border bg-brand-bg">
                <div className="container-readily max-w-4xl text-center flex flex-col items-center">
                    <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-brand-dark mb-6">News</h1>
                    <p className="text-lg text-brand-body leading-relaxed max-w-2xl">
                        Updates from Readily Diagnostics — research milestones, partnerships and company news
                    </p>
                </div>
            </section>

            {/* 2. FILTER BAR */}
            <section className="w-full bg-brand-bg py-8 border-b border-brand-border sticky top-20 z-40">
                <div className="container-readily flex flex-wrap gap-3 justify-center md:justify-start">
                    <button className="px-4 py-1.5 rounded-full text-sm font-medium bg-brand-primary text-white transition-colors">All</button>
                    <button className="px-4 py-1.5 rounded-full text-sm font-medium bg-brand-section-bg text-brand-body border border-brand-border hover:border-brand-primary hover:text-brand-primary transition-colors">Research</button>
                    <button className="px-4 py-1.5 rounded-full text-sm font-medium bg-brand-section-bg text-brand-body border border-brand-border hover:border-brand-primary hover:text-brand-primary transition-colors">Company</button>
                    <button className="px-4 py-1.5 rounded-full text-sm font-medium bg-brand-section-bg text-brand-body border border-brand-border hover:border-brand-primary hover:text-brand-primary transition-colors">Partnership</button>
                    <button className="px-4 py-1.5 rounded-full text-sm font-medium bg-brand-section-bg text-brand-body border border-brand-border hover:border-brand-primary hover:text-brand-primary transition-colors">Media</button>
                </div>
            </section>

            {/* 3. NEWS GRID */}
            <section className="w-full py-16 bg-brand-bg">
                <div className="container-readily">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 gap-y-12">

                        {/* ARTICLE 1 */}
                        <div className="flex flex-col gap-4 group">
                            <Link href="/news/clinical-validation" className="aspect-video bg-brand-section-bg border border-brand-border rounded-lg overflow-hidden flex items-center justify-center text-sm text-brand-body font-medium transition-all group-hover:border-brand-accent group-hover:shadow-soft-sm">
                                [PHOTO/IMAGE placeholder — 16:9 ratio]
                            </Link>
                            <div className="flex flex-col gap-3 items-start flex-grow">
                                <div className="flex items-center gap-3">
                                    <span className="inline-block px-3 py-1 bg-brand-primary/10 border border-brand-primary/20 text-brand-primary text-[11px] font-bold rounded-full">Research</span>
                                    <span className="text-xs text-brand-body font-medium">March 10, 2026</span>
                                </div>
                                <h2 className="text-xl font-bold text-brand-dark leading-snug group-hover:text-brand-primary transition-colors">
                                    <Link href="/news/clinical-validation">Readily's RCA Technology Achieves Clinical Validation Milestone</Link>
                                </h2>
                                <p className="text-sm text-brand-body line-clamp-3">
                                    A comprehensive multicenter study confirms the exceptional sensitivity and ease of use in diverse point-of-care environments, cementing RCA as a transformative tool in infectious disease diagnostics.
                                </p>
                                <Link href="/news/clinical-validation" className="text-brand-primary text-sm font-bold flex items-center gap-1 mt-auto hover:underline">
                                    Read more <ArrowRight className="w-4 h-4" />
                                </Link>
                            </div>
                        </div>

                        {/* ARTICLE 2 */}
                        <div className="flex flex-col gap-4 group">
                            <Link href="/news/seed-funding" className="aspect-video bg-brand-section-bg border border-brand-border rounded-lg overflow-hidden flex items-center justify-center text-sm text-brand-body font-medium transition-all group-hover:border-brand-accent group-hover:shadow-soft-sm">
                                [PHOTO/IMAGE placeholder — 16:9 ratio]
                            </Link>
                            <div className="flex flex-col gap-3 items-start flex-grow">
                                <div className="flex items-center gap-3">
                                    <span className="inline-block px-3 py-1 bg-brand-accent/10 border border-brand-accent/20 text-brand-accent text-[11px] font-bold rounded-full">Company</span>
                                    <span className="text-xs text-brand-body font-medium">February 24, 2026</span>
                                </div>
                                <h2 className="text-xl font-bold text-brand-dark leading-snug group-hover:text-brand-primary transition-colors">
                                    <Link href="/news/seed-funding">Readily Diagnostics Secures Seed Funding</Link>
                                </h2>
                                <p className="text-sm text-brand-body line-clamp-3">
                                    With strong backing from leading Nordic life science investors, Readily Diagnostics is poised to accelerate manufacturing output and embark on widespread commercial deployment.
                                </p>
                                <Link href="/news/seed-funding" className="text-brand-primary text-sm font-bold flex items-center gap-1 mt-auto hover:underline">
                                    Read more <ArrowRight className="w-4 h-4" />
                                </Link>
                            </div>
                        </div>

                        {/* ARTICLE 3 */}
                        <div className="flex flex-col gap-4 group">
                            <Link href="/news/uppsala-partnership" className="aspect-video bg-brand-section-bg border border-brand-border rounded-lg overflow-hidden flex items-center justify-center text-sm text-brand-body font-medium transition-all group-hover:border-brand-accent group-hover:shadow-soft-sm">
                                [PHOTO/IMAGE placeholder — 16:9 ratio]
                            </Link>
                            <div className="flex flex-col gap-3 items-start flex-grow">
                                <div className="flex items-center gap-3">
                                    <span className="inline-block px-3 py-1 bg-[#5E1B6E]/10 border border-[#5E1B6E]/20 text-[#5E1B6E] text-[11px] font-bold rounded-full">Partnership</span>
                                    <span className="text-xs text-brand-body font-medium">January 15, 2026</span>
                                </div>
                                <h2 className="text-xl font-bold text-brand-dark leading-snug group-hover:text-brand-primary transition-colors">
                                    <Link href="/news/uppsala-partnership">New Collaboration with Uppsala University Hospital</Link>
                                </h2>
                                <p className="text-sm text-brand-body line-clamp-3">
                                    Bringing cutting-edge padlock probe technologies from bench to bedside, aiming to systematically reduce waiting times for infectious disease results in critical care units.
                                </p>
                                <Link href="/news/uppsala-partnership" className="text-brand-primary text-sm font-bold flex items-center gap-1 mt-auto hover:underline">
                                    Read more <ArrowRight className="w-4 h-4" />
                                </Link>
                            </div>
                        </div>

                        {/* ARTICLE 4 */}
                        <div className="flex flex-col gap-4 group">
                            <Link href="/news/published-study" className="aspect-video bg-brand-section-bg border border-brand-border rounded-lg overflow-hidden flex items-center justify-center text-sm text-brand-body font-medium transition-all group-hover:border-brand-accent group-hover:shadow-soft-sm">
                                [PHOTO/IMAGE placeholder — 16:9 ratio]
                            </Link>
                            <div className="flex flex-col gap-3 items-start flex-grow">
                                <div className="flex items-center gap-3">
                                    <span className="inline-block px-3 py-1 bg-brand-primary/10 border border-brand-primary/20 text-brand-primary text-[11px] font-bold rounded-full">Research</span>
                                    <span className="text-xs text-brand-body font-medium">December 05, 2025</span>
                                </div>
                                <h2 className="text-xl font-bold text-brand-dark leading-snug group-hover:text-brand-primary transition-colors">
                                    <Link href="/news/published-study">Published Study Confirms High Specificity of Padlock Probe Method</Link>
                                </h2>
                                <p className="text-sm text-brand-body line-clamp-3">
                                    Peer-reviewed results highlight that our padlock probe design effectively bypasses standard constraints, offering near-absolute pathogen specificity without extensive sample prep.
                                </p>
                                <Link href="/news/published-study" className="text-brand-primary text-sm font-bold flex items-center gap-1 mt-auto hover:underline">
                                    Read more <ArrowRight className="w-4 h-4" />
                                </Link>
                            </div>
                        </div>

                        {/* ARTICLE 5 */}
                        <div className="flex flex-col gap-4 group">
                            <Link href="/news/nordic-biotech-report" className="aspect-video bg-brand-section-bg border border-brand-border rounded-lg overflow-hidden flex items-center justify-center text-sm text-brand-body font-medium transition-all group-hover:border-brand-accent group-hover:shadow-soft-sm">
                                [PHOTO/IMAGE placeholder — 16:9 ratio]
                            </Link>
                            <div className="flex flex-col gap-3 items-start flex-grow">
                                <div className="flex items-center gap-3">
                                    <span className="inline-block px-3 py-1 bg-blue-500/10 border border-blue-500/20 text-blue-600 text-[11px] font-bold rounded-full">Media</span>
                                    <span className="text-xs text-brand-body font-medium">November 22, 2025</span>
                                </div>
                                <h2 className="text-xl font-bold text-brand-dark leading-snug group-hover:text-brand-primary transition-colors">
                                    <Link href="/news/nordic-biotech-report">Readily Featured in Nordic Biotech Report 2025</Link>
                                </h2>
                                <p className="text-sm text-brand-body line-clamp-3">
                                    Readily Diagnostics has been recognized as one of the most promising emerging biotech companies in the Nordic region, cited for impactful innovation in the diagnostics sector.
                                </p>
                                <Link href="/news/nordic-biotech-report" className="text-brand-primary text-sm font-bold flex items-center gap-1 mt-auto hover:underline">
                                    Read more <ArrowRight className="w-4 h-4" />
                                </Link>
                            </div>
                        </div>

                        {/* ARTICLE 6 */}
                        <div className="flex flex-col gap-4 group">
                            <Link href="/news/team-expansion" className="aspect-video bg-brand-section-bg border border-brand-border rounded-lg overflow-hidden flex items-center justify-center text-sm text-brand-body font-medium transition-all group-hover:border-brand-accent group-hover:shadow-soft-sm">
                                [PHOTO/IMAGE placeholder — 16:9 ratio]
                            </Link>
                            <div className="flex flex-col gap-3 items-start flex-grow">
                                <div className="flex items-center gap-3">
                                    <span className="inline-block px-3 py-1 bg-brand-accent/10 border border-brand-accent/20 text-brand-accent text-[11px] font-bold rounded-full">Company</span>
                                    <span className="text-xs text-brand-body font-medium">October 14, 2025</span>
                                </div>
                                <h2 className="text-xl font-bold text-brand-dark leading-snug group-hover:text-brand-primary transition-colors">
                                    <Link href="/news/team-expansion">Readily Expands Team with Key Scientific Hires</Link>
                                </h2>
                                <p className="text-sm text-brand-body line-clamp-3">
                                    To meet the demands of our growing development pipeline, we are excited to welcome leading figures in microfluidics and molecular biology to the Readily team.
                                </p>
                                <Link href="/news/team-expansion" className="text-brand-primary text-sm font-bold flex items-center gap-1 mt-auto hover:underline">
                                    Read more <ArrowRight className="w-4 h-4" />
                                </Link>
                            </div>
                        </div>

                    </div>
                </div>
            </section>
        </div>
    );
}
