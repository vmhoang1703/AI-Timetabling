import { Button } from "@/components/ui/button";
import { MoveLeft } from "lucide-react";

const HeaderReturnButton = () => {
  return (
    <Button
      variant="outline"
      className="w-9 h-9 rounded-md py-2 px-4 bg-white border border-zinc-200 flex items-center justify-center"
      type="button">
      <MoveLeft className="w-4 h-4" />
    </Button>
  );
};

export default HeaderReturnButton;
