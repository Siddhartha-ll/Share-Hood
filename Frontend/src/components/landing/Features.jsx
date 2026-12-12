import Container from "../layout/Container";
import FeatureCard from "./FeatureCard";

const features = [
  {
    title: "Browse listings",
    description: "Discover useful tools, equipment and skills shared by people nearby.",
  },
  {
    title: "Share what you have",
    description: "Post items you can lend or skills you are happy to teach.",
  },
  {
    title: "Send requests",
    description: "Request an item or skill and keep the conversation in one place.",
  },
  {
    title: "Build community trust",
    description: "Use profiles and reviews to make sharing safer and more reliable.",
  },
];

export default function Features() {
  return (
    <section id="features" className="scroll-mt-16 py-16 sm:py-20">
      <Container>
        <h2 className="text-center text-3xl font-bold text-slate-900 sm:text-4xl">
          Everything your community needs
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-slate-600">
          One simple place to lend, borrow and exchange skills with your local community.
        </p>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <FeatureCard
              key={feature.title}
              number={index + 1}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
