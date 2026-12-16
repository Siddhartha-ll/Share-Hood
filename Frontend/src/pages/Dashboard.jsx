import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { api } from "../api/Client";
import { canManageListing, countListingsByType, getListingTypeLabel } from "../utils/listingHelpers";

function SummaryCard({ label, value, detail }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white px-5 py-4 shadow-sm">
      <p className="text-2xl font-bold text-slate-900">{value}</p>
      <p className="mt-1 text-sm font-medium text-slate-700">{label}</p>
      {detail && <p className="mt-0.5 text-xs text-slate-500">{detail}</p>}
    </div>
  );
}

export default function Dashboard() {
  const { user, logout } = useAuth();
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState(null);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");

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

  useEffect(() => { loadListings(); }, [loadListings]);

  const categories = useMemo(
    () => [...new Set(listings.map((item) => item.category).filter(Boolean))].sort(),
    [listings],
  );

  const filteredListings = useMemo(() => {
    const term = search.trim().toLowerCase();
    return listings.filter((item) => {
      const matchesSearch = !term || [item.title, item.description, item.category, item.location, item.owner_name]
        .some((value) => String(value || "").toLowerCase().includes(term));
      const matchesCategory = categoryFilter === "all" || item.category === categoryFilter;
      const matchesType = typeFilter === "all" || item.listing_type === typeFilter;
      return matchesSearch && matchesCategory && matchesType;
    });
  }, [listings, search, categoryFilter, typeFilter]);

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

  return (
    <div className="min-h-screen bg-slate-100 md:flex">
      <aside className="flex w-full shrink-0 flex-col bg-slate-900 px-4 py-5 text-white md:min-h-screen md:w-56">
        <div className="mb-8 px-2 text-xl font-bold tracking-tight">ShareHood</div>
        <nav aria-label="Dashboard navigation">
          <Link to="/dashboard" className="flex items-center gap-3 rounded-lg bg-blue-600 px-4 py-3 text-sm font-semibold text-white shadow-sm">
            <span aria-hidden="true">⌕</span> Browse
          </Link>
        </nav>
        <div className="mt-auto hidden px-2 pt-8 text-xs text-slate-400 md:block">Share Hood Community</div>
      </aside>

      <main className="min-w-0 flex-1 px-5 py-7 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-6xl">
          <header className="mb-7 flex flex-wrap items-start justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-slate-900">Browse Listings</h1>
              <p className="mt-1 text-sm text-slate-500">Tools and skills your neighbors are offering to lend or teach.</p>
              <p className="mt-2 text-xs text-slate-500">Welcome, {user?.name || "Member"} · {user?.role || "member"}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link to="/my-listings" className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50">My Listings</Link>
              <Link to="/listings/new" className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700">+ Post a Listing</Link>
              <button onClick={logout} className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50">Log out</button>
            </div>
          </header>

          <section className="grid max-w-3xl gap-3 sm:grid-cols-2" aria-label="Listing statistics">
            <SummaryCard label="Total Listings" value={loading ? "—" : listings.length} />
            <SummaryCard label="Tools / Skills" value={loading ? "—" : `${countListingsByType(listings, "tool")} / ${countListingsByType(listings, "skill")}`} />
            <SummaryCard label="Categories" value={loading ? "—" : categories.length} />
          </section>

          <section className="mt-7" aria-label="Filter listings">
            <div className="grid gap-3 md:grid-cols-[minmax(220px,1fr)_200px_180px]">
              <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search by title, description, owner..." aria-label="Search listings" className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100" />
              <select value={categoryFilter} onChange={(event) => setCategoryFilter(event.target.value)} aria-label="Filter by category" className="rounded-lg border border-slate-200 bg-white px-3 py-3 text-sm text-slate-700 outline-none focus:border-blue-500">
                <option value="all">All categories</option>
                {categories.map((category) => <option key={category} value={category}>{category}</option>)}
              </select>
              <select value={typeFilter} onChange={(event) => setTypeFilter(event.target.value)} aria-label="Filter by listing type" className="rounded-lg border border-slate-200 bg-white px-3 py-3 text-sm text-slate-700 outline-none focus:border-blue-500">
                <option value="all">All types</option><option value="tool">Tools</option><option value="skill">Skills</option>
              </select>
            </div>
          </section>

          {error && <p role="alert" className="mt-5 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">{error}</p>}
          {loading && <p className="mt-5 rounded-xl border border-slate-200 bg-white p-5 text-sm text-slate-500">Loading listings...</p>}
          {!loading && !error && filteredListings.length === 0 && (
            <div className="mt-5 rounded-xl border border-dashed border-slate-300 bg-white px-5 py-10 text-center">
              <h2 className="font-semibold text-slate-900">{listings.length ? "No matching listings" : "No listings yet"}</h2>
              <p className="mt-1 text-sm text-slate-500">{listings.length ? "Try changing your search or filters." : "Be the first to share something with your community."}</p>
              {!listings.length && <Link to="/listings/new" className="mt-4 inline-flex rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white">Post a Listing</Link>}
            </div>
          )}
          {!loading && filteredListings.length > 0 && (
            <section className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3" aria-label="Available listings">
              {filteredListings.map((item) => (
                <article key={item.id} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
                  <div className="flex items-start justify-between gap-3">
                    <h2 className="font-semibold text-slate-900">{item.title}</h2>
                    <span className="shrink-0 rounded-full bg-blue-50 px-2.5 py-1 text-xs font-semibold uppercase text-blue-700">{getListingTypeLabel(item.listing_type)}</span>
                  </div>
                  <p className="mt-2 line-clamp-3 text-sm text-slate-600">{item.description}</p>
                  <p className="mt-3 text-xs text-slate-500">{item.category}{item.location ? ` · ${item.location}` : ""}{item.owner_name ? ` · by ${item.owner_name}` : ""}</p>
                  {canManageListing(item, user) && <div className="mt-4 flex gap-2 border-t border-slate-100 pt-3">
                    <Link to={`/listings/${item.id}/edit`} className="rounded-md border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50">Edit</Link>
                    <button onClick={() => handleDelete(item.id)} disabled={deletingId === item.id} className="rounded-md border border-red-200 px-3 py-1.5 text-sm font-medium text-red-700 hover:bg-red-50 disabled:opacity-50">{deletingId === item.id ? "Deleting..." : "Delete"}</button>
                  </div>}
                </article>
              ))}
            </section>
          )}
          <p className="mt-8 text-xs text-slate-500">Member since {user?.created_at ? new Date(user.created_at).toLocaleDateString() : "Not available"}</p>
        </div>
      </main>
    </div>
  );
}
