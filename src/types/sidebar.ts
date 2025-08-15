export interface SidebarSubItem {
  label: string;
  path?: string;
  border?: boolean;
}

export interface SidebarFeature {
  label: string;
  icon: React.ReactNode;
  path?: string;
  collapsible?: boolean;
  children?: SidebarSubItem[];
  border?: boolean;
}

export interface SidebarSection {
  label: string;
  features: SidebarFeature[];
}
