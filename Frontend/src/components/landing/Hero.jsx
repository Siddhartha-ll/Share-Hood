import Container from "../layout/Container";
import Button from "../ui/Button";
import { Link } from "react-router-dom";

const communityItems = [
  { category: "TOOLS & EQUIPMENT", title: "Cordless drill", detail: "Available to borrow" },
  { category: "LEARNING", title: "Guitar lessons", detail: "Skills shared locally" },
  { category: "HOME & GARDEN", title: "Garden supplies", detail: "Useful things, shared" },
];

export default function Hero() {
  return (
    <section id="top" className="bg-[#f5f7fb]">
      <Container className="grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:py-24">
        <div className="mx-auto max-w-2xl text-center lg:mx-0 lg:text-left">
          <h1 className="text-4xl font-bold leading-[1.1] tracking-tight text-slate-950 sm:text-5xl lg:text-[3.65rem]">
            Good things are better when <span className="text-blue-600">shared.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-slate-600 sm:text-lg lg:mx-0">
            Find useful tools, discover new skills, and connect with people in your community. Borrow what you need and share what you can.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
            <Button as={Link} to="/register" className="min-h-12 rounded-xl px-7">Get started</Button>
            <Button as="a" href="#features" variant="outline" className="min-h-12 rounded-xl border-slate-300 bg-white px-7">Explore features</Button>
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-slate-500 lg:justify-start">
            <span>Simple to use</span><span>Community focused</span><span>Made for sharing</span>
          </div>
        </div>
        <div className="mx-auto w-full max-w-lg lg:ml-auto">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
            <div className="border-b border-slate-100 pb-5">
              <p className="text-xs font-semibold uppercase tracking-wide text-blue-600">Around your community</p>
              <h2 className="mt-2 text-xl font-bold tracking-tight text-slate-900">A few things worth sharing</h2>
            </div>
            <div className="mt-5 space-y-3">
              {communityItems.map((item) => <div key={item.title} className="rounded-xl border border-slate-100 bg-slate-50 p-4">
                <p className="text-[10px] font-semibold tracking-wide text-slate-400">{item.category}</p>
                <p className="mt-1 font-semibold text-slate-900">{item.title}</p>
                <p className="mt-1 text-sm text-slate-500">{item.detail}</p>
              </div>)}
            </div>
            <div className="mt-5 rounded-xl bg-[#111827] px-5 py-4 text-white">
              <p className="text-sm font-semibold">Have something useful?</p>
              <p className="mt-1 text-sm leading-6 text-slate-300">Pass it on. Someone nearby might need it.</p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
