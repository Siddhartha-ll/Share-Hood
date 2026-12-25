import Container from "../layout/Container";
import Button from "../ui/Button";
import { Link } from "react-router-dom";

const communityItems = [
  { category: "TOOLS & EQUIPMENT", title: "Cordless drill", detail: "Available to borrow", tone: "bg-amber-50 text-amber-800", mark: "TD" },
  { category: "LEARNING", title: "Guitar lessons", detail: "Skills shared locally", tone: "bg-sky-50 text-sky-800", mark: "GL" },
  { category: "HOME & GARDEN", title: "Garden supplies", detail: "Useful things, shared", tone: "bg-emerald-50 text-emerald-800", mark: "GS" },
];

export default function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden bg-[linear-gradient(115deg,#effaf6_0%,#f8fcfa_52%,#ffffff_100%)]">
      <div aria-hidden="true" className="pointer-events-none absolute -right-32 -top-36 -z-10 h-[26rem] w-[26rem] rounded-full bg-emerald-100/60 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-40 left-1/3 -z-10 h-80 w-80 rounded-full bg-teal-100/50 blur-3xl" />

      <Container className="grid items-center gap-14 py-16 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:py-24">
        <div className="mx-auto max-w-2xl text-center lg:mx-0 lg:text-left">
          <p className="inline-flex items-center gap-2 rounded-full border border-teal-100 bg-white/80 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-brand-700 shadow-sm">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-brand-500" />
            A community built on sharing
          </p>
          <h1 className="mt-6 text-4xl font-extrabold leading-[1.08] tracking-tight text-slate-950 sm:text-5xl lg:text-[3.65rem]">
            Good things are better when <span className="text-brand-600">shared.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-slate-600 sm:text-lg lg:mx-0">
            Find useful tools, discover new skills, and connect with people in your community. Borrow what you need and share what you can.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
            <Button as={Link} to="/register" className="min-h-12 rounded-xl px-7 shadow-md shadow-brand-700/15">
              Get started
            </Button>
            <Button as="a" href="#features" variant="outline" className="min-h-12 rounded-xl border-slate-300 bg-white/80 px-7">
              Explore features
            </Button>
          </div>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-slate-500 lg:justify-start">
            <span>Simple to use</span><span className="hidden h-1 w-1 rounded-full bg-teal-400 sm:block" />
            <span>Community focused</span><span className="hidden h-1 w-1 rounded-full bg-teal-400 sm:block" />
            <span>Made for sharing</span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-lg lg:ml-auto">
          <div aria-hidden="true" className="absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-teal-100/80 to-emerald-50 blur-2xl" />
          <div className="relative rounded-3xl border border-white bg-white p-5 shadow-[0_24px_70px_-28px_rgba(15,70,60,0.28)] sm:p-7">
            <div className="flex items-start justify-between border-b border-slate-100 pb-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-600">Around your community</p>
                <h2 className="mt-2 text-xl font-bold tracking-tight text-slate-900">A few things worth sharing</h2>
              </div>
              <span className="rounded-lg bg-brand-50 px-3 py-2 text-xs font-bold text-brand-700">SH</span>
            </div>
            <div className="mt-5 space-y-3">
              {communityItems.map((item) => (
                <div key={item.title} className="flex items-center gap-4 rounded-2xl border border-slate-100 bg-slate-50/80 p-4 transition hover:border-brand-100 hover:bg-brand-50/40">
                  <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-sm font-extrabold tracking-wide ${item.tone}`}>{item.mark}</div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] font-bold tracking-[0.13em] text-slate-400">{item.category}</p>
                    <p className="mt-1 font-semibold text-slate-900">{item.title}</p>
                    <p className="mt-0.5 text-sm text-slate-500">{item.detail}</p>
                  </div>
                  <span aria-hidden="true" className="text-lg text-brand-600">↗</span>
                </div>
              ))}
            </div>
            <div className="mt-5 rounded-2xl bg-brand-700 px-5 py-4 text-white">
              <p className="text-sm font-semibold">Have something useful?</p>
              <p className="mt-1 text-sm leading-6 text-teal-50">Pass it on. Someone nearby might need it.</p>
            </div>
          </div>
          <div className="absolute -bottom-5 -left-4 hidden rounded-xl border border-slate-100 bg-white px-4 py-3 shadow-lg sm:block">
            <p className="text-xs text-slate-500">Small acts of sharing</p>
            <p className="mt-1 text-sm font-bold text-brand-700">Bring communities closer</p>
          </div>
        </div>
      </Container>
    </section>
  );
}
