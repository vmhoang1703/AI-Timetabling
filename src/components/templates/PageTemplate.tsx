import type { FC, ReactNode } from "react";

/**
 * Props for PageTemplate component
 */
interface PageTemplateProps {
  /** Page title */
  title: string;
  /** Page description */
  description?: string;
  /** Page content */
  children: ReactNode;
}

/**
 * Simple page template with header and content area
 * Uses the Layout component for consistent structure
 */
const PageTemplate: FC<PageTemplateProps> = ({ title, description, children }) => {
  return (
    <div>
      <header className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
        {description && <p className="text-gray-600 mt-1">{description}</p>}
      </header>
      <div>{children}</div>
    </div>
  );
};

export default PageTemplate;
