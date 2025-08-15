import type { FC } from "react";
import { Input } from "../ui/input";
import { Bell, Menu, MessageSquareText, Search } from "lucide-react";
import IconButton from "../atoms/IconButton";
import NotificationIcon from "../molecules/NotificationIcon";
import CreateButton from "../molecules/CreateButton";
import { cn } from "@/utils/utils";
import { useSidebar } from "@/components/ui/sidebar";
import { useSidebarStore } from "@/store/leftSidebarStore";

interface NavbarProps {
  className?: string;
}

const Navbar: FC<NavbarProps> = ({ className }) => {
  const { open, toggleSidebar } = useSidebar();
  const { setIsOpen } = useSidebarStore();

  return (
    <nav className={cn("bg-zinc-900 border-b border-gray-200", className)}>
      <div className="h-16 px-6 py-3 flex items-center justify-between gap-5">
        <div className="flex items-center gap-5">
          <IconButton
            onClick={() => {
              setIsOpen(!open);
              toggleSidebar();
            }}>
            <Menu className="w-5 h-5 text-white" />
          </IconButton>
          <CreateButton />
        </div>
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-900 w-4 h-4 md:w-5 md:h-5" />
          <Input
            className="w-full h-10 rounded-[29px] bg-white pl-10 md:pl-11 text-sm md:text-base"
            placeholder="Search by related keywords, ID, name, campus..."
          />
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-4">
            <NotificationIcon
              icon={<MessageSquareText className="w-5 h-5 text-white" />}
              count={24}
            />
            <NotificationIcon icon={<Bell className="w-5 h-5 text-white" />} count={24} />
          </div>
          <div className="w-px h-8 bg-white" />
          <button type="button" className="bg-white rounded-full p-1 border-gray-300">
            <img src="/images/avatar.svg" alt="logo" className="w-8 h-8" />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
