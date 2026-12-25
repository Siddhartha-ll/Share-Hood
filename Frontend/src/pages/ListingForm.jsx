
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { api } from "../api/Client";
import MyListings from "./MyListings";

const initialForm = {
  title: "",
  description: "",
  category: "",
  listing_type: "tool",
  location: "",
};

export default function ListingForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const editing = Boolean(id);

  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(editing);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [errors, setErrors] = useState({});
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    if (!editing) return;

    api(`/listings/${id}`)
      .then(({ listing }) =>
        setForm({
          title: listing.title || "",
          description: listing.description || "",
          category: listing.category || "",
          listing_type: listing.listing_type || "tool",
          location: listing.location || "",
        })
      )
      .catch((err) =>
        setError(err.message || "Unable to load listing.")
      )
      .finally(() => setLoading(false));
  }, [editing, id]);

  function handleChange(event) {
    setForm((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
  }

  function validate() {
    const next = {};

    if (form.title.trim().length < 3) {
      next.title = "Title must be at least 3 characters.";
    }

    if (form.description.trim().length < 10) {
      next.description = "Description must be at least 10 characters.";
    }

    if (!form.category.trim()) {
      next.category = "Category is required.";
    }

    if (!["tool", "skill"].includes(form.listing_type)) {
      next.listing_type = "Choose a listing type.";
    }

    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    if (!validate()) return;

    setSubmitting(true);

    try {
      const endpoint = editing ? `/listings/${id}` : "/listings";

      await api(endpoint, {
        method: editing ? "PUT" : "POST",
        body: JSON.stringify({
          ...form,
          title: form.title.trim(),
          description: form.description.trim(),
          category: form.category.trim(),
          location: form.location.trim(),
        }),
      });

      if (editing) {
        navigate("/listings/new");
      } else {
        setForm(initialForm);
        setErrors({});
        setRefreshKey((current) => current + 1);
      }
    } catch (err) {
      setError(err.message || "Unable to save listing.");
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) {
    return (
      <p className="py-10 text-slate-600">
        Loading listing...
      </p>
    );
  }

  return (
    <div className="w-full">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-2xl font-bold text-slate-900">
          {editing ? "Edit listing" : "Post a listing"}
        </h1>

        <p className="mt-1 text-sm text-slate-500">
          Share a tool or skill with your local community.
        </p>

        {error && (
          <p
            role="alert"
            className="mt-5 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700"
          >
            {error}
          </p>
        )}

        <form
          onSubmit={handleSubmit}
          className="mt-6 space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
        >
          <div>
            <label
              htmlFor="title"
              className="mb-1 block text-sm font-medium text-slate-700"
            >
              Listing title
            </label>

            <input
              id="title"
              name="title"
              value={form.title}
              onChange={handleChange}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-600"
              placeholder="e.g. Electric drill"
            />

            {errors.title && (
              <p className="mt-1 text-sm text-red-600">
                {errors.title}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="description"
              className="mb-1 block text-sm font-medium text-slate-700"
            >
              Description
            </label>

            <textarea
              id="description"
              name="description"
              rows="4"
              value={form.description}
              onChange={handleChange}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-600"
              placeholder="Describe what you are sharing and any useful details."
            />

            {errors.description && (
              <p className="mt-1 text-sm text-red-600">
                {errors.description}
              </p>
            )}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="category"
                className="mb-1 block text-sm font-medium text-slate-700"
              >
                Category
              </label>

              <input
                id="category"
                name="category"
                value={form.category}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-600"
                placeholder="e.g. Power tools"
              />

              {errors.category && (
                <p className="mt-1 text-sm text-red-600">
                  {errors.category}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="listing_type"
                className="mb-1 block text-sm font-medium text-slate-700"
              >
                Type
              </label>

              <select
                id="listing_type"
                name="listing_type"
                value={form.listing_type}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 outline-none focus:border-blue-600"
              >
                <option value="tool">Tool</option>
                <option value="skill">Skill</option>
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="location"
              className="mb-1 block text-sm font-medium text-slate-700"
            >
              Location (optional)
            </label>

            <input
              id="location"
              name="location"
              value={form.location}
              onChange={handleChange}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-600"
              placeholder="e.g. Budhanilkantha"
            />
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="submit"
              disabled={submitting}
              className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
            >
              {submitting
                ? "Saving..."
                : editing
                  ? "Save changes"
                  : "Publish listing"}
            </button>

            <Link
              to="/dashboard"
              className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </Link>
          </div>
        </form>
      </div>

      {!editing && (
        <div className="mt-10 border-t border-slate-200 pt-8">
          <MyListings key={refreshKey} />
        </div>
      )}
    </div>
  );
}
