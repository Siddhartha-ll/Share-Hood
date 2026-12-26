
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

  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState("");
  const [existingImage, setExistingImage] = useState("");
  const [removeExistingImage, setRemoveExistingImage] = useState(false);

  useEffect(() => {
    if (!editing) return;

    let active = true;

    api(`/listings/${id}`)
      .then(({ listing }) => {
        if (!active) return;

        setForm({
          title: listing.title || "",
          description: listing.description || "",
          category: listing.category || "",
          listing_type: listing.listing_type || "tool",
          location: listing.location || "",
        });

        setExistingImage(listing.image_path || "");
      })
      .catch((err) => {
        if (active) {
          setError(err.message || "Unable to load listing.");
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [editing, id]);

  useEffect(() => {
    if (!imageFile) {
      setImagePreview("");
      return;
    }

    const objectUrl = URL.createObjectURL(imageFile);
    setImagePreview(objectUrl);

    return () => URL.revokeObjectURL(objectUrl);
  }, [imageFile]);

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((current) => ({
      ...current,
      [name]: value,
    }));

    setErrors((current) => ({
      ...current,
      [name]: "",
    }));
  }

  function handleImageChange(event) {
    const file = event.target.files?.[0];

    if (!file) return;

    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

    if (!allowedTypes.includes(file.type)) {
      setError("Only JPG, PNG and WEBP images are allowed.");
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Image size must not exceed 5 MB.");
      event.target.value = "";
      return;
    }

    setError("");
    setImageFile(file);
    setRemoveExistingImage(false);
  }

  function removeSelectedImage() {
    setImageFile(null);

    const input = document.getElementById("listing-image");

    if (input) input.value = "";
  }

  function handleRemoveExistingImage() {
    setRemoveExistingImage(true);
    setImageFile(null);

    const input = document.getElementById("listing-image");

    if (input) input.value = "";
  }

  function validate() {
    const next = {};

    if (form.title.trim().length < 3) {
      next.title = "Title must be at least 3 characters.";
    }

    if (form.title.trim().length > 150) {
      next.title = "Title cannot exceed 150 characters.";
    }

    if (form.description.trim().length < 10) {
      next.description = "Description must be at least 10 characters.";
    }

    if (!form.category.trim()) {
      next.category = "Category is required.";
    }

    if (form.category.trim().length > 100) {
      next.category = "Category cannot exceed 100 characters.";
    }

    if (!["tool", "skill"].includes(form.listing_type)) {
      next.listing_type = "Choose a valid listing type.";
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

      const formData = new FormData();

      formData.append("title", form.title.trim());
      formData.append("description", form.description.trim());
      formData.append("category", form.category.trim());
      formData.append("listing_type", form.listing_type);
      formData.append("location", form.location.trim());

      if (imageFile) {
        formData.append("image", imageFile);
      }

      if (editing && removeExistingImage && !imageFile) {
        formData.append("remove_image", "true");
      }

      await api(endpoint, {
        method: editing ? "PUT" : "POST",
        body: formData,
      });

      if (editing) {
        navigate("/listings/new");
      } else {
        setForm(initialForm);
        setImageFile(null);
        setExistingImage("");
        setRemoveExistingImage(false);
        setErrors({});
        setError("");

        const input = document.getElementById("listing-image");

        if (input) input.value = "";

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

  const currentImage = imagePreview
    ? imagePreview
    : existingImage && !removeExistingImage
      ? getImageUrl(existingImage)
      : "";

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
          encType="multipart/form-data"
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
              maxLength={150}
              required
              className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-[#39745d]"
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
              required
              className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-[#39745d]"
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
                maxLength={100}
                required
                className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-[#39745d]"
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
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 outline-none focus:border-[#39745d]"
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
              className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-[#39745d]"
              placeholder="e.g. Budhanilkantha"
            />
          </div>

          <div>
            <label
              htmlFor="listing-image"
              className="mb-1 block text-sm font-medium text-slate-700"
            >
              Listing image (optional)
            </label>

            <p className="mb-3 text-xs text-slate-500">
              Upload one JPG, PNG or WEBP image. Maximum size: 5 MB.
            </p>

            <input
              id="listing-image"
              name="image"
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleImageChange}
              className="block w-full rounded-lg border border-slate-300 bg-white p-2 text-sm text-slate-600 file:mr-3 file:rounded-md file:border-0 file:bg-[#edf5f0] file:px-3 file:py-2 file:font-medium file:text-[#39745d]"
            />

            {currentImage && (
              <div className="mt-4 overflow-hidden rounded-xl border border-slate-200">
                <img
                  src={currentImage}
                  alt="Listing preview"
                  className="max-h-72 w-full bg-slate-50 object-contain"
                />

                <div className="flex flex-wrap gap-3 border-t border-slate-200 p-3">
                  {imageFile && (
                    <button
                      type="button"
                      onClick={removeSelectedImage}
                      className="text-sm font-medium text-red-700 hover:underline"
                    >
                      Remove selected image
                    </button>
                  )}

                  {!imageFile && existingImage && !removeExistingImage && (
                    <button
                      type="button"
                      onClick={handleRemoveExistingImage}
                      className="text-sm font-medium text-red-700 hover:underline"
                    >
                      Remove current image
                    </button>
                  )}
                </div>
              </div>
            )}

            {editing && removeExistingImage && !imageFile && (
              <p className="mt-2 text-sm text-amber-700">
                The existing image will be removed when you save changes.
              </p>
            )}
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="submit"
              disabled={submitting}
              className="rounded-lg bg-[#39745d] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#2f604c] disabled:cursor-not-allowed disabled:opacity-60"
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
