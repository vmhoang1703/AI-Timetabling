import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
} from "@/components/ui/sidebar";
import { twMerge } from "tailwind-merge";
import { useSidebarStore } from "@/store/leftSidebarStore";
import type { SidebarSection } from "@/types/sidebar";
import { SidebarFeatureItem } from "../atoms/SidebarFeatureItem";

export const SidebarSectionBlock = ({ section }: { section: SidebarSection }) => {
  const { isOpen } = useSidebarStore();

  return (
    <SidebarGroup key={section.label} className={twMerge("px-0", !isOpen && "p-0 gap-8")}>
      {section.label && isOpen && (
        <SidebarGroupLabel className="text-zinc-700 text-xs font-normal">
          {section.label}
        </SidebarGroupLabel>
      )}
      <SidebarGroupContent>
        <SidebarMenu className="gap-2">
          {section.features.map((feature) => (
            <SidebarFeatureItem
              key={feature.label}
              feature={feature}
              sectionLabel={section.label}
            />
          ))}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
};
