
import Link from "next/link";

const sections = [
  {
    title: "1. About NEXORA AI",
    content: (
      <p>
        NEXORA AI is an AI-powered platform operated by an individual under
        the brand name NEXORA AI. It is not currently a separately registered
        company. These Terms govern your use of the NEXORA AI website and services.
      </p>
    ),
  },
  {
    title: "2. Our Services",
    content: (
      <>
        <p>NEXORA AI provides AI-powered tools and features, which may include:</p>
        <ul>
          <li>AI Content Generator.</li>
          <li>AI Marketing Tools.</li>
          <li>Social media content and advertising copy generation.</li>
          <li>Business and agency automation tools.</li>
        </ul>
        <p>Features may change, improve, or be discontinued over time.</p>
      </>
    ),
  },
  {
    title: "3. Accounts and Responsibilities",
    content: (
      <>
        <p>When using NEXORA AI, you agree to:</p>
        <ul>
          <li>Provide accurate account information.</li>
          <li>Keep your login credentials secure.</li>
          <li>Take responsibility for activity under your account.</li>
          <li>Notify us if you suspect unauthorised access to your account.</li>
          <li>Use the platform in accordance with applicable laws.</li>
        </ul>
      </>
    ),
  },
  {
    title: "4. Plans and Usage Limits",
    content: (
      <>
        <p>The currently displayed plans are:</p>
        <ul>
          <li><strong>Free Plan:</strong> ₹0 per month, with 15 successful AI generations per month.</li>
          <li><strong>Pro Plan:</strong> Advertised at ₹249 per month, with 100 successful AI generations per month.</li>
        </ul>
        <p>
          The generation allowance is shared across the Content Generator and
          Agency Tools. The Pro plan is currently marked Coming Soon and is
          not available for purchase. No payment should be made for Pro access
          until an official payment option is made available on the website.
        </p>
        <p>
          Usage limits and plan features may be changed with notice where
          appropriate.
        </p>
      </>
    ),
  },
  {
    title: "5. AI-Generated Content",
    content: (
      <>
        <p>
          AI-generated content may contain errors, outdated information,
          inaccuracies, or unsuitable suggestions.
        </p>
        <p>
          You are responsible for reviewing, editing, and verifying generated
          content before using or publishing it. Do not rely on AI output as
          professional legal, financial, medical, or other expert advice.
        </p>
      </>
    ),
  },
  {
    title: "6. Acceptable Use",
    content: (
      <>
        <p>You agree not to use NEXORA AI to:</p>
        <ul>
          <li>Violate any applicable law or regulation.</li>
          <li>Create or distribute fraudulent, deceptive, or harmful material.</li>
          <li>Infringe another person's intellectual property or privacy rights.</li>
          <li>Attempt unauthorised access to accounts, systems, or data.</li>
          <li>Interfere with the platform or attempt to bypass usage limits.</li>
          <li>Abuse, disrupt, or misuse our services or third-party providers.</li>
        </ul>
      </>
    ),
  },
  {
    title: "7. Intellectual Property",
    content: (
      <p>
        The NEXORA AI name, branding, website design, and platform materials
        are owned by or used by the operator. You remain responsible for
        ensuring that your inputs and use of generated outputs do not violate
        the rights of others. Rights in AI-generated content may depend on
        applicable law and the terms of the relevant AI provider.
      </p>
    ),
  },
  {
    title: "8. Third-Party Services",
    content: (
      <p>
        NEXORA AI depends on third-party providers for hosting, authentication,
        database services, and AI processing. We are not responsible for
        interruptions or changes caused by those providers, to the extent
        permitted by applicable law.
      </p>
    ),
  },
  {
    title: "9. Availability and Changes",
    content: (
      <p>
        We aim to keep NEXORA AI available and functioning, but uninterrupted
        access is not guaranteed. We may update, suspend, or discontinue
        features for maintenance, security, business, or technical reasons.
      </p>
    ),
  },
  {
    title: "10. Suspension or Termination",
    content: (
      <p>
        We may restrict or suspend access where we reasonably believe an
        account has violated these Terms, misused the platform, or created
        a security or legal risk. You may stop using the service at any time.
      </p>
    ),
  },
  {
    title: "11. Limitation of Liability",
    content: (
      <p>
        To the extent permitted by applicable law, NEXORA AI is provided
        without a guarantee that it will always be accurate, uninterrupted,
        or error-free. Nothing in these Terms excludes or limits liability
        that cannot legally be excluded or limited under applicable law.
      </p>
    ),
  },
  {
    title: "12. Governing Law",
    content: (
      <p>
        These Terms are governed by the laws of India. Any disputes will be
        subject to the jurisdiction of the competent courts in India,
        subject to applicable law.
      </p>
    ),
  },
  {
    title: "13. Changes to These Terms",
    content: (
      <p>
        We may revise these Terms as our services change. Updated Terms will
        be published on this page with a revised effective date. Continued
        use after changes take effect may constitute acceptance where
        permitted by law.
      </p>
    ),
  },
];

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-[#fafaf6] px-5 py-12 text-[#26352b] sm:px-8">
      <div className="mx-auto max-w-4xl">
        <Link
          href="/"
          className="text-sm font-medium text-[#55745b] hover:underline"
        >
          ← Back to NEXORA AI
        </Link>

        <header className="mb-10 mt-10">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-[#71856e]">
            NEXORA AI
          </p>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Terms of Service
          </h1>
          <p className="mt-4 text-sm text-[#718075]">
            Effective date: December 6, 2026
          </p>
          <p className="mt-5 max-w-2xl leading-7 text-[#5c695f]">
            Please read these terms before using NEXORA AI. They explain
            the basic rules and responsibilities that apply to the platform.
          </p>
        </header>

        <div className="space-y-8 rounded-2xl border border-[#e5e9df] bg-white p-6 shadow-sm sm:p-10">
          {sections.map((section) => (
            <section key={section.title}>
              <h2 className="mb-3 text-xl font-semibold text-[#314b38]">
                {section.title}
              </h2>
              <div className="space-y-3 text-[15px] leading-7 text-[#58645a] [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6">
                {section.content}
              </div>
            </section>
          ))}

          <section>
            <h2 className="mb-3 text-xl font-semibold text-[#314b38]">
              14. Contact Us
            </h2>
            <p className="text-[15px] leading-7 text-[#58645a]">
              If you have questions about these Terms, contact:
            </p>
            <a
              href="mailto:support.nexoraaiii@gmail.com"
              className="mt-2 inline-block font-medium text-[#55745b] hover:underline"
            >
              support.nexoraaiii@gmail.com
            </a>
          </section>
        </div>

        <footer className="mt-8 flex flex-wrap gap-5 text-sm text-[#718075]">
          <Link href="/" className="hover:underline">Home</Link>
          <Link href="/privacy" className="hover:underline">Privacy Policy</Link>
          <a href="mailto:support.nexoraaiii@gmail.com" className="hover:underline">
            Contact
          </a>
        </footer>
      </div>
    </main>
  );
}
