import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api/Client";
import { getListingTypeLabel } from "../utils/listingHelpers";

export default function MyListings() {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    api("/listings/mine")
      .then((data) => setListings(Array.isArray(data.listings) ? data.listings : []))
      .catch((err) => setError(err.message || "Unable to load your listings."))
      .finally(() => setLoading(false));
  }, []);

  async function handleDelete(id) {
    if (!window.confirm("Are you sure you want to delete this listing?")) return;
    try {
      await api(`/listings/${id}`, { method: "DELETE" });
      setListings((current) => current.filter((item) => item.id !== id));
    } catch (err) {
      setError(err.message || "Unable to delete listing.");
    }
  }

  return (
    <main className="mx-auto max-w-5xl px-5 py-10">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <Link to="/dashboard" className="text-sm font-medium text-brand-700 hover:underline">← Back to Browse</Link>
          <h1 className="mt-3 text-2xl font-bold text-slate-900">My Listings</h1>
          <p className="mt-1 text-sm text-slate-500">Manage the tools and skills you have shared.</p>
        </div>
        <Link to="/listings/new" className="rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-700">+ Post a Listing</Link>
      </div>

      {error && <p role="alert" className="mt-5 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">{error}</p>}
      {loading && <p className="mt-6 text-sm text-slate-500">Loading your listings...</p>}
      {!loading && !error && listings.length === 0 && (
        <div className="mt-6 rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center">
          <p className="font-semibold text-slate-900">You haven't posted any listings yet.</p>
          <Link to="/listings/new" className="mt-3 inline-flex text-sm font-semibold text-brand-700 hover:underline">Create your first listing</Link>
        </div>
      )}
      {!loading && listings.length > 0 && (
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {listings.map((item) => (
            <article key={item.id} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-start justify-between gap-3">
                <h2 className="font-semibold text-slate-900">{item.title}</h2>
                <span className="rounded-full bg-brand-50 px-2.5 py-1 text-xs font-semibold uppercase text-brand-700">{getListingTypeLabel(item.listing_type)}</span>
              </div>
              <p className="mt-2 text-sm text-slate-600">{item.description}</p>
              <p className="mt-3 text-xs text-slate-500">{item.category}{item.location ? ` · ${item.location}` : ""}</p>
              <div className="mt-4 flex gap-2">
                <Link to={`/listings/${item.id}/edit`} className="rounded-md border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50">Edit</Link>
                <button onClick={() => handleDelete(item.id)} className="rounded-md border border-red-200 px-3 py-1.5 text-sm font-medium text-red-700 hover:bg-red-50">Delete</button>
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}
