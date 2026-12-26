
import { useAuth } from "../hooks/useAuth";
import AvatarUploader from "../components/profile/AvatarUploader";
import { useLocation, Link } from "react-router-dom";

export default function Profile() {
  const { user, refreshUser } = useAuth();
  const location = useLocation();

  const requiresAvatar =
    user?.role === "user" && !user?.avatar_path;

  return (
    <div className="w-full">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Profile
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Manage your Share Hood account information.
          </p>
        </div>

        {!requiresAvatar && (
          <Link
            to="/dashboard"
            className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            Back to Browse
          </Link>
        )}
      </div>

      {requiresAvatar && (
        <div className="mt-5 rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm font-medium text-amber-900">
          Upload a profile picture to continue using Share Hood.
          This is required for user accounts.
        </div>
      )}

      <section className="mt-7 w-full max-w-3xl rounded-xl border border-slate-200 bg-white p-5 sm:p-7">
        <AvatarUploader
          user={user}
          onUpdated={refreshUser}
        />

        <div className="mt-7 border-t border-slate-100 pt-6">
          <h2 className="text-lg font-bold text-slate-900">
            Account details
          </h2>

          <dl className="mt-5 grid gap-5 sm:grid-cols-2">
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                Name
              </dt>
              <dd className="mt-1 break-words text-sm font-medium text-slate-800">
                {user?.name || "Not available"}
              </dd>
            </div>

            <div>
              <dt className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                Email
              </dt>
              <dd className="mt-1 break-all text-sm font-medium text-slate-800">
                {user?.email || "Not available"}
              </dd>
            </div>

            <div>
              <dt className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                Account type
              </dt>
              <dd className="mt-1 text-sm font-medium capitalize text-slate-800">
                {user?.role || "user"}
              </dd>
            </div>

            <div>
              <dt className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                Member since
              </dt>
              <dd className="mt-1 text-sm font-medium text-slate-800">
                {user?.created_at
                  ? new Date(user.created_at).toLocaleDateString()
                  : "Not available"}
              </dd>
            </div>
          </dl>
        </div>
      </section>
    </div>
  );
}
