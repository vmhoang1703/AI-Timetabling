import type { FC, ReactElement, SVGProps } from "react";
import { cloneElement } from "react";
import { Button } from "@/components/ui/button";

interface ButtonWhiteProps {
  label: string;
  onClick?: () => void;
  icon?: ReactElement<SVGProps<SVGSVGElement>> | null;
}

const ButtonWhite: FC<ButtonWhiteProps> = ({ label, onClick, icon = null }) => {
  return (
    <Button
      onClick={onClick}
      className="w-fit h-9 bg-white border border-zinc-200 rounded-md px-4 py-2 flex items-center gap-2">
      {icon && cloneElement(icon, { className: "w-4 h-4 text-zinc-950", strokeWidth: 2 })}
      <span className="font-medium text-sm leading-5 text-zinc-950 tracking-normal">{label}</span>
    </Button>
  );
};
export default ButtonWhite;
