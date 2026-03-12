export default function Accessibility() {
    return (
        <div className="flex flex-col w-full">
            <section className="w-full bg-brand-bg py-20 border-b border-brand-border">
                <div className="container-readily max-w-3xl">
                    <h1 className="text-4xl font-bold tracking-tight text-brand-dark mb-4">Accessibility Statement</h1>
                </div>
            </section>

            <section className="w-full py-16 bg-brand-bg">
                <div className="container-readily max-w-3xl prose prose-neutral max-w-none text-brand-body">
                    <p className="leading-relaxed mb-6">
                        Readily Diagnostics is committed to ensuring digital accessibility for people with disabilities. We are continually improving the user experience for everyone and applying the relevant accessibility standards to guarantee we provide equal access to all of our users.
                    </p>
                    <h2 className="text-2xl font-semibold text-brand-dark mt-8 mb-4">1. Conformance Status</h2>
                    <p className="leading-relaxed mb-6">
                        We aim to conform to the Web Content Accessibility Guidelines (WCAG) 2.1 Level AA. These guidelines explain how to make web content more accessible for people with disabilities and more user-friendly for everyone.
                    </p>
                    <h2 className="text-2xl font-semibold text-brand-dark mt-8 mb-4">2. Feedback</h2>
                    <p className="leading-relaxed mb-6">
                        We welcome your feedback on the accessibility of the Readily Diagnostics website. Please let us know if you encounter accessibility barriers on our site:
                        <br /><br />
                        Email: <a href="mailto:info@readily.se" className="text-brand-accent hover:underline">info@readily.se</a>
                        <br />
                        Postal Address: Husargatan 3, BMC D7:5, Uppsala, Sweden
                    </p>
                </div>
            </section>
        </div>
    );
}
