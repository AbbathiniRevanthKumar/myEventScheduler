import { BellRingIcon, Radio, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

type Props = {};

const Header = (_props: Props) => {
  return (
    <header className="fixed top-0 left-64 right-0 h-16 bg-bg border-b border-border px-6 flex items-center justify-between z-50">
      {/* Search */}
      <div className="relative w-96">
        <Search
          size={18}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40"
        />

        <Input
          type="search"
          placeholder="Search jobs..."
          className="pl-10 bg-card "
        />
      </div>

      {/* Actions */}
      <div className="flex items-center gap-4">
        {/* Live status */}
        <div className="flex items-center gap-2 bg-card px-4 py-2 rounded-lg">
          <Radio
            size={18}
            className="text-completed animate-pulse"
          />

          <span className="text-completed font-semibold text-sm">
            Live
          </span>
        </div>

        {/* Notifications */}
        <Button
          variant="ghost"
          size="icon"
          className="text-pending cursor-pointer"
        >
          <BellRingIcon size={20} />
        </Button>
      </div>
    </header>
  );
};

export default Header;