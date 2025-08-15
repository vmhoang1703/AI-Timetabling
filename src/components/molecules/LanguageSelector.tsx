/** biome-ignore-all lint/a11y/useSemanticElements: Using button element for language selector is appropriate here */
import { useState } from "react";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Button } from "../ui/button";
import { Command, CommandGroup, CommandItem, CommandList } from "../ui/command";
import { useLanguageStore } from "@/store/languageStore";
import { Check, ChevronsUpDown } from "lucide-react";
import { cn } from "@/utils/utils";
import { useSidebarStore } from "@/store/leftSidebarStore";

const languages = [
  {
    id: "en",
    icon: "/images/en-flag.svg",
    label: "English",
  },
];

const LanguageSelector = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { language, setLanguage } = useLanguageStore();
  const { isOpen: isOpenSidebar } = useSidebarStore();

  const selectedLang = languages.find((lang) => lang.id === language);

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        {isOpenSidebar ? (
          <Button
            variant="outline"
            role="combobox"
            aria-expanded={isOpen}
            className="w-full justify-between rounded-full border-zinc-700">
            <span className="flex items-center gap-2 text-sm font-normal text-[#151D48]">
              {selectedLang?.icon && (
                <img src={selectedLang.icon} alt="" className="w-6 h-6 rounded-full" />
              )}
              {selectedLang?.label ?? "Select language..."}
            </span>
            <ChevronsUpDown className="opacity-50" />
          </Button>
        ) : (
          <div className="w-10 h-10 border border-zinc-200 rounded-full flex items-center justify-center cursor-pointer mx-auto">
            {selectedLang?.icon && (
              <img src={selectedLang.icon} alt="" className="w-6 h-6 rounded-full" />
            )}
          </div>
        )}
      </PopoverTrigger>

      <PopoverContent className="w-[200px] bg-white p-0" side="top" align="start">
        <Command>
          <CommandList>
            <CommandGroup>
              {languages.map((lang) => (
                <CommandItem
                  key={lang.id}
                  onSelect={() => {
                    setLanguage(lang.id);
                    setIsOpen(false);
                  }}>
                  <span className="flex items-center gap-2">
                    <img src={lang.icon} alt="" className="w-5 h-5 rounded-full" />
                    {lang.label}
                  </span>
                  <Check
                    className={cn("ml-auto", language === lang.id ? "opacity-100" : "opacity-0")}
                  />
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
};

export default LanguageSelector;
