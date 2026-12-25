import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api/Client";

export default function Favorites() {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => {
    api("/community/favorites").then((data) => setFavorites(data.favorites || []))
      .catch((err) => setError(err.message || "Unable to load favorites."))
      .finally(() => setLoading(false));
  }, []);
  async function remove(id) {
    try { await api(`/community/favorites/${id}`, { method: "DELETE" }); setFavorites((items) => items.filter((item) => Number(item.id) !== Number(id))); }
    catch (err) { setError(err.message || "Unable to remove favorite."); }
  }
  async function request(item) {
    const message = window.prompt("Write a short message to the listing owner:", "Hi, I am interested in this listing. Is it available?");
    if (message === null) return;
    try { await api(`/community/requests/${item.id}`, { method: "POST", body: JSON.stringify({ message }) }); setError(""); window.alert("Your request has been sent."); }
    catch (err) { setError(err.message || "Unable to send request."); }
  }
  return <div>
    <h1 className="text-2xl font-bold text-slate-900">Favorites</h1>
    <p className="mt-1 text-sm text-slate-500">Listings you have saved for later.</p>
    {error && <p role="alert" className="mt-5 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">{error}</p>}
    {loading && <p className="mt-6 text-sm text-slate-500">Loading favorites...</p>}
    {!loading && !favorites.length && <div className="mt-8 rounded-xl border border-slate-200 bg-white px-6 py-14 text-center"><h2 className="text-2xl font-bold tracking-tight text-slate-900">No favourites yet</h2><p className="mx-auto mt-3 max-w-md text-base leading-7 text-slate-600">Start browsing and add your favourites to keep the listings you like in one place.</p><Link to="/dashboard" className="mt-6 inline-flex rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700">Browse listings</Link></div>}
    {!loading && favorites.length > 0 && <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{favorites.map((item) => <article key={item.id} className="rounded-xl border border-slate-200 bg-white p-5"><h2 className="font-semibold text-slate-900">{item.title}</h2><p className="mt-2 text-sm leading-6 text-slate-600">{item.description}</p><p className="mt-3 text-xs text-slate-500">{item.category}{item.location ? ` · ${item.location}` : ""} · by {item.owner_name}</p><div className="mt-4 flex gap-2 border-t border-slate-100 pt-3"><button onClick={() => request(item)} className="rounded-md bg-blue-600 px-3 py-2 text-sm font-semibold text-white">Request</button><button onClick={() => remove(item.id)} className="rounded-md border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700">Remove</button></div></article>)}</div>}
  </div>;
}
