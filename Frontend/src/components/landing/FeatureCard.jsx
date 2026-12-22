import Card from "../ui/Card";

export default function FeatureCard({ number, title, description, icon }) {
  return (
    <Card className="group h-full border-slate-200/80 p-6 transition duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-xl hover:shadow-brand-900/5">
      <div className="flex items-center justify-between">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-2xl transition group-hover:bg-brand-100">
          {icon}
        </div>
        <span className="text-sm font-bold tracking-widest text-brand-600/60">0{number}</span>
      </div>
      <h3 className="mt-6 text-lg font-bold text-slate-900">{title}</h3>
      <p className="mt-3 leading-7 text-slate-600">{description}</p>
    </Card>
  );
}
