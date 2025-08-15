// import FilterCourse from "../atoms/Filter/FilterCourse";
// import FilterCourseNumber from "../atoms/Filter/FilterCourseNumber";
//import type { Room } from "@/interfaces/room";
import FilterSearchBar from "../atoms/Filter/FilterSearchBar";
import { DropdownMenu, DropdownMenuTrigger } from "../ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { SlidersHorizontal } from "lucide-react";

type FilterOption = {
  label: string;
  category: string;
  abbv: string;
};

interface FilterProps {
  options?: FilterOption[];
  selectedFilters?: FilterOption[]; // array instead of single
  setSelectedFilters?: (filters: FilterOption[]) => void;
  onSearch?: (filters: FilterOption[]) => void;
}

const Filter = ({ options, selectedFilters, setSelectedFilters, onSearch }: FilterProps) => {
  return (
    <div className="flex w-full h-fit justify-between">
      {/* <div className="flex w-fit h-fit gap-2"> */}
      <FilterSearchBar
        options={options ?? []}
        selectedFilters={selectedFilters ?? []}
        setSelectedFilters={setSelectedFilters ?? (() => {})}
        onSearch={onSearch ?? (() => {})}
      />

      <div className="flex w-fit h-fit gap-3">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="outline"
              className="w-20 h-9 rounded-md bg-white px-3 py-2 border border-zinc-200 flex items-center text-xs leading-4 text-zinc-950">
              <SlidersHorizontal className="w-4 h-4" />
              Sort
            </Button>
          </DropdownMenuTrigger>
        </DropdownMenu>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="outline"
              className="w-20 h-9 rounded-md bg-white px-3 py-2 border border-zinc-200 flex items-center text-xs leading-4 text-zinc-950">
              <SlidersHorizontal className="w-4 h-4" />
              View
            </Button>
          </DropdownMenuTrigger>
        </DropdownMenu>
      </div>
    </div>
  );
};

export default Filter;
