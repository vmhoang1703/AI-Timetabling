import type { FC, ReactElement, SVGProps } from "react";
import { cloneElement } from "react";
import { Button } from "@/components/ui/button";

/**
 * Generic button component for atom-level usage.
 * Accepts custom className for button and span styling.
 */
export interface ButtonAtomProps {
  label: string;
  onClick?: () => void;
  icon?: ReactElement<SVGProps<SVGSVGElement>> | null;
  buttonClassName?: string;
  textClassName?: string;
}

export const ButtonAtom: FC<ButtonAtomProps> = ({
  label,
  onClick,
  icon = null,
  buttonClassName = "",
  textClassName = "",
}) => {
  return (
    <Button onClick={onClick} className={buttonClassName}>
      {icon && cloneElement(icon, { className: "w-4 h-4", strokeWidth: 2 })}
      <span className={textClassName}>{label}</span>
    </Button>
  );
};
