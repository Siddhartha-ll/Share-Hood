import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { api } from "../api/Client";
import { canManageListing, countListingsByType, getListingTypeLabel } from "../utils/listingHelpers";

function SummaryCard({ label, value }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white px-5 py-4 shadow-sm">
      <p className="text-sm text-slate-500">{label}</p>
      <p className="mt-1 text-2xl font-bold text-slate-900">{value}</p>
    </div>
  );
}

export default function Dashboard() {
  const { user, logout } = useAuth();
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState(null);

  const loadListings = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await api("/listings");
      setListings(Array.isArray(data.listings) ? data.listings : []);
    } catch (err) {
      setError(err.message || "Unable to load listings.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadListings();
  }, [loadListings]);

  async function handleDelete(id) {
    if (!window.confirm("Delete this listing?")) return;
    setDeletingId(id);
    try {
      await api(`/listings/${id}`, { method: "DELETE" });
      setListings((current) => current.filter((item) => item.id !== id));
    } catch (err) {
      setError(err.message || "Unable to delete listing.");
    } finally {
      setDeletingId(null);
    }
  }

  const memberSince = user?.created_at
    ? new Date(user.created_at).toLocaleString()
    : "Not available";

  return (
    <div className="min-h-screen bg-slate-50 md:flex">
      <aside className="flex w-full shrink-0 flex-col bg-slate-900 px-4 py-5 text-white md:min-h-screen md:w-56">
        <div className="mb-8 px-2 text-xl font-bold tracking-tight">ShareHood</div>
        <nav aria-label="Dashboard navigation">
          <Link
            to="/dashboard"
            className="flex items-center gap-3 rounded-lg bg-brand-600 px-4 py-3 text-sm font-semibold text-white"
          >
            <span aria-hidden="true">⌕</span> Browse
          </Link>
        </nav>
        <div className="mt-auto hidden px-2 pt-8 text-xs text-slate-400 md:block">
          Share Hood Community
        </div>
      </aside>

      <main className="min-w-0 flex-1 px-5 py-7 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-6xl">
          <header className="mb-6 flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-brand-700">Share Hood</p>
              <h1 className="mt-1 text-2xl font-bold text-slate-900">Browse Listings</h1>
              <p className="mt-1 text-sm text-slate-500">
                Welcome, {user?.name || "Member"}. Find tools and skills shared by your community.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link to="/my-listings" className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50">
                My Listings
              </Link>
              <Link to="/listings/new" className="rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700">
                + Post a Listing
              </Link>
              <button onClick={logout} className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50">
                Log out
              </button>
            </div>
          </header>

          <section className="grid max-w-3xl gap-3 sm:grid-cols-3" aria-label="Account overview">
            <SummaryCard label="Total Listings" value={loading ? "—" : listings.length} />
            <SummaryCard label="Tools" value={loading ? "—" : countListingsByType(listings, "tool")} />
            <SummaryCard label="Skills" value={loading ? "—" : countListingsByType(listings, "skill")} />
          </section>

          <section className="mt-8">
            <div className="mb-4">
              <h2 className="text-lg font-semibold text-slate-900">Available in your community</h2>
              <p className="mt-1 text-sm text-slate-500">Browse tools and skills that members are offering to share.</p>
            </div>

            {error && <p role="alert" className="mb-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">{error}</p>}
            {loading && <p className="rounded-xl border border-slate-200 bg-white p-5 text-sm text-slate-500">Loading listings...</p>}
            {!loading && !error && listings.length === 0 && (
              <div className="rounded-xl border border-dashed border-slate-300 bg-white px-5 py-10 text-center">
                <h3 className="font-semibold text-slate-900">No listings yet</h3>
                <p className="mt-1 text-sm text-slate-500">Be the first to share something with your community.</p>
                <Link to="/listings/new" className="mt-4 inline-flex rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white">Post a Listing</Link>
              </div>
            )}

            {!loading && listings.length > 0 && (
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {listings.map((item) => (
                  <article key={item.id} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-semibold text-slate-900">{item.title}</h3>
                      <span className="rounded-full bg-brand-50 px-2.5 py-1 text-xs font-semibold uppercase text-brand-700">{getListingTypeLabel(item.listing_type)}</span>
                    </div>
                    <p className="mt-2 line-clamp-3 text-sm text-slate-600">{item.description}</p>
                    <p className="mt-3 text-xs text-slate-500">
                      {item.category} {item.location ? `· ${item.location}` : ""} · by {item.owner_name}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {canManageListing(item, user) && (
                        <>
                          <Link to={`/listings/${item.id}/edit`} className="rounded-md border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50">Edit</Link>
                          <button onClick={() => handleDelete(item.id)} disabled={deletingId === item.id} className="rounded-md border border-red-200 px-3 py-1.5 text-sm font-medium text-red-700 hover:bg-red-50 disabled:opacity-50">
                            {deletingId === item.id ? "Deleting..." : "Delete"}
                          </button>
                        </>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>

          <p className="mt-10 text-xs text-slate-500">Your account: {user?.role || "member"} · Member since {memberSince}</p>
        </div>
      </main>
    </div>
  );
}
