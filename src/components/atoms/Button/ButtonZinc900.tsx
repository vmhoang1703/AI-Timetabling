import type { FC, ReactElement, SVGProps } from "react";
import { cloneElement } from "react";
import { Button } from "@/components/ui/button";

interface ButtonZinc900Props {
  label: string;
  onClick?: () => void;
  icon?: ReactElement<SVGProps<SVGSVGElement>> | null;
}

const ButtonZinc900: FC<ButtonZinc900Props> = ({ label, onClick, icon = null }) => {
  return (
    <Button
      onClick={onClick}
      className="w-fit h-9 bg-zinc-900 rounded-md px-4 py-2 flex items-center gap-2">
      {icon && cloneElement(icon, { className: "w-4 h-4 text-white", strokeWidth: 2 })}
      <span className="font-medium text-sm leading-5 tracking-normal text-white">{label}</span>
    </Button>
  );
};

export default ButtonZinc900;
