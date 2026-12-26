import { uploadUrl } from "../../utils/urls";
export default function Avatar({ user, size = "md", className = "" }) {
  const dimensions = size === "lg" ? "h-20 w-20 text-2xl" : size === "sm" ? "h-9 w-9 text-sm" : "h-12 w-12 text-lg";
  return user?.avatar_path ? <img src={uploadUrl(user.avatar_path)} alt={`${user.name || "User"} profile`} className={`${dimensions} rounded-full object-cover ${className}`} /> : <div aria-label="Profile picture not uploaded" className={`${dimensions} flex shrink-0 items-center justify-center rounded-full bg-slate-200 font-semibold text-slate-700 ${className}`}>{(user?.name || "U").slice(0, 1).toUpperCase()}</div>;
}
