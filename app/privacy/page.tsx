export default function Privacy() {
    return (
        <div className="flex flex-col w-full">
            <section className="w-full bg-brand-bg py-20 border-b border-brand-border">
                <div className="container-readily max-w-3xl">
                    <h1 className="text-4xl font-bold tracking-tight text-brand-dark mb-4">Privacy Policy</h1>
                    <p className="text-brand-body text-sm">Last Updated: March 2026</p>
                </div>
            </section>

            <section className="w-full py-16 bg-brand-bg">
                <div className="container-readily max-w-3xl prose prose-neutral max-w-none text-brand-body">
                    <p className="leading-relaxed mb-6">
                        At Readily Diagnostics, we are committed to protecting your privacy and ensuring the security of your personal data. This Privacy Policy explains how we collect, use, and safeguard information when you interact with our website.
                    </p>
                    <h2 className="text-2xl font-semibold text-brand-dark mt-8 mb-4">1. Information We Collect</h2>
                    <p className="leading-relaxed mb-6">
                        We only collect personal information that you voluntarily provide to us when using forms on our website (such as the contact form). This may include your name, email address, and any additional details you include in your message.
                    </p>
                    <h2 className="text-2xl font-semibold text-brand-dark mt-8 mb-4">2. Use of Information</h2>
                    <p className="leading-relaxed mb-6">
                        Any information submitted is used solely for the purpose of communicating with you, answering inquiries, and facilitating business relations. We do not sell, rent, or trade your personal information to third parties.
                    </p>
                    <h2 className="text-2xl font-semibold text-brand-dark mt-8 mb-4">3. Data Security</h2>
                    <p className="leading-relaxed mb-6">
                        We employ industry-standard security measures to protect your data from unauthorized access or disclosure.
                    </p>
                    <h2 className="text-2xl font-semibold text-brand-dark mt-8 mb-4">4. Contacting Us</h2>
                    <p className="leading-relaxed mb-6">
                        If you have questions regarding this privacy policy, you may contact us using the information below:
                        <br />
                        Readily Diagnostics<br />
                        Husargatan 3, BMC D7:5<br />
                        Uppsala, Sweden<br />
                        Email: <a href="mailto:info@readily.se" className="text-brand-accent hover:underline">info@readily.se</a>
                    </p>
                </div>
            </section>
        </div>
    );
}
