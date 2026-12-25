import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { api } from "../api/Client";
import { canManageListing, countListingsByType, getListingTypeLabel } from "../utils/listingHelpers";

function SummaryCard({ label, value }) {
  return <div className="rounded-xl border border-slate-200 bg-white px-5 py-4"><p className="text-2xl font-bold text-slate-900">{value}</p><p className="mt-1 text-sm font-medium text-slate-600">{label}</p></div>;
}

export default function Dashboard() {
  const { user } = useAuth();
  const [listings, setListings] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [requestedIds, setRequestedIds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");

  const loadListings = useCallback(async () => {
    setLoading(true); setError("");
    try {
      const [listingData, favoriteData, requestData] = await Promise.all([
        api("/listings"), api("/community/favorites"), api("/community/requests"),
      ]);
      setListings(Array.isArray(listingData.listings) ? listingData.listings : []);
      setFavorites((favoriteData.favorites || []).map((item) => Number(item.id)));
      setRequestedIds((requestData.requests || []).filter((item) => Number(item.requester_id) === Number(user?.id)).map((item) => Number(item.listing_id)));
    } catch (err) { setError(err.message || "Unable to load listings."); }
    finally { setLoading(false); }
  }, [user?.id]);

  useEffect(() => { loadListings(); }, [loadListings]);
  const categories = useMemo(() => [...new Set(listings.map((item) => item.category).filter(Boolean))].sort(), [listings]);
  const filteredListings = useMemo(() => {
    const term = search.trim().toLowerCase();
    return listings.filter((item) => {
      const matchesSearch = !term || [item.title, item.description, item.category, item.location, item.owner_name].some((value) => String(value || "").toLowerCase().includes(term));
      return matchesSearch && (categoryFilter === "all" || item.category === categoryFilter) && (typeFilter === "all" || item.listing_type === typeFilter);
    });
  }, [listings, search, categoryFilter, typeFilter]);

  async function toggleFavorite(item) {
    try {
      if (favorites.includes(Number(item.id))) {
        await api(`/community/favorites/${item.id}`, { method: "DELETE" });
        setFavorites((current) => current.filter((id) => id !== Number(item.id)));
      } else {
        await api(`/community/favorites/${item.id}`, { method: "POST" });
        setFavorites((current) => [...current, Number(item.id)]);
      }
    } catch (err) { setError(err.message || "Unable to update favorites."); }
  }

  async function sendRequest(item) {
    const message = window.prompt(`Write a short message to ${item.owner_name || "the owner"}:`, "Hi, I am interested in this listing. Is it available?");
    if (message === null) return;
    try {
      await api(`/community/requests/${item.id}`, { method: "POST", body: JSON.stringify({ message }) });
      setRequestedIds((current) => [...current, Number(item.id)]);
    } catch (err) { setError(err.message || "Unable to send request."); }
  }

  async function handleDelete(id) {
    if (!window.confirm("Delete this listing?")) return;
    try { await api(`/listings/${id}`, { method: "DELETE" }); setListings((current) => current.filter((item) => item.id !== id)); }
    catch (err) { setError(err.message || "Unable to delete listing."); }
  }

  return (
    <div>
      <header className="mb-7">
        <h1 className="text-2xl font-bold text-slate-900">Browse Listings</h1>
        <p className="mt-1 text-sm text-slate-500">Find tools and skills shared by people in your area.</p>
        <p className="mt-2 text-sm text-slate-600">Welcome, {user?.name || "Member"}</p>
      </header>
      <section className="grid max-w-3xl gap-3 sm:grid-cols-3" aria-label="Listing statistics">
        <SummaryCard label="Total listings" value={loading ? "—" : listings.length} />
        <SummaryCard label="Tools" value={loading ? "—" : countListingsByType(listings, "tool")} />
        <SummaryCard label="Skills" value={loading ? "—" : countListingsByType(listings, "skill")} />
      </section>
      <section className="mt-7" aria-label="Filter listings">
        <div className="grid gap-3 md:grid-cols-[minmax(220px,1fr)_200px_180px]">
          <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search listings" aria-label="Search listings" className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100" />
          <select value={categoryFilter} onChange={(event) => setCategoryFilter(event.target.value)} aria-label="Filter by category" className="rounded-lg border border-slate-200 bg-white px-3 py-3 text-sm text-slate-700 outline-none focus:border-blue-500"><option value="all">All categories</option>{categories.map((category) => <option key={category} value={category}>{category}</option>)}</select>
          <select value={typeFilter} onChange={(event) => setTypeFilter(event.target.value)} aria-label="Filter by listing type" className="rounded-lg border border-slate-200 bg-white px-3 py-3 text-sm text-slate-700 outline-none focus:border-blue-500"><option value="all">All types</option><option value="tool">Tools</option><option value="skill">Skills</option></select>
        </div>
      </section>
      {error && <p role="alert" className="mt-5 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">{error}</p>}
      {loading && <p className="mt-5 rounded-xl border border-slate-200 bg-white p-5 text-sm text-slate-500">Loading listings...</p>}
      {!loading && !error && filteredListings.length === 0 && <div className="mt-5 rounded-xl border border-slate-200 bg-white px-5 py-10 text-center"><h2 className="font-semibold text-slate-900">{listings.length ? "No matching listings" : "No listings yet"}</h2><p className="mt-1 text-sm text-slate-500">{listings.length ? "Try a different search or filter." : "Be the first to share something with your community."}</p>{!listings.length && <Link to="/listings/new" className="mt-4 inline-flex rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white">Post a Listing</Link>}</div>}
      {!loading && filteredListings.length > 0 && <section className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3" aria-label="Available listings">
        {filteredListings.map((item) => <article key={item.id} className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-start justify-between gap-3"><h2 className="font-semibold text-slate-900">{item.title}</h2><span className="shrink-0 rounded-md bg-blue-50 px-2.5 py-1 text-xs font-semibold uppercase text-blue-700">{getListingTypeLabel(item.listing_type)}</span></div>
          <p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-600">{item.description}</p>
          <p className="mt-3 text-xs text-slate-500">{item.category}{item.location ? ` · ${item.location}` : ""}{item.owner_name ? ` · by ${item.owner_name}` : ""}</p>
          <div className="mt-4 flex flex-wrap gap-2 border-t border-slate-100 pt-3">
            {canManageListing(item, user) ? <><Link to={`/listings/${item.id}/edit`} className="rounded-md border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700">Edit</Link><button onClick={() => handleDelete(item.id)} className="rounded-md border border-red-200 px-3 py-2 text-sm font-medium text-red-700">Delete</button></> : <><button onClick={() => toggleFavorite(item)} className="rounded-md border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700">{favorites.includes(Number(item.id)) ? "Remove favorite" : "Add to favorites"}</button><button onClick={() => sendRequest(item)} disabled={requestedIds.includes(Number(item.id))} className="rounded-md bg-blue-600 px-3 py-2 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:bg-slate-300">{requestedIds.includes(Number(item.id)) ? "Request sent" : "Request"}</button></>}
          </div>
        </article>)}
      </section>}
      <p className="mt-8 text-xs text-slate-500">Member since {user?.created_at ? new Date(user.created_at).toLocaleDateString() : "Not available"}</p>
    </div>
  );
}
