import type { FC, ReactNode } from "react";

/**
 * Props for GridTemplate component
 */
interface GridTemplateProps {
  /** Content for the sidebar section */
  sidebar: ReactNode;
  /** Content for the main section */
  main: ReactNode;
  /** Width of the sidebar in grid columns (1-4) */
  sidebarWidth?: 1 | 2 | 3 | 4;
}

/**
 * GridTemplate component provides a two-column grid layout
 * Used for displaying sidebar + main content layouts
 */
const GridTemplate: FC<GridTemplateProps> = ({ sidebar, main, sidebarWidth = 1 }) => {
  const sidebarSpan = `lg:col-span-${sidebarWidth}`;
  const mainSpan = `lg:col-span-${4 - sidebarWidth}`;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
      <div className={`${sidebarSpan} bg-white p-4 rounded-md shadow`}>{sidebar}</div>

      <div className={`${mainSpan} bg-white p-4 rounded-md shadow`}>{main}</div>
    </div>
  );
};

export default GridTemplate;
