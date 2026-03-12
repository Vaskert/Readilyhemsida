import { Microscope, Zap, Layers, FileText, CheckCircle2 } from "lucide-react";
import Link from "next/link";

export default function Technology() {
    return (
        <div className="flex flex-col w-full">
            {/* 1. PAGE HERO */}
            <section className="relative w-full py-24 md:py-32 flex items-center bg-brand-bg overflow-hidden border-b border-brand-border">
                {/* Background placeholder */}
                <div className="absolute inset-0 z-0 bg-brand-alt-bg flex items-center justify-center text-brand-body">
                    <div className="text-sm font-medium opacity-50">[PHOTO: lab equipment or microfluidic device]</div>
                </div>

                {/* Content */}
                <div className="container-readily relative z-10">
                    <div className="bg-white/90 p-8 md:p-12 rounded-xl border border-brand-border/50 shadow-soft-sm backdrop-blur-sm max-w-3xl mt-12 mb-12">
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-brand-dark leading-[1.1] mb-6">
                            Our Technology
                        </h1>
                        <p className="text-lg md:text-xl text-brand-body leading-relaxed">
                            Molecular diagnostics based on padlock probes and rolling-circle amplification (RCA)
                        </p>
                    </div>
                </div>
            </section>

            {/* 2. HOW IT WORKS */}
            <section className="w-full bg-brand-bg py-24">
                <div className="container-readily max-w-5xl">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-center">
                        {/* Text details */}
                        <div className="flex flex-col gap-6">
                            <h2 className="text-3xl font-bold tracking-tight text-brand-dark">
                                A Novel Molecular Method
                            </h2>
                            <p className="text-brand-body text-lg leading-relaxed">
                                Our technology is based on padlock probes and rolling-circle amplification (RCA) combined with a proprietary speed-enhancement solution.
                            </p>
                            <p className="text-brand-body text-lg leading-relaxed">
                                Applied in a microfluidic format for point-of-care use, or with standard lab equipment for higher throughput. Achieves high robustness and specificity without requiring instrumentation.
                            </p>
                        </div>

                        {/* Diagram placeholder */}
                        <div className="bg-brand-alt-bg border border-brand-border rounded-lg aspect-square flex flex-col items-center justify-center p-8 text-center shadow-soft-sm hover:shadow-soft-md transition-shadow">
                            <div className="text-brand-body font-medium flex flex-col items-center gap-4">
                                <FileText className="w-12 h-12 text-brand-primary opacity-50" />
                                <span>[DIAGRAM: padlock probe / RCA process illustration]</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 3. KEY ADVANTAGES */}
            <section className="w-full bg-brand-alt-bg py-24 border-y border-brand-border">
                <div className="container-readily">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                        <div className="bg-brand-bg p-8 rounded-lg border border-brand-border shadow-soft-sm flex flex-col items-center justify-center gap-4 transition-all hover:-translate-y-1 hover:shadow-soft-md">
                            <Zap className="w-10 h-10 text-brand-primary" />
                            <h3 className="text-xl font-bold text-brand-dark mt-2">No Instrumentation Required</h3>
                        </div>
                        <div className="bg-brand-bg p-8 rounded-lg border border-brand-border shadow-soft-sm flex flex-col items-center justify-center gap-4 transition-all hover:-translate-y-1 hover:shadow-soft-md">
                            <Microscope className="w-10 h-10 text-brand-primary" />
                            <h3 className="text-xl font-bold text-brand-dark mt-2">High Sensitivity and Specificity</h3>
                        </div>
                        <div className="bg-brand-bg p-8 rounded-lg border border-brand-border shadow-soft-sm flex flex-col items-center justify-center gap-4 transition-all hover:-translate-y-1 hover:shadow-soft-md">
                            <Layers className="w-10 h-10 text-brand-primary" />
                            <h3 className="text-xl font-bold text-brand-dark mt-2">Multiplex-Capable</h3>
                            <p className="text-brand-body text-sm">Multiple pathogens in one test</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* 4. RESEARCH & PUBLICATIONS */}
            <section id="research" className="w-full bg-brand-bg py-24 scroll-mt-20">
                <div className="container-readily max-w-4xl">
                    <div className="mb-12">
                        <h2 className="text-3xl font-bold tracking-tight text-brand-dark mb-4">Scientific Foundation</h2>
                        <p className="text-lg text-brand-body leading-relaxed max-w-3xl">
                            Our technology builds on peer-reviewed research published by Uppsala University. Below are key publications and patent information.
                        </p>
                    </div>

                    <div className="flex flex-col gap-6 mb-12">
                        <h3 className="text-xl font-bold text-brand-dark">Key Publications</h3>

                        {/* Publication 1 */}
                        <div className="p-6 rounded-lg bg-brand-alt-bg border border-brand-border flex flex-col gap-2">
                            <h4 className="text-lg font-semibold text-brand-dark">[PLACEHOLDER: Publication Title 1]</h4>
                            <p className="text-sm text-brand-body">[Authors: A. Smith, B. Doe, et al.]</p>
                            <div className="flex items-center gap-2 mt-2 text-sm">
                                <span className="font-medium text-brand-primary">[Journal Name]</span>
                                <span className="text-brand-body">•</span>
                                <span className="text-brand-body">[Year]</span>
                            </div>
                            <a href="#" className="text-brand-accent hover:underline text-sm font-medium mt-1 inline-flex w-fit">Read Publication</a>
                        </div>

                        {/* Publication 2 */}
                        <div className="p-6 rounded-lg bg-brand-alt-bg border border-brand-border flex flex-col gap-2">
                            <h4 className="text-lg font-semibold text-brand-dark">[PLACEHOLDER: Publication Title 2]</h4>
                            <p className="text-sm text-brand-body">[Authors: C. Johnson, D. Lee, et al.]</p>
                            <div className="flex items-center gap-2 mt-2 text-sm">
                                <span className="font-medium text-brand-primary">[Journal Name]</span>
                                <span className="text-brand-body">•</span>
                                <span className="text-brand-body">[Year]</span>
                            </div>
                            <a href="#" className="text-brand-accent hover:underline text-sm font-medium mt-1 inline-flex w-fit">Read Publication</a>
                        </div>
                    </div>

                    <div className="flex flex-col gap-6">
                        <h3 className="text-xl font-bold text-brand-dark">Patent Information</h3>
                        <div className="p-6 rounded-lg bg-brand-bg border-2 border-brand-primary/20 shadow-soft-sm flex flex-col gap-2">
                            <h4 className="text-lg font-bold text-brand-primary">[PLACEHOLDER: Patent Title]</h4>
                            <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 mt-1">
                                <span className="text-sm font-semibold text-brand-dark">Patent No: <span className="font-normal text-brand-body">[Number]</span></span>
                                <span className="hidden sm:inline text-brand-border">|</span>
                                <span className="text-sm font-semibold text-brand-dark">Status: <span className="font-normal text-brand-body">[Status]</span></span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 5. ASSAY FORMATS */}
            <section className="w-full bg-brand-alt-bg py-24 border-t border-brand-border">
                <div className="container-readily">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold tracking-tight text-brand-dark">Two Assay Formats, One Platform</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
                        {/* Point of care format */}
                        <div className="bg-brand-bg rounded-xl overflow-hidden shadow-soft-sm border border-brand-border flex flex-col h-full">
                            <div className="aspect-video bg-gray-100 flex items-center justify-center border-b border-brand-border text-brand-body text-sm font-medium">
                                [PHOTO: Point-of-Care format placeholder]
                            </div>
                            <div className="p-8 flex flex-col gap-6 flex-grow">
                                <h3 className="text-2xl font-bold text-brand-dark">Point-of-Care Format</h3>
                                <ul className="flex flex-col gap-4 text-brand-body">
                                    <li className="flex items-start gap-3">
                                        <CheckCircle2 className="w-5 h-5 text-brand-accent shrink-0 mt-0.5" />
                                        <span>Designed for immediate bedside or clinic use</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <CheckCircle2 className="w-5 h-5 text-brand-accent shrink-0 mt-0.5" />
                                        <span>No instrumentation required</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <CheckCircle2 className="w-5 h-5 text-brand-accent shrink-0 mt-0.5" />
                                        <span>Results available within 15-30 minutes</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <CheckCircle2 className="w-5 h-5 text-brand-accent shrink-0 mt-0.5" />
                                        <span>Intuitive YES/NO visual readout</span>
                                    </li>
                                </ul>
                            </div>
                        </div>

                        {/* Lab format */}
                        <div className="bg-brand-bg rounded-xl overflow-hidden shadow-soft-sm border border-brand-border flex flex-col h-full">
                            <div className="aspect-video bg-gray-100 flex items-center justify-center border-b border-brand-border text-brand-body text-sm font-medium">
                                [PHOTO: Laboratory/High-throughput format placeholder]
                            </div>
                            <div className="p-8 flex flex-col gap-6 flex-grow">
                                <h3 className="text-2xl font-bold text-brand-dark">Laboratory Format</h3>
                                <ul className="flex flex-col gap-4 text-brand-body">
                                    <li className="flex items-start gap-3">
                                        <CheckCircle2 className="w-5 h-5 text-brand-accent shrink-0 mt-0.5" />
                                        <span>High-throughput testing</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <CheckCircle2 className="w-5 h-5 text-brand-accent shrink-0 mt-0.5" />
                                        <span>Compatible with standard laboratory equipment</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <CheckCircle2 className="w-5 h-5 text-brand-accent shrink-0 mt-0.5" />
                                        <span>Easily adapted into existing clinical workflows</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <CheckCircle2 className="w-5 h-5 text-brand-accent shrink-0 mt-0.5" />
                                        <span>Scalable architecture for processing many samples simultaneously</span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
