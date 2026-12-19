import { Settings, ChevronDown, BriefcaseBusiness } from "lucide-react";

import SidebarItem from "./navigation/SidebarItem";
import { menuGroup } from "./navigation/menuConfig";

const Sidebar = () => {
  return (
    <aside className="fixed left-0 top-0 z-40 flex h-screen w-64 flex-col border-r border-border bg-bg">

      {/* Logo */}
      <div className="flex h-16 items-center gap-3 border-b border-border px-6">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent-primary text-white">
          <BriefcaseBusiness size={20} />
        </div>

        <div>
          <h1 className="text-lg font-bold tracking-wider text-text-primary">
            MyJobs
          </h1>
          <p className="text-[10px] font-medium uppercase tracking-[2px] text-text-secondary">
            Workspace
          </p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="scrollbar-thumb-accent scrollbar-thin flex-1 overflow-y-auto px-4 py-7">
{/* 
        <p className="mb-4 px-3 text-[10px] font-bold uppercase tracking-[1.5px] text-text-secondary">
          Main Menu
        </p> */}

        {Object.entries(menuGroup).map(([group, menus]) => (
          <div key={group} className="mb-7">

            <p className="mb-3 px-3 text-[10px] font-semibold uppercase tracking-widest text-text-secondary">
              {group}
            </p>

            <div className="space-y-1">
              {menus.map((menu) => (
                <SidebarItem
                  key={menu.path}
                  title={menu.title}
                  path={menu.path}
                  icon={menu.icon}
                />
              ))}
            </div>
          </div>
        ))}
      </nav>

      {/* Bottom Section */}
      <div className="border-t border-border py-3 px-4">

        {/* <SidebarItem
          title="Settings"
          path="/settings"
          icon={Settings}
        /> */}

        {/* User Profile */}
        <button className="mt-4 flex w-full items-center gap-2 rounded-xl border border-border bg-surface/50 p-2 text-left transition-colors hover:bg-surface">

          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent-primary/15 text-sm font-bold text-accent-primary">
            DU
          </div>

          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-text-primary">
              Demo User
            </p>

            <p className="truncate text-xs text-text-secondary">
              demoemail@email.com
            </p>
          </div>

          <ChevronDown
            size={16}
            className="shrink-0 text-text-secondary"
          />
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
