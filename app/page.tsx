import { Button } from "@/components/ui/button";
import Link from "next/link";
import { CheckCircle2, Zap, Coins, Layers } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      {/* 2. HERO SECTION */}
      <section className="relative w-full py-24 md:py-32 flex items-center bg-brand-bg overflow-hidden">
        {/* Background placeholder */}
        <div className="absolute inset-0 z-0 bg-brand-section-bg flex items-center justify-center text-brand-body">
          <div className="text-sm font-medium opacity-50">[PHOTO: lab/team hero image]</div>
        </div>

        {/* Content */}
        <div className="container-readily relative z-10 flex flex-col items-start gap-6 bg-white/90 p-8 md:p-12 rounded-xl border border-brand-border/50 shadow-soft-sm backdrop-blur-sm max-w-3xl mt-12 mb-12">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-brand-dark leading-[1.1]">
            Making Diagnostics Readily Available
          </h1>
          <p className="text-lg md:text-xl text-brand-body max-w-xl leading-relaxed">
            Rapid, sensitive and affordable diagnostics of infectious disease
          </p>
          <div className="mt-4">
            {/* Coral primary button – matches Readily.se CTA style */}
            <Button asChild className="bg-brand-primary hover:bg-brand-primary/90 text-white text-base px-8 py-6 rounded-[6px] shadow-soft-sm transition-all">
              <Link href="/technology">
                Our Technology
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* 3. OUR SOLUTION – white background */}
      <section className="w-full bg-brand-bg py-24 border-y border-brand-border">
        <div className="container-readily">
          <h2 className="text-3xl font-bold tracking-tight text-brand-dark mb-12 text-center">Our Solution</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Card 1 */}
            <div className="bg-brand-section-bg p-6 rounded-lg border border-brand-border flex flex-col gap-4 shadow-soft-sm transition-all hover:shadow-soft-md">
              <CheckCircle2 className="w-8 h-8 text-brand-accent" />
              <h3 className="text-lg font-bold text-brand-dark">Reliable</h3>
              <p className="text-brand-body text-sm leading-relaxed">
                Easy to use when and where needed. Accurate YES/NO results about ongoing infections.
              </p>
            </div>
            {/* Card 2 */}
            <div className="bg-brand-section-bg p-6 rounded-lg border border-brand-border flex flex-col gap-4 shadow-soft-sm transition-all hover:shadow-soft-md">
              <Zap className="w-8 h-8 text-brand-accent" />
              <h3 className="text-lg font-bold text-brand-dark">Fast</h3>
              <p className="text-brand-body text-sm leading-relaxed">
                From sample to results in just 15–30 minutes.
              </p>
            </div>
            {/* Card 3 */}
            <div className="bg-brand-section-bg p-6 rounded-lg border border-brand-border flex flex-col gap-4 shadow-soft-sm transition-all hover:shadow-soft-md">
              <Coins className="w-8 h-8 text-brand-accent" />
              <h3 className="text-lg font-bold text-brand-dark">Affordable</h3>
              <p className="text-brand-body text-sm leading-relaxed">
                No instrumentation needed. Available as point-of-care and lab-format assays.
              </p>
            </div>
            {/* Card 4 */}
            <div className="bg-brand-section-bg p-6 rounded-lg border border-brand-border flex flex-col gap-4 shadow-soft-sm transition-all hover:shadow-soft-md">
              <Layers className="w-8 h-8 text-brand-accent" />
              <h3 className="text-lg font-bold text-brand-dark">Scalable</h3>
              <p className="text-brand-body text-sm leading-relaxed">
                Padlock probe basis enables multiplex analyses easily adapted to new target variants.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. OUR MISSION – vit bakgrund */}
      <section className="w-full bg-brand-bg py-24">
        <div className="container-readily">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-brand-dark mb-6">Making Advanced Diagnostics Accessible for Everyone</h2>
            <p className="text-lg text-brand-body leading-relaxed">
              Spun out from Uppsala University, Readily Diagnostics is built on decades of pioneering research into padlock probes and Rolling-Circle Amplification (RCA) by Prof. Ulf Landegren's group.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {/* A. Science-driven Origins */}
            <div className="flex flex-col gap-5 items-start">
              <h3 className="text-xl font-bold text-brand-dark border-b-2 border-brand-primary pb-2 w-full">Science-driven Origins</h3>
              <p className="text-brand-body text-sm leading-relaxed flex-grow">
                An invention by Dr Liza Löf enables seamless combination of padlock probe-based detection with signal amplification in the same reaction. Implemented in a microfluidic device for a 30-minute reaction at point of care.
              </p>
              <Button asChild className="bg-transparent border border-brand-primary text-brand-primary hover:bg-brand-primary hover:text-white px-4 py-2 mt-auto transition-all">
                <Link href="/technology#research">
                  Learn more about our technology
                </Link>
              </Button>
            </div>

            {/* B. A Team of Researchers */}
            <div className="flex flex-col gap-5 items-start">
              <h3 className="text-xl font-bold text-brand-dark border-b-2 border-brand-primary pb-2 w-full">A Team of Researchers</h3>
              <p className="text-brand-body text-sm leading-relaxed flex-grow">
                Our team combines deep academic expertise with industrial experience. Scientists, engineers and innovators committed to improving global health.
              </p>
              <Button asChild className="bg-transparent border border-brand-primary text-brand-primary hover:bg-brand-primary hover:text-white px-4 py-2 mt-auto transition-all">
                <Link href="/about#team">
                  Meet our team
                </Link>
              </Button>
            </div>

            {/* C. Our Values & Purpose */}
            <div className="flex flex-col gap-5 items-start">
              <h3 className="text-xl font-bold text-brand-dark border-b-2 border-brand-primary pb-2 w-full">Our Values & Purpose</h3>
              <p className="text-brand-body text-sm leading-relaxed flex-grow">
                Diagnostics should be rapid, accessible and reliable for everyone. Guided by scientific integrity and a commitment to improving patient care worldwide.
              </p>
              <Button asChild className="bg-transparent border border-brand-primary text-brand-primary hover:bg-brand-primary hover:text-white px-4 py-2 mt-auto transition-all">
                <Link href="/about#values">
                  About us
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 5. LEADERSHIP QUOTES – ljus section-bg */}
      <section className="w-full bg-brand-section-bg py-24 border-y border-brand-border">
        <div className="container-readily">
          <h2 className="text-3xl font-bold tracking-tight text-brand-dark mb-12 text-center">Our Leadership</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Quote 1 */}
            <div className="bg-brand-bg p-8 rounded-lg border border-brand-border shadow-soft-sm flex flex-col gap-6 relative">
              <div className="text-brand-primary/20 absolute top-4 left-6 text-6xl font-serif">"</div>
              <p className="text-brand-body leading-relaxed relative z-10 italic">
                "[PLACEHOLDER: CEO statement / quote about the vision and future of diagnostics at Readily]"
              </p>
              <div className="flex items-center gap-4 mt-auto relative z-10">
                <div className="w-12 h-12 rounded-full bg-brand-section-bg border border-brand-border flex items-center justify-center text-xs text-brand-body overflow-hidden shrink-0">
                  [IMG]
                </div>
                <div>
                  <div className="font-bold text-brand-dark">[PLACEHOLDER: CEO Name]</div>
                  <div className="text-sm text-brand-accent">CEO</div>
                </div>
              </div>
            </div>

            {/* Quote 2 */}
            <div className="bg-brand-bg p-8 rounded-lg border border-brand-border shadow-soft-sm flex flex-col gap-6 relative">
              <div className="text-brand-primary/20 absolute top-4 left-6 text-6xl font-serif">"</div>
              <p className="text-brand-body leading-relaxed relative z-10 italic">
                "[PLACEHOLDER: Investor/board statement / quote about technology potential and impact]"
              </p>
              <div className="flex items-center gap-4 mt-auto relative z-10">
                <div className="w-12 h-12 rounded-full bg-brand-section-bg border border-brand-border flex items-center justify-center text-xs text-brand-body overflow-hidden shrink-0">
                  [IMG]
                </div>
                <div>
                  <div className="font-bold text-brand-dark">[PLACEHOLDER: Investor Name]</div>
                  <div className="text-sm text-brand-accent">[Organization]</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. OUR PARTNERS – vit bakgrund */}
      <section className="w-full bg-brand-bg py-24">
        <div className="container-readily text-center">
          <h2 className="text-2xl font-bold tracking-tight text-brand-dark mb-10">Our Partners</h2>

          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12 opacity-70 grayscale hover:grayscale-0 transition-all duration-500">
            <div className="w-32 h-16 bg-brand-section-bg border border-brand-border rounded flex items-center justify-center text-xs text-brand-body font-medium">
              [LOGO: Partner 1]
            </div>
            <div className="w-32 h-16 bg-brand-section-bg border border-brand-border rounded flex items-center justify-center text-xs text-brand-body font-medium">
              [LOGO: Partner 2]
            </div>
            <div className="w-32 h-16 bg-brand-section-bg border border-brand-border rounded flex items-center justify-center text-xs text-brand-body font-medium">
              [LOGO: Partner 3]
            </div>
            <div className="w-32 h-16 bg-brand-section-bg border border-brand-border rounded flex items-center justify-center text-xs text-brand-body font-medium">
              [LOGO: Partner 4]
            </div>
            <div className="w-32 h-16 bg-brand-section-bg border border-brand-border rounded flex items-center justify-center text-xs text-brand-body font-medium">
              [LOGO: Partner 5]
            </div>
          </div>
        </div>
      </section>

      {/* 7. LATEST NEWS – teal bakgrund (som Readily.se) */}
      <section className="w-full bg-brand-alt-bg py-24">
        <div className="container-readily">
          <h2 className="text-3xl font-bold tracking-tight text-white mb-12 text-center">Latest News</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* News Card 1 */}
            <div className="bg-white p-6 rounded-[8px] shadow-soft-sm hover:shadow-soft-md transition-shadow flex flex-col gap-4">
              <span className="inline-block px-3 py-1 bg-brand-coral-light border border-brand-primary/20 text-brand-primary text-xs font-bold rounded-full w-fit">Research</span>
              <p className="text-xs text-brand-body font-medium">March 2026</p>
              <h3 className="text-[18px] font-bold text-brand-dark leading-snug">Readily's RCA Technology Achieves Clinical Validation Milestone</h3>
              <p className="text-sm text-brand-body line-clamp-2">The latest rigorous clinical testing affirms the robustness of our point-of-care solution across various environments.</p>
              <Link href="/news/clinical-validation" className="mt-auto text-brand-primary text-sm font-semibold hover:underline">Read more &rarr;</Link>
            </div>

            {/* News Card 2 */}
            <div className="bg-white p-6 rounded-[8px] shadow-soft-sm hover:shadow-soft-md transition-shadow flex flex-col gap-4">
              <span className="inline-block px-3 py-1 bg-brand-accent/10 border border-brand-accent/30 text-brand-accent text-xs font-bold rounded-full w-fit">Company</span>
              <p className="text-xs text-brand-body font-medium">February 2026</p>
              <h3 className="text-[18px] font-bold text-brand-dark leading-snug">Readily Diagnostics Secures Seed Funding</h3>
              <p className="text-sm text-brand-body line-clamp-2">New round of investment will aggressively expand production capabilities and regional deployments.</p>
              <Link href="/news/seed-funding" className="mt-auto text-brand-primary text-sm font-semibold hover:underline">Read more &rarr;</Link>
            </div>

            {/* News Card 3 */}
            <div className="bg-white p-6 rounded-[8px] shadow-soft-sm hover:shadow-soft-md transition-shadow flex flex-col gap-4">
              <span className="inline-block px-3 py-1 bg-[#5E1B6E]/10 border border-[#5E1B6E]/20 text-[#5E1B6E] text-xs font-bold rounded-full w-fit">Partnership</span>
              <p className="text-xs text-brand-body font-medium">January 2026</p>
              <h3 className="text-[18px] font-bold text-brand-dark leading-snug">New Collaboration with Uppsala University Hospital</h3>
              <p className="text-sm text-brand-body line-clamp-2">Bringing next-generation point-of-care diagnostics to patient bedsides through strategic partnership.</p>
              <Link href="/news/uppsala-partnership" className="mt-auto text-brand-primary text-sm font-semibold hover:underline">Read more &rarr;</Link>
            </div>
          </div>

          <div className="mt-12 text-center">
            {/* Outlined button on teal background – white border/text */}
            <Button asChild className="bg-transparent text-white border border-white hover:bg-white hover:text-brand-alt-bg px-8 py-3 text-base transition-all">
              <Link href="/news">All News</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
