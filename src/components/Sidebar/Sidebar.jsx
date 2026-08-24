import { NavLink } from "react-router-dom";
import { useState } from "react";
import {
  DashboardIcon,
  BuildingIcon,
  UsersIcon,
  CalendarIcon,
  SettingsIcon,
  LogoutIcon,
  ChevronDownIcon,
  CloseIcon,
} from "../../utils/icons";

const navItems = [
  { label: "Dashboard", to: "/dashboard", icon: DashboardIcon },
  { label: "Property Management", to: "/properties", icon: BuildingIcon },
  {
    label: "User Management",
    icon: UsersIcon,
    children: [
      { label: "All Users", to: "/users" },
      { label: "Roles & Permissions", to: "/users/roles" },
    ],
  },
  { label: "Schedule Management", to: "/schedule", icon: CalendarIcon },
  {
    label: "Platform Settings",
    icon: SettingsIcon,
    children: [
      { label: "General", to: "/settings/general" },
      { label: "Notifications", to: "/settings/notifications" },
    ],
  },
];

function NavItem({ item, onNavigate }) {
  const [open, setOpen] = useState(false);
  const Icon = item.icon;

  if (item.children) {
    return (
      <div>
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-100"
        >
          <span className="flex items-center gap-3">
            <Icon className="h-5 w-5 shrink-0" />
            {item.label}
          </span>
          <ChevronDownIcon
            className={`h-4 w-4 shrink-0 transition-transform ${open ? "rotate-180" : ""}`}
          />
        </button>

        {open && (
          <div className="mt-1 ml-11 flex flex-col gap-1 border-l border-slate-200 pl-3">
            {item.children.map((child) => (
              <NavLink
                key={child.to}
                to={child.to}
                onClick={onNavigate}
                className={({ isActive }) =>
                  `rounded-md px-2 py-1.5 text-sm transition ${
                    isActive
                      ? "font-semibold text-blue-600"
                      : "text-slate-500 hover:text-slate-800"
                  }`
                }
              >
                {child.label}
              </NavLink>
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <NavLink
      to={item.to}
      onClick={onNavigate}
      className={({ isActive }) =>
        `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
          isActive
            ? "bg-blue-50 text-blue-600"
            : "text-slate-600 hover:bg-slate-100"
        }`
      }
    >
      <Icon className="h-5 w-5 shrink-0" />
      {item.label}
    </NavLink>
  );
}

function Sidebar({ mobileOpen, onClose }) {
  const content = (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between px-5 py-5">
        <span className="text-lg font-bold text-slate-900">Company Logo</span>
        <button
          type="button"
          onClick={onClose}
          className="rounded-md p-1 text-slate-500 hover:bg-slate-100 lg:hidden"
          aria-label="Close menu"
        >
          <CloseIcon className="h-5 w-5" />
        </button>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto px-3 pb-4">
        {navItems.map((item) => (
          <NavItem key={item.label} item={item} onNavigate={onClose} />
        ))}
      </nav>

      <div className="border-t border-slate-200 px-3 py-4">
        <button
          type="button"
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-100"
        >
          <LogoutIcon className="h-5 w-5 shrink-0" />
          Logout
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop / tablet sidebar */}
      <aside className="hidden lg:flex lg:w-64 lg:shrink-0 lg:flex-col lg:border-r lg:border-slate-200 lg:bg-white">
        {content}
      </aside>

      {/* Mobile off-canvas sidebar */}
      <div
        className={`fixed inset-0 z-40 lg:hidden ${mobileOpen ? "" : "pointer-events-none"}`}
      >
        <div
          className={`absolute inset-0 bg-black/40 transition-opacity ${
            mobileOpen ? "opacity-100" : "opacity-0"
          }`}
          onClick={onClose}
        />
        <aside
          className={`absolute inset-y-0 left-0 w-72 max-w-[80%] bg-white shadow-xl transition-transform duration-300 ${
            mobileOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          {content}
        </aside>
      </div>
    </>
  );
}

export default Sidebar;
