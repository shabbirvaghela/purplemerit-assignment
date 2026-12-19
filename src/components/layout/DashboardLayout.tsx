import {
  Bot,
  BriefcaseBusiness,
  CalendarClock,
  CalendarDays,
  ChartNoAxesCombined,
  ChevronDown,
  GraduationCap,
  Home,
  MessageCircle,
  Wallet,
} from "lucide-react";
import { NavLink, Outlet } from "react-router-dom";
const groups = [
  {
    title: "OVERVIEW",
    items: [
      ["Home", Home, "/dashboard"],
      ["Bookings", CalendarDays, "/dashboard/bookings"],
      ["Messages", MessageCircle, "/dashboard/messages"],
      ["Analytics", ChartNoAxesCombined, "/dashboard/analytics"],
    ],
  },
  {
    title: "MAIN",
    items: [
      ["Brands & Work", BriefcaseBusiness, "/dashboard/brands"],
      ["DM Automation", Bot, "/dashboard/automation"],
      ["Scheduling Posts", CalendarClock, "/dashboard/posts"],
    ],
  },
  {
    title: "MORE",
    items: [
      ["Wallet & Earnings", Wallet, "/dashboard/wallet"],
      ["Learn & Earn", GraduationCap, "/dashboard/learn"],
    ],
  },
] as const;
export default function DashboardLayout() {
  const name = sessionStorage.getItem("creator-name") || "Karina Dang";
  return (
    <div className="dashboard-shell">
      <aside className="sidebar">
        <div className="sidebar-brand">
          Creators<span>.app</span>
        </div>
        <div className="your-site">
          <small>YOUR WEBSITE</small>
          <b>AK　 creators.app/aanya</b>
        </div>
        {groups.map((group) => (
          <div className="nav-group" key={group.title}>
            <small>{group.title}</small>
            {group.items.map(([label, Icon, to]) => (
              <NavLink
                key={label}
                to={to}
                end={to === "/dashboard"}
                className={({ isActive }) =>
                  `nav-item ${isActive ? "active" : ""}`
                }
              >
                <Icon size={17} />
                <span>{label}</span>
                {label === "Brands & Work" && <em>3</em>}
              </NavLink>
            ))}
          </div>
        ))}
        <div className="sidebar-profile">
          <div className="profile-initials">
            {name
              .split(" ")
              .map((s) => s[0])
              .join("")}
          </div>
          <div>
            <b>{name}</b>
            <small>karinadang.design@gmail.com</small>
          </div>
          <ChevronDown size={15} />
        </div>
      </aside>
      <div className="dashboard-content">
        <Outlet />
      </div>
    </div>
  );
}
