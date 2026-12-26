
import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { api } from "../api/Client";
import {
  canManageListing,
  countListingsByType,
  getListingTypeLabel,
} from "../utils/listingHelpers";

const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:8000/api";

const SERVER_BASE_URL = API_BASE_URL.replace(/\/api\/?$/, "");

function getImageUrl(imagePath) {
  if (!imagePath) return "";

  if (imagePath.startsWith("http://") || imagePath.startsWith("https://")) {
    return imagePath;
  }

  return `${SERVER_BASE_URL}${imagePath.startsWith("/") ? "" : "/"}${imagePath}`;
}

function Summary({ label, value }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white px-5 py-4">
      <p className="text-2xl font-bold text-slate-900">{value}</p>
      <p className="mt-1 text-sm text-slate-600">{label}</p>
    </div>
  );
}

function ListingImage({ item }) {
  const [imageFailed, setImageFailed] = useState(false);

  if (!item.image_path || imageFailed) {
    return (
      <div className="flex h-40 w-full items-center justify-center bg-slate-50 text-sm text-slate-400">
        No image available
      </div>
    );
  }

  return (
    <img
      src={getImageUrl(item.image_path)}
      alt={item.title || "Listing image"}
      loading="lazy"
      onError={() => setImageFailed(true)}
      className="h-52 w-full bg-slate-50 object-cover"
    />
  );
}

