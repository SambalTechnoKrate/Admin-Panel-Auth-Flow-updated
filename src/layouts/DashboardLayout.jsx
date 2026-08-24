import { useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "../components/Sidebar/Sidebar";
import Topbar from "../components/Topbar/Topbar";

const titleByPath = [
  { match: /^\/dashboard/, title: "Dashboard" },
  { match: /^\/properties\/add/, title: "Add Property Listing" },
  { match: /^\/properties\/[^/]+\/edit/, title: "Edit Property Listing" },
  { match: /^\/properties\/[^/]+/, title: "Property Details" },
  { match: /^\/properties/, title: "Property Management" },
];

function getTitle(pathname) {
  const found = titleByPath.find((entry) => entry.match.test(pathname));
  return found ? found.title : "Admin Panel";
}

function DashboardLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();

  return (
    <div className="flex h-screen w-full overflow-hidden bg-slate-50">
      <Sidebar mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} />

      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar
          title={getTitle(pathname)}
          onMenuClick={() => setMobileOpen(true)}
        />

        <main className="flex-1 overflow-y-auto p-4 sm:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default DashboardLayout;
