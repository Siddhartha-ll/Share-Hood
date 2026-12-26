
export default function AuthCard({ title, subtitle, children, footer }) {
  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center bg-[#F5F6FA] px-4 py-12">
      <div className="w-full max-w-md rounded-xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
        <h1 className="text-2xl font-bold text-[#111827]">
          {title}
        </h1>

        <p className="mt-2 text-gray-600">
          {subtitle}
        </p>

        <div className="mt-7">
          {children}
        </div>

        {footer && (
          <p className="mt-7 text-center text-sm text-gray-600">
            {footer}
          </p>
        )}
      </div>
    </div>
  );
}
