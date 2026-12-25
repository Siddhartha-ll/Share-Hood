
import Card from "../ui/Card";

export default function FeatureCard({ number, title, description }) {
  return (
    <Card className="h-full rounded-lg border border-gray-200 bg-white p-6 shadow-none transition hover:border-blue-300 hover:shadow-sm">
      <span className="text-sm font-bold text-[#2563EB]">
        {number}
      </span>

      <h3 className="mt-5 text-lg font-bold text-[#111827]">
        {title}
      </h3>

      <p className="mt-3 text-sm leading-7 text-gray-600">
        {description}
      </p>
    </Card>
  );
}
