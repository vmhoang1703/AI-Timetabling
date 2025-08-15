import { Button } from "@/components/ui/button";
import { SlidersHorizontal } from "lucide-react";

const FilterView = () => {
  return (
    <Button className="w-[77px] h-8 rounded-md bg-white px-3 border border-zinc-200 flex items-center text-xs leading-4 text-zinc-950">
      <SlidersHorizontal className="w-4 h-4" />
      View
    </Button>
  );
};

export default FilterView;
