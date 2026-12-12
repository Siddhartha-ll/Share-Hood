import Container from "../components/layout/Container";

const sections = [
  { title: "1. About Share Hood", body: "Share Hood is a community sharing platform that helps people connect to share, lend, borrow, or exchange items and resources. These terms explain the basic rules for using the website." },
  { title: "2. Using the platform", body: "You agree to use Share Hood respectfully and lawfully. Provide accurate information when creating an account, keep your login details secure, and use the platform only for its intended community-sharing purposes." },
  { title: "3. Accounts and responsibility", body: "You are responsible for activity carried out through your account. Please notify the platform administrator if you believe your account has been accessed without your permission. Do not impersonate another person or create accounts using misleading information." },
  { title: "4. Listings and shared items", body: "Make sure descriptions of items or resources are honest and up to date. Only list things you are permitted to share. Before agreeing to a handover, communicate clearly about condition, availability, collection or return arrangements, and any relevant expectations." },
  { title: "5. Respectful conduct and safety", body: "Treat other members with respect. Harassment, threats, discrimination, fraud, spam, and illegal activity are not permitted. Do not use Share Hood to offer prohibited or unsafe items. Use good judgment when arranging exchanges and meet in an appropriate public place when practical." },
  { title: "6. Privacy", body: "Use other members’ personal information only for arranging the sharing activity they agreed to. Do not publish, sell, or misuse another person’s contact details or other private information. Information submitted to the platform may be handled as described in its applicable privacy notice." },
  { title: "7. Content and moderation", body: "You remain responsible for content you submit. Share Hood may review, restrict, or remove content that appears to violate these terms or create a risk to the community, subject to the platform’s available functionality and applicable law." },
  { title: "8. Availability and liability", body: "The platform is provided as a community service and may be changed, interrupted, or unavailable at times. Share Hood does not guarantee the quality, safety, legality, or availability of items offered by other members. Members should communicate and make their own informed decisions before an exchange." },
  { title: "9. Changes to these terms", body: "These terms may be updated as the platform develops. The latest version will be published on this page. Continued use of Share Hood after an update means you agree to the revised terms." },
  { title: "10. Contact", body: "If you have a question about these terms or a concern about activity on the platform, please use the contact method provided by the Share Hood project administrator." },
];

export default function Terms() {
  return (
    <Container className="max-w-4xl py-12 sm:py-16">
      <div className="mb-10">
        <p className="text-sm font-semibold uppercase tracking-wider text-brand-700">Share Hood</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Terms and Conditions</h1>
        <p className="mt-3 text-sm text-slate-500">Last updated: December 12, 2026</p>
        <p className="mt-5 leading-7 text-slate-600">Please read these terms before using Share Hood. By accessing or using the platform, you agree to follow the guidelines below.</p>
      </div>
      <div className="space-y-8">
        {sections.map((section) => (
          <section key={section.title}>
            <h2 className="text-lg font-semibold text-slate-900">{section.title}</h2>
            <p className="mt-2 leading-7 text-slate-600">{section.body}</p>
          </section>
        ))}
      </div>
    </Container>
  );
}
