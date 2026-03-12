import { ShieldCheck, HeartPulse, Globe2 } from "lucide-react";

export default function About() {
    return (
        <div className="flex flex-col w-full">
            {/* 1. PAGE HERO */}
            <section className="relative w-full py-24 md:py-32 flex items-center bg-brand-bg overflow-hidden border-b border-brand-border">
                {/* Background placeholder */}
                <div className="absolute inset-0 z-0 bg-brand-alt-bg flex items-center justify-center text-brand-body">
                    <div className="text-sm font-medium opacity-50">[PHOTO: team photo or lab setting]</div>
                </div>

                {/* Content */}
                <div className="container-readily relative z-10">
                    <div className="bg-white/90 p-8 md:p-12 rounded-xl border border-brand-border/50 shadow-soft-sm backdrop-blur-sm max-w-3xl mt-12 mb-12">
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-brand-dark leading-[1.1] mb-6">
                            About Readily
                        </h1>
                        <p className="text-lg md:text-xl text-brand-body leading-relaxed">
                            A spin-out from Uppsala University, bringing breakthrough diagnostics technology to the world
                        </p>
                    </div>
                </div>
            </section>

            {/* 2. OUR STORY */}
            <section className="w-full bg-brand-bg py-24">
                <div className="container-readily max-w-5xl">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-center">
                        <div className="flex flex-col gap-6">
                            <h2 className="text-3xl font-bold tracking-tight text-brand-dark">
                                Our Story
                            </h2>
                            <p className="text-brand-body text-lg leading-relaxed">
                                Readily Diagnostics was founded on an invention by Dr Liza Löf, developed in the laboratory of Professor Ulf Landegren at Uppsala University.
                            </p>
                            <p className="text-brand-body text-lg leading-relaxed">
                                Our platform combines padlock probe-based detection with a proprietary amplification method, enabling fast, affordable and reliable diagnostics.
                            </p>
                        </div>
                        <div className="bg-brand-alt-bg border border-brand-border rounded-lg aspect-square flex flex-col items-center justify-center p-8 text-center shadow-soft-sm">
                            <div className="text-brand-body text-sm font-medium">
                                [PHOTO: Uppsala University / lab]
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 3. MANAGEMENT TEAM */}
            <section id="team" className="w-full bg-brand-alt-bg py-24 border-y border-brand-border scroll-mt-20">
                <div className="container-readily">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold tracking-tight text-brand-dark">Our Team</h2>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
                        {[1, 2, 3, 4, 5].map((i) => (
                            <div key={i} className="flex flex-col items-center text-center gap-4">
                                <div className="w-32 h-32 rounded-full bg-brand-bg border border-brand-border shadow-soft-sm flex items-center justify-center overflow-hidden shrink-0">
                                    <span className="text-xs text-brand-body font-medium">[PHOTO: name]</span>
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-brand-dark">[Team Member Name]</h3>
                                    <p className="text-brand-accent text-sm font-medium mb-2">[Title]</p>
                                    <p className="text-brand-body text-sm leading-relaxed">[Short bio: Brief description of their expertise.]</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 4. BOARD OF DIRECTORS */}
            <section className="w-full bg-brand-bg py-24">
                <div className="container-readily max-w-5xl">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold tracking-tight text-brand-dark">Board of Directors</h2>
                    </div>

                    <div className="flex flex-col items-center gap-12">
                        <div className="w-full max-w-3xl aspect-video bg-brand-alt-bg border border-brand-border rounded-lg flex items-center justify-center text-brand-body text-sm font-medium shadow-soft-sm">
                            [PHOTO: board]
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10 w-full">
                            {[1, 2, 3, 4, 5].map((i) => (
                                <div key={i} className="flex flex-col gap-2">
                                    <h3 className="text-base font-bold text-brand-dark">[Board Member Name]</h3>
                                    <p className="text-brand-accent text-sm font-medium">[Title/Affiliation]</p>
                                    <p className="text-brand-body text-sm leading-relaxed">
                                        [1–2 sentence bio: Placeholder describing board member's industry experience.]
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* 5. OUR VALUES */}
            <section id="values" className="w-full bg-brand-alt-bg py-24 border-t border-brand-border scroll-mt-20">
                <div className="container-readily">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold tracking-tight text-brand-dark">Our Values & Purpose</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {/* Value 1 */}
                        <div className="bg-brand-bg p-8 rounded-lg border border-brand-border shadow-soft-sm flex flex-col items-center text-center gap-4 transition-all hover:shadow-soft-md">
                            <ShieldCheck className="w-10 h-10 text-brand-primary" />
                            <h3 className="text-xl font-bold text-brand-dark">Scientific Integrity</h3>
                            <p className="text-brand-body leading-relaxed">
                                Our work is grounded in peer-reviewed science and transparent research.
                            </p>
                        </div>

                        {/* Value 2 */}
                        <div className="bg-brand-bg p-8 rounded-lg border border-brand-border shadow-soft-sm flex flex-col items-center text-center gap-4 transition-all hover:shadow-soft-md">
                            <Globe2 className="w-10 h-10 text-brand-primary" />
                            <h3 className="text-xl font-bold text-brand-dark">Accessibility</h3>
                            <p className="text-brand-body leading-relaxed">
                                We believe diagnostics should reach everyone — regardless of geography or resources.
                            </p>
                        </div>

                        {/* Value 3 */}
                        <div className="bg-brand-bg p-8 rounded-lg border border-brand-border shadow-soft-sm flex flex-col items-center text-center gap-4 transition-all hover:shadow-soft-md">
                            <HeartPulse className="w-10 h-10 text-brand-primary" />
                            <h3 className="text-xl font-bold text-brand-dark">Impact-driven Innovation</h3>
                            <p className="text-brand-body leading-relaxed">
                                Every product decision is guided by its potential to improve patient outcomes.
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
