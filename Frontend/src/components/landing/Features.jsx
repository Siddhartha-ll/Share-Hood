import Container from "../layout/Container";
import FeatureCard from "./FeatureCard";

const features = [
  { title: "Browse listings", description: "Discover useful tools, equipment, and skills shared by people in your community." },
  { title: "Share what you have", description: "Create a listing for an item you can lend or a skill you are happy to teach." },
  { title: "Connect with others", description: "Find people with useful resources and arrange simple, local exchanges." },
  { title: "Make better use of things", description: "Give useful items more life while helping people around you." },
];

const steps = [
  { number: "01", title: "Find what you need", description: "Browse community listings and discover useful resources nearby." },
  { number: "02", title: "Share something useful", description: "Create a listing for an item or skill you are comfortable sharing." },
  { number: "03", title: "Connect and share", description: "Get in touch with the owner and arrange the next step together." },
];

export default function Features() {
  return (
    <>
      <section id="features" className="scroll-mt-20 py-16 sm:py-20 lg:py-24">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-600">Made for sharing</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">Everything your community needs</h2>
            <p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg">One simple place to lend, borrow, and exchange skills with people around you.</p>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4">
            {features.map((feature, index) => <FeatureCard key={feature.title} number={`0${index + 1}`} {...feature} />)}
          </div>
        </Container>
      </section>

      <section id="how" className="scroll-mt-20 border-y border-brand-100 bg-brand-50/65 py-16 sm:py-20 lg:py-24">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-600">A simple process</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">How it works</h2>
            <p className="mt-4 leading-7 text-slate-600">Getting started is straightforward. Find something useful or share something of your own.</p>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3 lg:mt-12">
            {steps.map((step) => (
              <div key={step.number} className="rounded-2xl border border-white bg-white p-6 shadow-sm sm:p-7">
                <span className="text-sm font-extrabold tracking-[0.16em] text-brand-600">{step.number}</span>
                <h3 className="mt-5 text-xl font-bold text-slate-900">{step.title}</h3>
                <p className="mt-3 leading-7 text-slate-600">{step.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
