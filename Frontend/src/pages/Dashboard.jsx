import { useEffect, useState } from "react";
import { useAuth } from "../hooks/useAuth";
import { api } from "../api/Client";

function SummaryCard({ label, value, note }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white px-5 py-4 shadow-sm">
      <p className="text-sm text-slate-500">{label}</p>
      <p className="mt-1 text-2xl font-bold tracking-tight text-slate-900">{value}</p>
      {note && <p className="mt-1 text-xs text-slate-500">{note}</p>}
    </div>
  );
}

export default function Dashboard() {
  const { user } = useAuth();
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    api("/students")
      .then((data) => setStudents(Array.isArray(data) ? data : []))
      .catch((err) => setError(err.message || "Unable to load community members."))
      .finally(() => setLoading(false));
  }, []);

  const memberSince = user?.created_at
    ? new Date(user.created_at).toLocaleString()
    : "Not available";

  const displayName = user?.name || "Member";

  return (
    <div className="min-h-[calc(100vh-1px)] bg-slate-50 md:flex">
      <aside className="flex w-full shrink-0 flex-col bg-slate-900 px-4 py-5 text-white md:min-h-screen md:w-56">
        <div className="mb-8 px-2">
          <span className="text-xl font-bold tracking-tight">ShareHood</span>
        </div>

        <nav aria-label="Dashboard navigation">
          <div className="flex items-center gap-3 rounded-lg bg-brand-600 px-4 py-3 text-sm font-semibold text-white shadow-sm">
            <span aria-hidden="true">⌕</span>
            <span>Browse</span>
          </div>
        </nav>

        <div className="mt-auto hidden px-2 pt-8 text-xs text-slate-400 md:block">
          Share Hood Community
        </div>
      </aside>

      <main className="min-w-0 flex-1 px-5 py-7 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-6xl">
          <header className="mb-6">
            <p className="text-sm font-medium text-brand-700">Share Hood</p>
            <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
              Browse Listings
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Welcome, {displayName}. Explore your Share Hood community.
            </p>
          </header>

          <section className="grid max-w-3xl gap-3 sm:grid-cols-2 lg:grid-cols-3" aria-label="Account overview">
            <SummaryCard
              label="Community Members"
              value={loading ? "—" : students.length}
              note="Members available in your community"
            />
            <SummaryCard
              label="Your Role"
              value={user?.role || "Member"}
              note="Your Share Hood account"
            />
            <SummaryCard
              label="Member Since"
              value={user?.created_at ? new Date(user.created_at).toLocaleDateString() : "—"}
              note={memberSince}
            />
          </section>

          <section className="mt-8">
            <div className="mb-4">
              <h2 className="text-lg font-semibold text-slate-900">Community Members</h2>
              <p className="mt-1 text-sm text-slate-500">
                Get to know the people in your Share Hood community.
              </p>
            </div>

            {loading && (
              <p className="rounded-xl border border-slate-200 bg-white px-5 py-6 text-sm text-slate-500">
                Loading community members...
              </p>
            )}

            {!loading && error && (
              <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-700">
                {error}
              </p>
            )}

            {!loading && !error && students.length === 0 && (
              <p className="rounded-xl border border-slate-200 bg-white px-5 py-6 text-sm text-slate-500">
                No community members to display yet.
              </p>
            )}

            {!loading && !error && students.length > 0 && (
              <div className="grid max-w-4xl gap-3 sm:grid-cols-2">
                {students.map((student) => (
                  <article
                    key={student.id}
                    className="flex min-h-24 items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white px-4 py-4 shadow-sm transition-shadow hover:shadow-md"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-100 text-sm font-bold text-brand-700">
                        {(student.name || "M").charAt(0).toUpperCase()}
                      </div>
                      <div className="min-w-0">
                        <h3 className="truncate font-semibold text-slate-900">
                          {student.name}
                        </h3>
                        <p className="mt-1 truncate text-sm text-slate-500">
                          {student.course || "Community member"}
                        </p>
                      </div>
                    </div>
                    <span className="shrink-0 rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-brand-700">
                      Member
                    </span>
                  </article>
                ))}
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}
