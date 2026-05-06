import { BarChart3, CheckSquare, FolderKanban, LogOut } from "lucide-react";
import { NavLink, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { initials } from "../utils/format.js";
import { Button } from "./Button.jsx";

const navItems = [
  { to: "/", label: "Dashboard", icon: BarChart3 },
  { to: "/projects", label: "Projects", icon: FolderKanban },
  { to: "/tasks", label: "Tasks", icon: CheckSquare }
];

export function AppLayout() {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-bone/80">
      <aside className="fixed inset-y-0 left-0 hidden w-72 border-r border-stone/70 bg-bone/90 px-5 py-6 shadow-[10px_0_40px_rgba(17,17,17,0.04)] backdrop-blur lg:block">
        <div className="flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-md bg-ink text-sm font-bold text-bone shadow-lg shadow-ink/15">
            PF
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-copper">ProjectFlow</p>
            <p className="text-xs text-ink/55">Team delivery workspace</p>
          </div>
        </div>

        <nav className="mt-10 grid gap-2">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-semibold shadow-sm transition duration-200 hover:-translate-y-0.5 ${
                  isActive ? "bg-ink text-bone shadow-md shadow-ink/15" : "text-ink/70 hover:bg-white/70 hover:text-ink"
                }`
              }
            >
              <item.icon size={18} />
              {item.label}
            </NavLink>
          ))}
        </nav>
      </aside>

      <div className="lg:pl-72">
        <header className="sticky top-0 z-20 border-b border-stone/70 bg-bone/85 px-4 py-4 backdrop-blur md:px-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3 lg:hidden">
              <div className="grid h-9 w-9 place-items-center rounded-md bg-ink text-xs font-bold text-bone">PF</div>
              <span className="font-semibold text-ink">ProjectFlow</span>
            </div>
            <nav className="flex gap-2 lg:hidden">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === "/"}
                  className={({ isActive }) =>
                    `grid h-10 w-10 place-items-center rounded-md shadow-sm transition duration-200 hover:-translate-y-0.5 ${
                      isActive ? "bg-ink text-bone shadow-md shadow-ink/15" : "bg-white/60 text-ink hover:bg-white"
                    }`
                  }
                  title={item.label}
                >
                  <item.icon size={18} />
                </NavLink>
              ))}
            </nav>
            <div className="ml-auto flex items-center gap-3">
              <div className="hidden text-right sm:block">
                <p className="text-sm font-semibold text-ink">{user.name}</p>
                <p className="text-xs text-ink/55">{user.role}</p>
              </div>
              <div className="grid h-10 w-10 place-items-center rounded-md bg-moss text-sm font-bold text-white">
                {initials(user.name)}
              </div>
              <Button variant="ghost" onClick={logout} title="Log out" className="px-3">
                <LogOut size={18} />
              </Button>
            </div>
          </div>
        </header>

        <main className="mx-auto w-full max-w-7xl px-4 py-8 md:px-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
