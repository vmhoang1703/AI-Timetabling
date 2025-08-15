import { useEffect, useState, useRef } from "react";
import { cn } from "@/utils/utils";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  // PaginationNext,
  // PaginationPrevious,
} from "@/components/ui/pagination";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";

interface TablePaginationProps<T> {
  tableData: T[];
  onPageDataChange?: (pageData: T[]) => void;
}

const TablePagination = <T,>({ tableData, onPageDataChange }: TablePaginationProps<T>) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const lastDataRef = useRef<T[]>([]);
  const totalPages = Math.ceil(tableData.length / itemsPerPage);

  const handlePageChange = (page: number) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
  };

  useEffect(() => {
    const slicedData = tableData.slice(
      (currentPage - 1) * itemsPerPage,
      currentPage * itemsPerPage,
    );
    const previousData = lastDataRef.current;
    const isSameData =
      previousData.length === slicedData.length &&
      previousData.every((item, index) => item === slicedData[index]);
    if (!isSameData) {
      lastDataRef.current = slicedData;
      onPageDataChange?.(slicedData);
    }
  }, [currentPage, itemsPerPage, tableData, onPageDataChange]);

  return (
    <Pagination className="flex items-center justify-between px-6 py-3 border-t border-zinc-200">
      <PaginationContent className="h-8 gap-4">
        <span className="font-medium text-sm text-zinc-950 tracking-normal">
          Showing {(currentPage - 1) * itemsPerPage + 1}-
          {Math.min(currentPage * itemsPerPage, tableData.length)} of {tableData.length}
        </span>
        <div className="flex gap-2">
          <PaginationItem>
            <PaginationLink
              href="#"
              aria-label="Previous"
              onClick={() => handlePageChange(currentPage - 1)}
              className="h-8 w-8 p-2 rounded-md flex items-center justify-center text-zinc-950">
              <ChevronLeft />
            </PaginationLink>
          </PaginationItem>

          {/* Pagination options */}
          {(() => {
            const paginationItems = [];

            // Always show first page
            paginationItems.push(
              <PaginationItem key={1}>
                <PaginationLink
                  href="#"
                  onClick={() => handlePageChange(1)}
                  className={cn(
                    "h-8 w-8 p-2 rounded-md flex items-center justify-center",
                    currentPage === 1
                      ? "bg-zinc-950 text-white"
                      : "bg-white text-zinc-950 border border-zinc-200",
                  )}>
                  1
                </PaginationLink>
              </PaginationItem>,
            );
            // Show second page if applicable
            if (totalPages > 1) {
              paginationItems.push(
                <PaginationItem key={2}>
                  <PaginationLink
                    href="#"
                    onClick={() => handlePageChange(2)}
                    className={cn(
                      "h-8 w-8 p-2 rounded-md flex items-center justify-center",
                      currentPage === 2
                        ? "bg-zinc-950 text-white"
                        : "bg-white text-zinc-950 border border-zinc-200",
                    )}>
                    2
                  </PaginationLink>
                </PaginationItem>,
              );
            }

            // Ellipsis + middle page logic
            if (totalPages >= 3) {
              if (currentPage > 2 && currentPage < totalPages - 1) {
                paginationItems.push(
                  <PaginationItem key="ellipsis-start">
                    <PaginationEllipsis className="h-8 w-8 p-2 rounded-md flex items-center justify-center text-zinc-200" />
                  </PaginationItem>,
                );
                paginationItems.push(
                  <PaginationItem key={currentPage}>
                    <PaginationLink
                      href="#"
                      onClick={() => handlePageChange(currentPage)}
                      className="h-8 w-8 p-2 rounded-md flex items-center justify-center bg-zinc-950 text-white">
                      {currentPage}
                    </PaginationLink>
                  </PaginationItem>,
                );
                paginationItems.push(
                  <PaginationItem key="ellipsis-end">
                    <PaginationEllipsis className="h-8 w-8 p-2 rounded-md flex items-center justify-center text-zinc-200" />
                  </PaginationItem>,
                );
              } else {
                paginationItems.push(
                  <PaginationItem key="ellipsis">
                    <PaginationEllipsis className="h-8 w-8 p-2 rounded-md flex items-center justify-center text-zinc-200" />
                  </PaginationItem>,
                );
              }

              // Always show last page
              paginationItems.push(
                <PaginationItem key={totalPages}>
                  <PaginationLink
                    href="#"
                    onClick={() => handlePageChange(totalPages)}
                    className={cn(
                      "h-8 w-8 p-2 rounded-md flex items-center justify-center",
                      currentPage === totalPages
                        ? "bg-zinc-950 text-white"
                        : "bg-white text-zinc-950 border border-zinc-200",
                    )}>
                    {totalPages}
                  </PaginationLink>
                </PaginationItem>,
              );
            }

            return paginationItems;
          })()}

          <PaginationItem>
            <PaginationLink
              href="#"
              aria-label="Next"
              onClick={() => handlePageChange(currentPage + 1)}
              className="h-8 w-8 p-2 rounded-md flex items-center justify-center text-zinc-950">
              <ChevronRight />
            </PaginationLink>
          </PaginationItem>
        </div>
      </PaginationContent>
      <PaginationContent className="h-8 gap-3">
        <Select
          onValueChange={(value) => {
            setItemsPerPage(Number(value));
            setCurrentPage(1); // reset to page 1
          }}>
          <SelectTrigger className="w-fit h-8 rounded-sm border border-zinc-200 px-[10px] py-[6px] gap-2 bg-white text-zinc-950">
            <SelectValue placeholder={`${itemsPerPage} / page`} />
          </SelectTrigger>
          <SelectContent className="border border-zinc-200 bg-white text-zinc-950">
            <SelectGroup>
              {[5, 10, 20].map((count) => (
                <SelectItem key={count} value={count.toString()}>
                  {count} / page
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
        <div className="flex items-center gap-2">
          <span className="font-medium text-sm text-zinc-950 tracking-normal">Go to page</span>

          <Input
            id="pagination-jump"
            type="text"
            className="w-[56px] h-8 bg-white rounded-sm border border-zinc-200 text-center font-medium text-sm text-zinc-950 tracking-normal"
            placeholder="1"
            onInput={(e) => {
              const value = e.currentTarget.value.replace(/\D/g, "");
              if (value) handlePageChange(Number(value));
            }}
          />
        </div>
      </PaginationContent>
    </Pagination>
  );
};

export default TablePagination;
