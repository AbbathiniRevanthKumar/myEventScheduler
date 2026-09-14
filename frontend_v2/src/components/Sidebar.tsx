import { Settings } from "lucide-react";

import SidebarItem from "./navigation/SidebarItem";
import { menuGroup } from "./navigation/menuConfig";

const Sidebar = () => {
  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-bg p-4 flex flex-col border-r border-border">
      
      {/* Logo */}
      <div className="flex items-center gap-3 font-bold mb-6">
        <div className="text-accent-primary rounded-full h-6 w-6 text-center border-2 border-accent-primary flex items-center justify-center">
          $
        </div>

        <div className="text-text-primary tracking-wide">
          MyJobs
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 mt-8">
        {Object.entries(menuGroup).map(([group, menus]) => (
          <div
            key={group}
            className="text-white/40 mb-6"
          >
            <div className="uppercase text-xs mb-2 font-semibold">
              {group}
            </div>

            {menus.map((menu) => (
              <SidebarItem
                key={menu.path}
                title={menu.title}
                path={menu.path}
                icon={menu.icon}
              />
            ))}
          </div>
        ))}
      </nav>

      {/* Bottom */}
      <div>
        <SidebarItem
          title="Settings"
          path="/settings"
          icon={Settings}
        />

        <div className="flex gap-2 items-center mt-4">
          <div className="h-10 w-10 rounded-full bg-surface border border-border shrink-0" />

          <div className="flex flex-col">
            <div className="text-white">
              User Name
            </div>

            <div className="text-white/20 text-xs">
              useremail@email.com
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;