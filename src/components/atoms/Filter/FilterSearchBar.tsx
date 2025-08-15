import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
//import { ChevronDown, Search } from "lucide-react";
import { Search, X } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";

type FilterOption = {
  label: string;
  category: string;
  abbv: string;
};

interface FilterSearchBarProps {
  options: FilterOption[];
  selectedFilters: FilterOption[];
  setSelectedFilters: (filters: FilterOption[]) => void;
  onSearch: (filters: FilterOption[]) => void;
}

const FilterSearchBar = ({
  options,
  selectedFilters,
  setSelectedFilters,
  onSearch,
}: FilterSearchBarProps) => {
  const [query, setQuery] = useState("");
  const handleOptionSelect = (option: FilterOption) => {
    const exists = selectedFilters.some(
      (f) => f.abbv === option.abbv && f.category === option.category,
    );
    if (exists) {
      // remove from selected
      setSelectedFilters(
        selectedFilters.filter((f) => !(f.abbv === option.abbv && f.category === option.category)),
      );
    } else {
      // add to selected
      setSelectedFilters([...selectedFilters, option]);
    }
    setQuery(""); // reset input if needed
  };

  const handleSearchClick = () => {
    onSearch(selectedFilters);
  };

  return (
    <div className="flex items-center gap-3">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <div className="relative w-60 h-9 cursor-pointer">
            {/* <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400 w-4 h-4 pointer-events-none" /> */}
            <Input
              type="text"
              readOnly
              value={query}
              placeholder="Filter..."
              // className="pl-9 pr-3 h-9 rounded-md border border-zinc-200 placeholder:text-zinc-400 cursor-pointer"
              className="h-9 rounded-md border border-zinc-200 placeholder:text-zinc-400 cursor-pointer"
            />
          </div>
        </DropdownMenuTrigger>

        <DropdownMenuContent className="w-60 max-h-60 overflow-auto bg-white">
          {["department", "type", "feature", "group", "building"].map((category) => {
            const group = options.filter((opt) => opt.category === category);
            if (group.length === 0) return null;

            return (
              <div key={category}>
                <DropdownMenuLabel className="text-xs text-zinc-500 uppercase px-2 pt-2 pb-1">
                  {category}
                </DropdownMenuLabel>
                {group.map((opt) => (
                  <DropdownMenuItem
                    key={`${category}-${opt.abbv}`}
                    onClick={() => handleOptionSelect(opt)}
                    className={`text-sm leading-5 tracking-normal cursor-pointer ${
                      selectedFilters.some(
                        (f) => f.abbv === opt.abbv && f.category === opt.category,
                      )
                        ? "bg-blue-100 text-blue-700"
                        : "text-zinc-950"
                    }`}>
                    {opt.label}
                  </DropdownMenuItem>
                ))}
                <DropdownMenuSeparator />
              </div>
            );
          })}
        </DropdownMenuContent>
      </DropdownMenu>

      <Button
        variant="outline"
        className="w-fit h-9 text-sm font-normal leading-5 text-zinc-950"
        onClick={handleSearchClick}>
        <Search className="w-4 h-4" />
        Search
      </Button>

      <div className="flex gap-2 overflow-auto">
        {selectedFilters.map((filter) => (
          <Badge
            key={`${filter.category}-${filter.abbv}`}
            variant="outline"
            className="w-fit h-9 gap-2 bg-blue-50 rounded-md px-3 py-2 flex items-center text-xs font-normal leading-5 text-blue-500">
            {filter.label}
            <X
              className="w-3 h-3"
              onClick={() => {
                setSelectedFilters(
                  selectedFilters.filter(
                    (f) => !(f.category === filter.category && f.abbv === filter.abbv),
                  ),
                );
              }}
            />
          </Badge>
        ))}
      </div>

      <Separator orientation="vertical" className="h-6 bg-zinc-200" />

      <Button
        variant="ghost"
        className="w-fit h-9 rounded-md p-2 text-zinc-500 text-sm font-normal leading-5"
        onClick={() => {
          setSelectedFilters([]);
          setQuery("");
          onSearch([]);
        }}>
        Clear Filters
      </Button>
    </div>
  );
};

export default FilterSearchBar;
