import type { FC, ReactNode } from "react";
import { Outlet } from "react-router-dom";
import { SidebarProvider } from "@/components/ui/sidebar";
import { LeftSidebar } from "@/components/organisms/LeftSidebar";
import Navbar from "@/components/organisms/Navbar";
import { useSidebarStore } from "@/store/leftSidebarStore";

interface LayoutProps {
  children?: ReactNode;
}

const AppLayout: FC<LayoutProps> = ({ children }) => {
  const { isOpen } = useSidebarStore();

  return (
    <SidebarProvider defaultOpen={isOpen}>
      <div className="relative min-h-screen w-full min-w-[1000px]">
        <Navbar className="fixed top-0 left-0 right-0 z-50" />
        <div className="flex min-h-screen">
          <LeftSidebar />

          <main className="flex-1 w-full pt-16">
            <div className="h-full p-4 md:p-6">{children || <Outlet />}</div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
};

export default AppLayout;
