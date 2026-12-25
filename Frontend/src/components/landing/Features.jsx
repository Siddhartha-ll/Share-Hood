
import Container from "../layout/Container";
import FeatureCard from "./FeatureCard";

const features = [
  {
    title: "Browse Listings",
    description:
      "Find tools, equipment and skills that people in your community are willing to share.",
  },
  {
    title: "Share Your Items",
    description:
      "List things you own and make them available to people who need them.",
  },
  {
    title: "Share Your Skills",
    description:
      "Offer your knowledge and help others learn something useful.",
  },
  {
    title: "Connect Locally",
    description:
      "Build connections with people around your neighbourhood through sharing.",
  },
];

const steps = [
  {
    number: "01",
    title: "Create an account",
    description:
      "Register on Share Hood to become part of your local sharing community.",
  },
  {
    number: "02",
    title: "Find or post listings",
    description:
      "Browse available listings or create your own to share something useful.",
  },
  {
    number: "03",
    title: "Connect and share",
    description:
      "Find what you need and connect with other community members.",
  },
];

export default function Features() {
  return (
    <>
      <section
        id="features"
        className="scroll-mt-20 bg-white py-20 sm:py-24"
      >
        <Container>
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl">
              What you can do with Share Hood
            </h2>

            <p className="mt-4 leading-7 text-gray-600">
              A simple platform designed to make sharing resources and
              knowledge easier for everyone.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, index) => (
              <FeatureCard
                key={feature.title}
                number={`0${index + 1}`}
                {...feature}
              />
            ))}
          </div>
        </Container>
      </section>

      <section
        id="how"
        className="scroll-mt-20 bg-[#F5F6FA] py-20 sm:py-24"
      >
        <Container>
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl">
              How it works
            </h2>

            <p className="mt-4 leading-7 text-gray-600">
              Getting started with Share Hood takes just a few simple steps.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {steps.map((step) => (
              <div
                key={step.number}
                className="border-l-2 border-[#2563EB] bg-white p-6"
              >
                <span className="text-sm font-bold text-[#2563EB]">
                  {step.number}
                </span>

                <h3 className="mt-4 text-xl font-bold text-[#111827]">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-600">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
