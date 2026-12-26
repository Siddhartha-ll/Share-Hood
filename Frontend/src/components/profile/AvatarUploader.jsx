
import { useRef, useState } from "react";
import Avatar from "../ui/Avatar";
import { uploadAvatar } from "../../api/profile";

export default function AvatarUploader({ user, onUpdated }) {
  const inputRef = useRef(null);

  const [file, setFile] = useState(null);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  function chooseFile(event) {
    const selected = event.target.files?.[0] || null;

    setError("");
    setFile(null);

    if (!selected) return;

    if (
      !["image/jpeg", "image/png", "image/webp"].includes(
        selected.type,
      )
    ) {
      setError("Choose a JPG, PNG or WEBP image.");
      event.target.value = "";
      return;
    }

    if (selected.size > 2 * 1024 * 1024) {
      setError("The image must be 2 MB or smaller.");
      event.target.value = "";
      return;
    }

    setFile(selected);
  }

  async function submit(event) {
    event.preventDefault();

    if (!file || saving) {
      setError("Choose an image first.");
      return;
    }

    setSaving(true);
    setError("");

    try {
      const data = await uploadAvatar(file);

      if (!data?.user) {
        throw new Error("The server did not return updated profile information.");
      }

      await onUpdated(data.user);

      setFile(null);

      if (inputRef.current) {
        inputRef.current.value = "";
      }
    } catch (err) {
      setError(err.message || "Unable to upload image.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
      <Avatar user={user} size="lg" />

      <form onSubmit={submit} className="min-w-0 flex-1">
        <label
          htmlFor="avatar-file"
          className="block text-sm font-semibold text-slate-800"
        >
          Profile picture{" "}
          {user?.role === "user" && (
            <span className="text-red-600">Required</span>
          )}
        </label>

        <p className="mt-1 text-xs leading-5 text-slate-500">
          JPG, PNG or WEBP. Maximum file size: 2 MB.
        </p>

        <input
          ref={inputRef}
          id="avatar-file"
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={chooseFile}
          className="mt-3 block w-full text-sm text-slate-600 file:mr-3 file:rounded-md file:border-0 file:bg-slate-100 file:px-3 file:py-2 file:text-sm file:font-semibold file:text-slate-700"
        />

        {error && (
          <p role="alert" className="mt-2 text-sm text-red-600">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={!file || saving}
          className="mt-3 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {saving ? "Uploading..." : "Upload picture"}
        </button>
      </form>
    </div>
  );
}
