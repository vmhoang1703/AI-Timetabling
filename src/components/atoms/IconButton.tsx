import type { FC, ReactNode } from "react";
import { cn } from "@/utils/utils";

interface IconButtonProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}

const IconButton: FC<IconButtonProps> = ({ children, className, onClick }) => {
  return (
    <button type="button" className={cn("relative w-10 h-10", className)} onClick={onClick}>
      <div className="flex items-center justify-center">{children}</div>
    </button>
  );
};

export default IconButton;
