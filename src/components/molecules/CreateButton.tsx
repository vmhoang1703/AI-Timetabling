import type { FC } from "react";
import { CirclePlus } from "lucide-react";

interface CreateButtonProps {
  onClick?: () => void;
}

const CreateButton: FC<CreateButtonProps> = ({ onClick }) => {
  return (
    <button
      type="button"
      className="w-[100px] h-9 flex items-center justify-center gap-2 rounded-full bg-zinc-950"
      onClick={onClick}>
      <CirclePlus className="w-5 h-5 text-white" />
      <p className="text-sm text-white font-medium">Create</p>
    </button>
  );
};

export default CreateButton;
