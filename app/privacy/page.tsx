
import Link from "next/link";

const sections = [
  {
    title: "1. About NEXORA AI",
    content: (
      <p>
        NEXORA AI is an AI-powered platform operated by an individual under
        the brand name NEXORA AI. It is not currently a separately registered
        company. This Privacy Policy explains how information is collected,
        used, and protected when you use our website and services.
      </p>
    ),
  },
  {
    title: "2. Information We Collect",
    content: (
      <>
        <p>We may collect the following information:</p>
        <ul>
          <li>Account information, such as your email address and authentication details.</li>
          <li>Prompts, topics, and information you enter into our AI tools.</li>
          <li>AI-generated content that you save or create through the platform.</li>
          <li>Usage information, including your monthly generation count and subscription plan.</li>
          <li>Basic technical information required for security, troubleshooting, and website operation.</li>
        </ul>
      </>
    ),
  },
  {
    title: "3. How We Use Your Information",
    content: (
      <>
        <p>We use collected information to:</p>
        <ul>
          <li>Create and manage your account.</li>
          <li>Provide AI content generation and automation features.</li>
          <li>Save and display your generated content and history.</li>
          <li>Track monthly usage limits and plan information.</li>
          <li>Maintain platform security and prevent misuse.</li>
          <li>Resolve technical issues and improve our services.</li>
        </ul>
      </>
    ),
  },
  {
    title: "4. Third-Party Services",
    content: (
      <>
        <p>
          NEXORA AI uses third-party services to operate the platform:
        </p>
        <ul>
          <li><strong>Supabase:</strong> Account authentication and database storage.</li>
          <li><strong>Vercel:</strong> Website hosting and deployment.</li>
          <li><strong>NVIDIA:</strong> AI processing for the Content Generator.</li>
          <li><strong>OpenAI:</strong> AI processing for Agency Tools.</li>
        </ul>
        <p>
          Information relevant to your request may be sent to these providers
          to deliver the requested features. Their services are subject to
          their own privacy policies and terms. Avoid submitting passwords,
          confidential business information, or other sensitive information
          unless you are comfortable sharing it with the relevant service.
        </p>
      </>
    ),
  },
  {
    title: "5. Data Storage and Security",
    content: (
      <p>
        Your information may be stored using the infrastructure of our
        third-party service providers. We take reasonable steps to protect
        information, but no online service or method of electronic storage
        can be guaranteed to be completely secure.
      </p>
    ),
  },
  {
    title: "6. Data Retention and Your Choices",
    content: (
      <p>
        We retain information for as long as reasonably necessary to provide
        our services, maintain accounts, meet legitimate operational needs,
        and address security issues. You may contact us to request access to,
        correction of, or deletion of your personal information. We may need
        to verify your identity before acting on a request.
      </p>
    ),
  },
  {
    title: "7. Cookies and Similar Technologies",
    content: (
      <p>
        Our website and service providers may use cookies or similar
        technologies for authentication, security, and essential website
        functionality.
      </p>
    ),
  },
  {
    title: "8. Children's Privacy",
    content: (
      <p>
        NEXORA AI is not designed for individuals under 18 years of age.
        We do not knowingly intend to collect personal information from
        children through the service.
      </p>
    ),
  },
  {
    title: "9. Changes to This Policy",
    content: (
      <p>
        We may update this Privacy Policy as our services or practices
        change. Any updated version will be published on this page with
        a revised effective date.
      </p>
    ),
  },
];

export default function PrivacyPage() {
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
            Privacy Policy
          </h1>
          <p className="mt-4 text-sm text-[#718075]">
            Effective date: December 6, 2026
          </p>
          <p className="mt-5 max-w-2xl leading-7 text-[#5c695f]">
            Your privacy matters. This policy explains what information
            NEXORA AI handles, why it is used, and the choices available to you.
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
              10. Contact Us
            </h2>
            <p className="text-[15px] leading-7 text-[#58645a]">
              For privacy questions, requests, or concerns, contact us at:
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
          <Link href="/terms" className="hover:underline">Terms of Service</Link>
          <a href="mailto:support.nexoraaiii@gmail.com" className="hover:underline">
            Contact
          </a>
        </footer>
      </div>
    </main>
  );
}
