import { Button } from "@/components/ui/button";
import { CirclePlus } from "lucide-react";

const FilterCourse = () => {
  return (
    <Button
      variant="outline"
      className="w-fit h-8 gap-2 rounded-md px-3 py-2 bg-white border-zinc-200 border border-dashed">
      <CirclePlus className="w-4 h-4" />
      <span className="font-medium text-xs leading-4 tracking-normal text-zinc-950">Course</span>
    </Button>
  );
};

export default FilterCourse;
