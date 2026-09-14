import { NavLink } from "react-router-dom";
import type { LucideIcon } from "lucide-react";

type SidebarItemProps = {
  title: string;
  path: string;
  icon: LucideIcon;
};

const SidebarItem = ({
  title,
  path,
  icon: Icon,
}: SidebarItemProps) => {
  return (
    <NavLink
      to={path}
      className={({ isActive }) =>
        `flex items-center gap-3 p-2 rounded mb-1 transition-colors ${
          isActive
            ? "bg-accent-primary text-white"
            : "text-white/40 hover:bg-accent-hover hover:text-white"
        }`
      }
    >
      <Icon size={18} />

      <span className="capitalize font-semibold">
        {title}
      </span>
    </NavLink>
  );
};

export default SidebarItem;