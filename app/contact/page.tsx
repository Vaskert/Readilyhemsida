import { Button } from "@/components/ui/button";
import { Mail, MapPin, Linkedin } from "lucide-react";

export default function Contact() {
    return (
        <div className="flex flex-col w-full">
            {/* 1. PAGE HERO */}
            <section className="relative w-full py-24 md:py-32 flex items-center bg-brand-bg overflow-hidden border-b border-brand-border">
                {/* Background placeholder */}
                <div className="absolute inset-0 z-0 bg-brand-alt-bg flex items-center justify-center text-brand-body">
                    <div className="text-sm font-medium opacity-50">[PHOTO: abstract or office background]</div>
                </div>

                <div className="container-readily relative z-10 text-center flex flex-col items-center">
                    <div className="bg-white/90 p-8 md:p-12 rounded-xl border border-brand-border/50 shadow-soft-sm backdrop-blur-sm max-w-2xl mt-8 mb-8">
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-brand-dark leading-[1.1] mb-6">
                            Get in Touch
                        </h1>
                        <p className="text-lg md:text-xl text-brand-body leading-relaxed">
                            Interested in investment, licensing, or partnership? We'd love to hear from you.
                        </p>
                    </div>
                </div>
            </section>

            {/* 2. CONTACT FORM & 3. CONTACT DETAILS */}
            <section className="w-full py-24 bg-brand-bg">
                <div className="container-readily flex flex-col items-center">

                    {/* CONTACT FORM */}
                    {/* Action endpoint uses Formspree. Replace 'your-form-id' with the actual endpoint. */}
                    <div className="w-full max-w-[600px] bg-brand-alt-bg p-8 md:p-10 rounded-xl border border-brand-border shadow-soft-sm mb-16">
                        <form action="https://formspree.io/f/your-form-id" method="POST" className="flex flex-col gap-6">

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                <div className="flex flex-col gap-2">
                                    <label htmlFor="firstName" className="text-sm font-semibold text-brand-dark">First Name</label>
                                    <input type="text" id="firstName" name="firstName" required className="w-full px-4 py-3 rounded-md border border-brand-border focus:outline-none focus:border-brand-accent focus:ring-1 focus:ring-brand-accent transition-colors bg-white text-brand-dark" placeholder="John" />
                                </div>
                                <div className="flex flex-col gap-2">
                                    <label htmlFor="lastName" className="text-sm font-semibold text-brand-dark">Last Name</label>
                                    <input type="text" id="lastName" name="lastName" required className="w-full px-4 py-3 rounded-md border border-brand-border focus:outline-none focus:border-brand-accent focus:ring-1 focus:ring-brand-accent transition-colors bg-white text-brand-dark" placeholder="Doe" />
                                </div>
                            </div>

                            <div className="flex flex-col gap-2">
                                <label htmlFor="company" className="text-sm font-semibold text-brand-dark">Company/Organization</label>
                                <input type="text" id="company" name="company" className="w-full px-4 py-3 rounded-md border border-brand-border focus:outline-none focus:border-brand-accent focus:ring-1 focus:ring-brand-accent transition-colors bg-white text-brand-dark" placeholder="Company Name" />
                            </div>

                            <div className="flex flex-col gap-2">
                                <label htmlFor="email" className="text-sm font-semibold text-brand-dark">Email Address</label>
                                <input type="email" id="email" name="email" required className="w-full px-4 py-3 rounded-md border border-brand-border focus:outline-none focus:border-brand-accent focus:ring-1 focus:ring-brand-accent transition-colors bg-white text-brand-dark" placeholder="john@example.com" />
                            </div>

                            <div className="flex flex-col gap-2">
                                <label htmlFor="interest" className="text-sm font-semibold text-brand-dark">I am primarily interested in</label>
                                <select id="interest" name="interest" required className="w-full px-4 py-3 rounded-md border border-brand-border focus:outline-none focus:border-brand-accent focus:ring-1 focus:ring-brand-accent transition-colors bg-white text-brand-dark appearance-none">
                                    <option value="" disabled selected>Select an option...</option>
                                    <option value="Investment">Investment</option>
                                    <option value="Commercial Partnership">Commercial Partnership</option>
                                    <option value="Licensing Opportunity">Licensing Opportunity</option>
                                    <option value="General Inquiry">General Inquiry</option>
                                </select>
                            </div>

                            <div className="flex flex-col gap-2">
                                <label htmlFor="message" className="text-sm font-semibold text-brand-dark">Message</label>
                                <textarea id="message" name="message" required rows={5} className="w-full px-4 py-3 rounded-md border border-brand-border focus:outline-none focus:border-brand-accent focus:ring-1 focus:ring-brand-accent transition-colors bg-white text-brand-dark resize-none" placeholder="How can we help you?"></textarea>
                            </div>

                            <Button type="submit" className="w-full py-6 mt-2 text-base font-bold">
                                Send Message
                            </Button>
                        </form>
                    </div>

                    {/* CONTACT DETAILS */}
                    <div className="w-full max-w-[800px] grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left pt-12 border-t border-brand-border">

                        <div className="flex flex-col items-center md:items-start gap-4">
                            <div className="p-4 bg-brand-alt-bg rounded-lg border border-brand-border inline-block">
                                <MapPin className="w-6 h-6 text-brand-primary" />
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-brand-dark mb-2">Address</h3>
                                <p className="text-brand-body leading-relaxed">
                                    Husargatan 3<br />
                                    BMC D7:5<br />
                                    Uppsala, Sweden
                                </p>
                            </div>
                        </div>

                        <div className="flex flex-col items-center md:items-start gap-4">
                            <div className="p-4 bg-brand-alt-bg rounded-lg border border-brand-border inline-block">
                                <Mail className="w-6 h-6 text-brand-primary" />
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-brand-dark mb-2">Email</h3>
                                <a href="mailto:info@readily.se" className="text-brand-body hover:text-brand-accent transition-colors leading-relaxed">
                                    info@readily.se
                                </a>
                            </div>
                        </div>

                        <div className="flex flex-col items-center md:items-start gap-4">
                            <div className="p-4 bg-brand-alt-bg rounded-lg border border-brand-border inline-block">
                                <Linkedin className="w-6 h-6 text-brand-primary" />
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-brand-dark mb-2">LinkedIn</h3>
                                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-brand-body hover:text-brand-accent transition-colors leading-relaxed">
                                    Readily Diagnostics
                                </a>
                            </div>
                        </div>

                    </div>

                </div>
            </section>
        </div>
    );
}
