import { Link, Navigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
export default function Admin() {
  const { user } = useAuth();
  if (user?.role !== "admin") return <Navigate to="/dashboard" replace />;
  return <div className="w-full"><h1 className="text-2xl font-bold text-slate-900">Administration</h1><p className="mt-1 text-sm text-slate-500">Manage listings across the Share Hood community.</p><section className="mt-7 w-full max-w-3xl rounded-xl border border-slate-200 bg-white p-6"><h2 className="text-lg font-bold text-slate-900">Listing management</h2><p className="mt-2 text-sm leading-6 text-slate-600">Administrators can create listings and edit or delete any listing from the Browse page. Regular users can manage only their own listings.</p><div className="mt-5 flex flex-wrap gap-3"><Link to="/listings/new" className="rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white">Create a listing</Link><Link to="/dashboard" className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700">Manage all listings</Link></div></section></div>;
}
