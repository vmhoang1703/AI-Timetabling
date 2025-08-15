import React, { useState } from "react";
import { ChevronRight } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarMenuSub,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { twMerge } from "tailwind-merge";
import { useSidebarStore } from "@/store/leftSidebarStore";
import type { SidebarFeature } from "@/types/sidebar";

interface SidebarFeatureItemProps {
  feature: SidebarFeature;
  sectionLabel: string;
}

export const SidebarFeatureItem: React.FC<SidebarFeatureItemProps> = ({
  feature,
  sectionLabel,
}) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { isOpen, openFeatures, setFeatureOpen } = useSidebarStore();
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const featureKey = `${sectionLabel}__${feature.label}`;
  const isOpenFeature = openFeatures[featureKey];

  const isActiveChild = feature.children?.some(
    (child) => child.path && location.pathname.startsWith(child.path),
  );

  const isActiveFeature =
    (feature.collapsible && isOpenFeature) ||
    (!feature.collapsible && feature.path && location.pathname === feature.path) ||
    (!isOpen && feature.collapsible && (isActiveChild || openDropdown === featureKey));

  const buttonClasses = twMerge(
    "h-9 rounded-lg flex justify-between items-center px-2 gap-2 relative mx-auto",
    isActiveFeature ? "text-white bg-zinc-900 font-medium" : "text-zinc-700",
  );

  if (feature.collapsible && feature.children) {
    return isOpen ? (
      <Collapsible
        key={feature.label}
        open={isOpenFeature}
        onOpenChange={(open) => setFeatureOpen(featureKey, open)}>
        <SidebarMenuItem>
          <CollapsibleTrigger asChild>
            <SidebarMenuButton className={buttonClasses}>
              <div className="flex gap-2 items-center">
                {feature.icon}
                {isOpen && <span>{feature.label}</span>}
              </div>
              <ChevronRight
                className={`w-4 h-4 transition-transform duration-300 ease-in-out ${
                  isOpenFeature ? "rotate-90" : "rotate-0"
                }`}
              />
            </SidebarMenuButton>
          </CollapsibleTrigger>
          <CollapsibleContent>
            <SidebarMenuSub className="mt-3">
              {feature.children.map((child) => {
                const isActive = child.path && location.pathname === child.path;
                return (
                  <React.Fragment key={child.label}>
                    {child.border && <div className="border-t border-zinc-200 my-2" />}
                    <SidebarMenuSubItem
                      onClick={() => child.path && navigate(child.path)}
                      className={twMerge(
                        "text-zinc-700 text-sm font-normal h-10 flex items-center cursor-pointer relative",
                        isActive && "text-zinc-900 font-medium",
                      )}>
                      {isActive && (
                        <div className="absolute bg-zinc-900 z-10 w-[2px] h-full -left-2.5" />
                      )}
                      {child.label}
                    </SidebarMenuSubItem>
                  </React.Fragment>
                );
              })}
            </SidebarMenuSub>
          </CollapsibleContent>
        </SidebarMenuItem>
      </Collapsible>
    ) : (
      <DropdownMenu
        key={feature.label}
        onOpenChange={(isOpen) => setOpenDropdown(isOpen ? featureKey : null)}>
        <DropdownMenuTrigger asChild>
          <SidebarMenuButton className={buttonClasses}>
            <div className="flex items-center gap-2">{feature.icon}</div>
          </SidebarMenuButton>
        </DropdownMenuTrigger>
        <DropdownMenuContent
          side="right"
          align="start"
          className="w-56 ml-2 bg-white p-3 text-sm leading-5 flex flex-col gap-1">
          <DropdownMenuLabel className="font-semibold text-[#101720] p-0 mb-3">
            Main Menu
          </DropdownMenuLabel>
          <div className="border-l border-[#94A5BD]">
            {feature.children.map((child) => (
              <DropdownMenuItem
                key={child.label}
                onClick={() => child.path && navigate(child.path)}
                className={twMerge(
                  "text-sm h-10 flex items-center cursor-pointer px-3 py-[10px]",
                  child.path === location.pathname &&
                    "text-zinc-900 font-medium border-l-2 border-zinc-900",
                )}>
                {child.label}
              </DropdownMenuItem>
            ))}
          </div>
        </DropdownMenuContent>
      </DropdownMenu>
    );
  }

  return (
    <SidebarMenuItem key={feature.label}>
      <SidebarMenuButton
        onClick={() => feature.path && navigate(feature.path)}
        className={twMerge(buttonClasses, "justify-start")}>
        {isActiveFeature && <div className="absolute bg-zinc-900 z-10 w-[2px] h-full -left-2.5" />}
        {feature.icon}
        {isOpen && <span>{feature.label}</span>}
      </SidebarMenuButton>
      {feature.border && isOpen && <div className="border-t border-zinc-200 my-2" />}
    </SidebarMenuItem>
  );
};
