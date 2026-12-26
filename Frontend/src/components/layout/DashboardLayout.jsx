
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import Avatar from "../ui/Avatar";

const baseLinks = [
  { to: "/dashboard", label: "Browse", icon: "⌕", end: true },
  { to: "/favorites", label: "Favorites", icon: "☆" },
  { to: "/listings/new", label: "Post a Listing", icon: "+" },
  { to: "/my-listings", label: "My Listings", icon: "▤" },
  { to: "/requests", label: "Requests", icon: "↗" },
  { to: "/profile", label: "Profile", icon: "♙" },
];

export default function DashboardLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const links =
    user?.role === "admin"
      ? [
          ...baseLinks,
          { to: "/admin", label: "Admin", icon: "A" },
        ]
      : baseLinks;

  async function handleLogout() {
    try {
      await logout();
      navigate("/login", { replace: true });
    } catch (error) {
      console.error("Logout failed:", error);
    }
  }

  return (
    <div className="min-h-screen bg-[#f5f6fa] text-slate-900 md:flex">
      <aside className="flex w-full shrink-0 flex-col bg-[#111827] px-3 py-5 text-white md:sticky md:top-0 md:h-screen md:w-[220px]">
        <NavLink
          to="/dashboard"
          className="mb-7 px-3 py-2 text-lg font-bold tracking-tight"
        >
          <span className="mr-2 text-blue-400">⌁</span>
          ShareHood
        </NavLink>

        <nav
          aria-label="Dashboard navigation"
          className="grid grid-cols-2 gap-1 md:flex md:flex-col"
        >
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                `flex min-h-10 items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors ${
                  isActive
                    ? "bg-blue-600 font-semibold text-white"
                    : "text-slate-300 hover:bg-slate-800 hover:text-white"
                }`
              }
            >
              <span
                aria-hidden="true"
                className="w-4 text-center text-base"
              >
                {link.icon}
              </span>

              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="mt-5 border-t border-slate-700 pt-4 md:mt-auto">
          <div className="flex items-center gap-3 px-2 py-2">
            <Avatar user={user} size="sm" />

            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium">
                {user?.name || "Member"}
              </p>

              <p className="text-xs capitalize text-slate-400">
                {user?.role || "user"} account
              </p>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="mt-2 w-full rounded-lg px-3 py-2 text-left text-sm text-slate-300 hover:bg-slate-800 hover:text-white"
          >
            Log out
          </button>
        </div>
      </aside>

      <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-8 xl:px-10">
        <div className="mx-auto w-full max-w-[1600px]">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
