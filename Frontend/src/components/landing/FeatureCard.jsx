import Card from "../ui/Card";

export default function FeatureCard({ number, title, description }) {
  return (
    <Card className="group h-full border-slate-200/80 p-6 transition duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-lg hover:shadow-brand-900/5">
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-sm font-extrabold tracking-wide text-brand-700 transition group-hover:bg-brand-100">
        {number}
      </div>
      <h3 className="mt-5 text-lg font-bold text-slate-900">{title}</h3>
      <p className="mt-3 leading-7 text-slate-600">{description}</p>
    </Card>
  );
}
