import { Navigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
export default function Admin() {
  const { user } = useAuth();
  if (user?.role !== "admin") return <Navigate to="/dashboard" replace />;
  return <div><h1 className="text-2xl font-bold text-slate-900">Admin</h1><p className="mt-1 text-sm text-slate-500">Administrator account overview.</p><section className="mt-7 max-w-2xl rounded-xl border border-slate-200 bg-white p-6"><h2 className="text-lg font-bold text-slate-900">Administrator access</h2><p className="mt-2 text-sm leading-6 text-slate-600">You are signed in with administrator permissions. Listing management actions are available while browsing the platform.</p><p className="mt-4 text-sm text-slate-700">Signed in as <strong>{user?.email}</strong></p></section></div>;
}
