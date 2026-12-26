
const variants = {
  primary: "bg-[#2563EB] text-white hover:bg-blue-700",
  outline: "border border-[#2563EB] text-[#2563EB] hover:bg-blue-50",
  ghost: "text-[#111827] hover:bg-gray-100",
  light: "bg-white text-[#2563EB] hover:bg-blue-50",
};

export default function Button({
  as: Component = "button",
  variant = "primary",
  className = "",
  children,
  ...props
}) {
  return (
    <Component
      className={`inline-flex min-h-11 items-center justify-center rounded-lg px-5 text-base font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-60 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}
