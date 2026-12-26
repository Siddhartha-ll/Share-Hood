
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api/Client";
import { getListingTypeLabel } from "../utils/listingHelpers";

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

function ListingImage({ item }) {
  const [imageFailed, setImageFailed] = useState(false);

  if (!item.image_path || imageFailed) {
    return (
      <div className="flex h-48 w-full items-center justify-center bg-slate-50 text-sm text-slate-400">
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
      className="h-48 w-full bg-slate-50 object-cover"
    />
  );
}

export default function MyListings() {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    api("/listings/mine")
      .then((data) => {
        if (active) {
          setListings(
            Array.isArray(data.listings) ? data.listings : []
          );
        }
      })
      .catch((err) => {
        if (active) {
          setError(err.message || "Unable to load your listings.");
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  async function handleDelete(id) {
    if (!window.confirm("Are you sure you want to delete this listing?")) {
      return;
    }

    setError("");

    try {
      await api(`/listings/${id}`, {
        method: "DELETE",
      });

      setListings((current) =>
        current.filter((item) => Number(item.id) !== Number(id))
      );
    } catch (err) {
      setError(err.message || "Unable to delete listing.");
    }
  }

  return (
    <main className="mx-auto w-full max-w-[1600px] px-2 py-4 sm:px-0 sm:py-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <Link
            to="/dashboard"
            className="text-sm font-medium text-brand-700 hover:underline"
          >
            ← Back to Browse
          </Link>

          <h1 className="mt-3 text-2xl font-bold text-slate-900">
            My Listings
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Manage the tools and skills you have shared.
          </p>
        </div>

        <Link
          to="/listings/new"
          className="rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-700"
        >
          + Post a Listing
        </Link>
      </div>

      {error && (
        <p
          role="alert"
          className="mt-5 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700"
        >
          {error}
        </p>
      )}

      {loading && (
        <p className="mt-6 text-sm text-slate-500">
          Loading your listings...
        </p>
      )}

      {!loading && listings.length === 0 && !error && (
        <div className="mt-6 rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center">
          <h2 className="font-semibold text-slate-900">
            You haven't posted any listings yet.
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Share a tool or skill with your community to get started.
          </p>

          <Link
            to="/listings/new"
            className="mt-3 inline-flex text-sm font-semibold text-brand-700 hover:underline"
          >
            Create your first listing
          </Link>
        </div>
      )}

      {!loading && listings.length > 0 && (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {listings.map((item) => (
            <article
              key={item.id}
              className="flex min-w-0 flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
            >
              <ListingImage item={item} />

              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-start justify-between gap-3">
                  <h2 className="break-words font-semibold text-slate-900">
                    {item.title}
                  </h2>

                  <span className="shrink-0 rounded-full bg-brand-50 px-2.5 py-1 text-xs font-semibold uppercase text-brand-700">
                    {getListingTypeLabel(item.listing_type)}
                  </span>
                </div>

                <p className="mt-2 whitespace-pre-line text-sm leading-6 text-slate-600">
                  {item.description}
                </p>

                <p className="mt-3 text-xs text-slate-500">
                  {item.category}
                  {item.location ? ` · ${item.location}` : ""}
                </p>

                <div className="mt-auto flex gap-2 border-t border-slate-100 pt-4">
                  <Link
                    to={`/listings/${item.id}/edit`}
                    className="rounded-md border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
                  >
                    Edit
                  </Link>

                  <button
                    type="button"
                    onClick={() => handleDelete(item.id)}
                    className="rounded-md border border-red-200 px-3 py-1.5 text-sm font-medium text-red-700 hover:bg-red-50"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}
