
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
      end={path === "/"}
      className={({ isActive }) =>
        `group relative flex items-center gap-3 px-3 py-2.5
        rounded-lg mb-1 text-sm font-medium transition-all duration-200
        ${
          isActive
            ? "bg-accent-primary/15 text-accent-primary"
            : "text-text-secondary hover:bg-surface hover:text-text-primary"
        }`
      }
    >
      {({ isActive }) => (
        <>
          <Icon
            size={19}
            strokeWidth={isActive ? 2.3 : 1.8}
            className="shrink-0"
          />

          <span>{title.charAt(0).toUpperCase()+title.slice(1)}</span>

          {isActive && (
            <span className="ml-auto h-1.5 w-1.5 rounded-full bg-accent-primary" />
          )}
        </>
      )}
    </NavLink>
  );
};

export default SidebarItem;