export default function Dashboard() {
  const { user } = useAuth();

  const [listings, setListings] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [requested, setRequested] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [type, setType] = useState("all");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const [listingData, favoriteData, requestData] = await Promise.all([
        api("/listings"),
        api("/community/favorites"),
        api("/community/requests"),
      ]);

      setListings(listingData.listings || []);

      setFavorites(
        (favoriteData.favorites || []).map((item) => Number(item.id))
      );

      setRequested(
        (requestData.requests || [])
          .filter(
            (item) => Number(item.requester_id) === Number(user?.id)
          )
          .map((item) => Number(item.listing_id))
      );
    } catch (err) {
      setError(err.message || "Unable to load listings.");
    } finally {
      setLoading(false);
    }
  }, [user?.id]);

  useEffect(() => {
    load();
  }, [load]);

  const categories = useMemo(
    () =>
      [...new Set(listings.map((item) => item.category).filter(Boolean))].sort(),
    [listings]
  );

  const visible = useMemo(() => {
    const term = search.trim().toLowerCase();

    return listings.filter(
      (item) =>
        (!term ||
          [
            item.title,
            item.description,
            item.category,
            item.location,
            item.owner_name,
          ].some((value) =>
            String(value || "").toLowerCase().includes(term)
          )) &&
        (category === "all" || item.category === category) &&
        (type === "all" || item.listing_type === type)
    );
  }, [listings, search, category, type]);

  async function toggleFavorite(item) {
    try {
      if (favorites.includes(Number(item.id))) {
        await api(`/community/favorites/${item.id}`, {
          method: "DELETE",
        });

        setFavorites((old) =>
          old.filter((id) => id !== Number(item.id))
        );
      } else {
        await api(`/community/favorites/${item.id}`, {
          method: "POST",
        });

        setFavorites((old) => [...old, Number(item.id)]);
      }
    } catch (err) {
      setError(err.message || "Unable to update favorites.");
    }
  }

  async function sendRequest(item) {
    const message = window.prompt(
      "Write a short message to the listing owner:",
      "Hi, I am interested in this listing. Is it available?"
    );

    if (message === null) return;

    try {
      await api(`/community/requests/${item.id}`, {
        method: "POST",
        body: JSON.stringify({ message }),
      });

      setRequested((old) => [...old, Number(item.id)]);
    } catch (err) {
      setError(err.message || "Unable to send request.");
    }
  }

  async function removeListing(id) {
    if (!window.confirm("Delete this listing?")) return;

    try {
      await api(`/listings/${id}`, {
        method: "DELETE",
      });

      setListings((old) =>
        old.filter((item) => Number(item.id) !== Number(id))
      );
    } catch (err) {
      setError(err.message || "Unable to delete listing.");
    }
  }

  return (
    <div className="w-full">
      <header className="mb-7">
        <h1 className="text-2xl font-bold text-slate-900">
          Browse listings
        </h1>

        <p className="mt-1 text-sm text-slate-500">
          Find tools and skills shared by people in your area.
        </p>

        <p className="mt-2 text-sm text-slate-600">
          Welcome, {user?.name || "Member"}
        </p>
      </header>

      <section className="grid max-w-3xl gap-3 sm:grid-cols-3">
        <Summary
          label="Total listings"
          value={loading ? "—" : listings.length}
        />

        <Summary
          label="Tools"
          value={loading ? "—" : countListingsByType(listings, "tool")}
        />

        <Summary
          label="Skills"
          value={loading ? "—" : countListingsByType(listings, "skill")}
        />
      </section>

      <section className="mt-7 grid gap-3 md:grid-cols-[minmax(220px,1fr)_200px_180px]">
        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search listings"
          aria-label="Search listings"
          className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-[#39745d]"
        />

        <select
          value={category}
          onChange={(event) => setCategory(event.target.value)}
          aria-label="Filter by category"
          className="rounded-lg border border-slate-200 bg-white px-3 py-3 text-sm"
        >
          <option value="all">All categories</option>

          {categories.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>

        <select
          value={type}
          onChange={(event) => setType(event.target.value)}
          aria-label="Filter by listing type"
          className="rounded-lg border border-slate-200 bg-white px-3 py-3 text-sm"
        >
          <option value="all">All types</option>
          <option value="tool">Tools</option>
          <option value="skill">Skills</option>
        </select>
      </section>

      {error && (
        <p
          role="alert"
          className="mt-5 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700"
        >
          {error}
        </p>
      )}

      {loading && (
        <p className="mt-5 rounded-xl border border-slate-200 bg-white p-5 text-sm text-slate-500">
          Loading listings...
        </p>
      )}

      {!loading && visible.length === 0 && (
        <div className="mt-5 rounded-xl border border-slate-200 bg-white px-5 py-10 text-center">
          <h2 className="font-semibold text-slate-900">
            {listings.length ? "No matching listings" : "No listings yet"}
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            {listings.length
              ? "Try a different search or filter."
              : "Be the first to share something with your community."}
          </p>

          {!listings.length && (
            <Link
              to="/listings/new"
              className="mt-4 inline-flex rounded-lg bg-[#39745d] px-4 py-2 text-sm font-semibold text-white"
            >
              Post a listing
            </Link>
          )}
        </div>
      )}

      {!loading && visible.length > 0 && (
        <section className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {visible.map((item) => (
            <article
              key={item.id}
              className="flex min-w-0 flex-col overflow-hidden rounded-xl border border-slate-200 bg-white"
            >
              <ListingImage item={item} />

              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-start justify-between gap-3">
                  <h2 className="break-words font-semibold text-slate-900">
                    {item.title}
                  </h2>

                  <span className="shrink-0 rounded-md bg-[#edf5f0] px-2.5 py-1 text-xs font-semibold uppercase text-[#39745d]">
                    {getListingTypeLabel(item.listing_type)}
                  </span>
                </div>

                <p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-600">
                  {item.description}
                </p>

                <p className="mt-3 text-xs text-slate-500">
                  {item.category}
                  {item.location ? ` · ${item.location}` : ""}
                  {item.owner_name ? ` · by ${item.owner_name}` : ""}
                </p>

                <div className="mt-auto flex flex-wrap gap-2 border-t border-slate-100 pt-4">
                  {canManageListing(item, user) ? (
                    <>
                      <Link
                        to={`/listings/${item.id}/edit`}
                        className="rounded-md border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700"
                      >
                        Edit
                      </Link>

                      <button
                        type="button"
                        onClick={() => removeListing(item.id)}
                        className="rounded-md border border-red-200 px-3 py-2 text-sm font-medium text-red-700"
                      >
                        Delete
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        type="button"
                        onClick={() => toggleFavorite(item)}
                        className="rounded-md border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700"
                      >
                        {favorites.includes(Number(item.id))
                          ? "Remove favorite"
                          : "Add to favorites"}
                      </button>

                      <button
                        type="button"
                        disabled={requested.includes(Number(item.id))}
                        onClick={() => sendRequest(item)}
                        className="rounded-md bg-[#39745d] px-3 py-2 text-sm font-semibold text-white disabled:bg-slate-300"
                      >
                        {requested.includes(Number(item.id))
                          ? "Request sent"
                          : "Request"}
                      </button>
                    </>
                  )}
                </div>
              </div>
            </article>
          ))}
        </section>
      )}

      <p className="mt-8 text-xs text-slate-500">
        Member since{" "}
        {user?.created_at
          ? new Date(user.created_at).toLocaleDateString()
          : "Not available"}
      </p>
    </div>
  );
}
