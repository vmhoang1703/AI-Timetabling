import {
  ArrowLeftToLine,
  BarChart4,
  BookCopy,
  BookOpenCheck,
  BookText,
  Home,
  LayoutDashboard,
  TableCellsSplit,
  Users,
  PenLine,
  BookOpen,
  Bookmark,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarMenu,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import LanguageSelector from "@/components/molecules/LanguageSelector";
import { useSidebarStore } from "@/store/leftSidebarStore";
import { useSidebar } from "@/components/ui/sidebar";
import { SidebarSectionBlock } from "../molecules/SidebarSection";
import type { SidebarSection } from "@/types/sidebar";

export const sidebarSections: SidebarSection[] = [
  {
    label: "",
    features: [
      {
        label: "Dashboard",
        icon: <Home className="w-4 h-4" />,
        path: "/",
      },
    ],
  },
  {
    label: "Courses",
    features: [
      {
        label: "Input Data",
        icon: <PenLine className="w-4 h-4" />,
        collapsible: true,
        children: [
          {
            label: "Instructional Offerings",
            path: "/instructional-offerings",
          },
          { label: "Classes", path: "/classes" },
          { label: "Curricula", path: "/curricula", border: true },
          { label: "Projection Rules", path: "/projection-rules" },
          { label: "Instructors", path: "/instructors", border: true },
          { label: "Instructor Attributes", path: "/instructor-attributes" },
          { label: "Rooms", path: "/rooms", border: true },
          { label: "Room Features", path: "/room-features" },
          { label: "Room Groups", path: "/room-groups" },
          { label: "Travel Times", path: "/travel-times" },
          {
            label: "Distribution Preferences",
            path: "/distribution-preferences",
            border: true,
          },
          { label: "Reservations", path: "/reservations" },
          { label: "Class Assignments", path: "/class-assignments" },
        ],
      },
    ],
  },
  {
    label: "Examinations",
    features: [
      {
        label: "Input Data",
        icon: <PenLine className="w-4 h-4" />,
        collapsible: true,
        children: [],
      },
      {
        label: "Report",
        icon: <BarChart4 className="w-4 h-4" />,
        path: "/examinations/report",
      },
    ],
  },
  {
    label: "Scheduling Assistant",
    features: [
      {
        label: "Scheduling Assistant",
        icon: <Users className="w-4 h-4" />,
        path: "/scheduling-assistant",
      },
      {
        label: "Scheduling Dashboard",
        icon: <LayoutDashboard className="w-4 h-4" />,
        path: "/scheduling-dashboard",
      },
    ],
  },
  {
    label: "Events",
    features: [
      {
        label: "Room",
        icon: <BookOpen className="w-4 h-4" />,
        path: "/events/room",
      },
      {
        label: "Room Feature",
        icon: <BookText className="w-4 h-4" />,
        path: "/events/room-feature",
      },
      {
        label: "Room Group",
        icon: <BookCopy className="w-4 h-4" />,
        path: "/events/room-group",
        border: true,
      },
      {
        label: "Event",
        icon: <Bookmark className="w-4 h-4" />,
        path: "/events/event",
      },
      {
        label: "Room Availability",
        icon: <BookOpenCheck className="w-4 h-4" />,
        path: "/events/room-availability",
        border: true,
      },
      {
        label: "Timetable",
        icon: <TableCellsSplit className="w-4 h-4" />,
        path: "/events/timetable",
      },
    ],
  },
];

export function LeftSidebar() {
  const { toggleSidebar } = useSidebar();
  const { isOpen, setIsOpen } = useSidebarStore();

  return (
    <Sidebar className="bg-zinc-50 px-2" side="left" collapsible="icon">
      <div className="h-16" />
      <SidebarContent className="py-2 overflow-y-auto max-h-[calc(100vh-64px)] min-h-0">
        {sidebarSections.map((section) => (
          <SidebarSectionBlock key={section.label} section={section} />
        ))}
      </SidebarContent>
      <SidebarFooter className="px-0">
        <SidebarMenu className="flex flex-col gap-4">
          <SidebarMenuItem>
            <LanguageSelector />
          </SidebarMenuItem>
          <SidebarMenuItem
            className="w-full border-t border-zinc-200 cursor-pointer"
            onClick={() => {
              toggleSidebar();
              setIsOpen(!isOpen);
            }}>
            <div className="px-2 text-gray-900 flex items-center gap-3 h-8 text-xs font-normal">
              <ArrowLeftToLine className={`w-4 h-4 ${!isOpen && "rotate-180 mx-auto"}`} />
              {isOpen && <span>Collapse Menu</span>}
            </div>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
