
import {
  LayoutDashboard,
  MessageSquare,
  ChartPie,
  Settings
} from "lucide-react";

import { NavLink } from "react-router-dom";

function Sidebar() {
  const linkStyle = ({ isActive }) =>
    `flex items-center gap-3 rounded-md p-3 font-medium transition ${
      isActive
        ? "bg-blue-50 text-blue-700"
        : "text-gray-700 hover:bg-gray-100"
    }`;

  return (
    <aside className="w-64 shrink-0 min-h-screen bg-white border-r p-5">
      <h2 className="text-lg font-semibold text-gray-800 mb-6">
        Navigation
      </h2>

      <nav>
        <ul className="space-y-2">
          <li>
            <NavLink to="/dashboard" end className={linkStyle}>
              <LayoutDashboard className="h-5 w-5" />
              Dashboard
            </NavLink>
          </li>

          <li>
            <NavLink to="/reviews" className={linkStyle}>
              <MessageSquare className="h-5 w-5" />
              Reviews
            </NavLink>
          </li>

          <li>
            <NavLink to="/analytics" className={linkStyle}>
              <ChartPie className="h-5 w-5" />
              Analytics
            </NavLink>
          </li>

          <li>
            <NavLink to="/settings" className={linkStyle}>
              <Settings className="h-5 w-5" />
              Settings
            </NavLink>
          </li>
        </ul>
      </nav>
    </aside>
  );
}

export default Sidebar;
