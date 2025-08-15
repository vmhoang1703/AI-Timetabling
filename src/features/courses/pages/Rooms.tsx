import type { FC } from "react";
import { Button } from "@/components/ui/button";
import { CirclePlus } from "lucide-react";
import HeaderTitle from "@/components/atoms/HeaderTitle";
import Filter from "@/components/organisms/Filter";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/utils/utils";
import { Link } from "react-router-dom";

import TablePagination from "../components/TablePagination";
import ScheduleTable from "@/components/organisms/ScheduleTable";

import { useRoomStore } from "@/store/room/roomStore";
import { roomActions } from "@/store/room/roomActions";
import type { Room } from "@/types/room";

type FilterOption = {
  label: string;
  abbv: string;
  category: "department" | "type" | "feature" | "group" | "building";
};

const Rooms: FC = () => {
  // Use the store instead of local state
  const {
    rooms,
    isLoading,
    error: roomError,
    roomProperties,
    // getFilteredRooms,
  } = useRoomStore();

  // Local state for UI-specific data
  const [paginatedData, setPaginatedData] = useState<Room[]>([]);
  const [selectedFilters, setSelectedFilters] = useState<
    { label: string; category: string; abbv: string }[]
  >([]);
  const [filterOptions, setFilterOptions] = useState<FilterOption[]>([]);

  const headCellStyle =
    "h-fit px-4 py-3 bg-white border-b border-zinc-200 font-medium text-sm leading-5 text-zinc-500 tracking-normal";
  const headRowStyle =
    "h-[44px] px-4 py-0 bg-white border-b border-zinc-200 font-medium text-sm text-zinc-950 tracking-normal";
  const badgeStyle = {
    Instr: "bg-cyan-50 text-cyan-500",
    LLR: "bg-red-50 text-red-500",
    Adm: "bg-blue-50 text-blue-500",
  };

  // Initialize data on component mount
  useEffect(() => {
    const initializeData = async () => {
      // Fetch room properties for filter options
      await roomActions.fetchRoomProperties();
      // Fetch initial room data
      await roomActions.fetchRooms();
    };

    initializeData();
  }, []);

  // Update filter options when room properties are loaded
  useEffect(() => {
    if (roomProperties) {
      const departmentOptions: FilterOption[] = roomProperties?.departments?.map(department => ({
        label: department.title,
        abbv: department.abbv,
        category: "department",
      })) || [];

      const typeOptions: FilterOption[] = roomProperties?.roomTypes?.map(roomType => ({
        label: roomType.label,
        abbv: roomType.id.toString(),
        category: "type",
      })) || [];

      const featureOptions: FilterOption[] = roomProperties?.roomFeatures?.map(feature => ({
        label: feature.label,
        abbv: feature.id.toString(),
        category: "feature",
      })) || [];

      const groupOptions: FilterOption[] = roomProperties?.groups?.map(group => ({
        label: group.label,
        abbv: group.abbv,
        category: "group",
      })) || [];

      const buildingOptions: FilterOption[] = roomProperties?.buildings?.map(building => ({
        label: building.name,
        abbv: building.abbreviation,
        category: "building",
      })) || [];

      setFilterOptions([
        ...typeOptions,
        ...featureOptions,
        ...groupOptions,
        ...departmentOptions,
        ...buildingOptions,
      ]);
    }
    //console.log("roomProperties in Rooms:", roomProperties);
  }, [roomProperties]);

  // Update paginated data when rooms change
  useEffect(() => {
    setPaginatedData(rooms);
  }, [rooms]);

  const handleSearch = async (filters: { label: string; category: string; abbv: string }[]) => {
    try {
      // Base endpoint
      let endpoint = `/rooms?termId=231379&full=true`;

      // Add filters
      if (filters.length > 0) {
        filters.forEach((filter) => {
          // append each filter with proper format
          endpoint += `&r:${filter.category}=${filter.abbv}`;
        });
      }

      // Use the store's API service through actions
      const store = useRoomStore.getState();
      store.setLoading(true);
      store.setError(null);

      // Make the filtered request
      const response = await fetch(`/api${endpoint}`, {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Basic ${btoa("admin:admin")}`,
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data: Room[] = await response.json();
      console.log("DATA", data)
      store.setRooms(data);
    } catch (error) {
      console.error("Search error:", error);
      const store = useRoomStore.getState();
      store.setError("Search failed. Please try again.");
    } finally {
      const store = useRoomStore.getState();
      store.setLoading(false);
    }
  };

  // Show loading state
  if (isLoading && rooms.length === 0) {
    return (
      <div className="flex flex-col gap-6 w-full">
        <div className="flex justify-center items-center h-64">
          <div className="text-zinc-500">Loading rooms...</div>
        </div>
      </div>
    );
  }



  return (
    <div className="flex flex-col gap-6 w-full">
      {/* Header */}
      <div className="flex justify-between items-center w-full h-fit gap-4">
        <HeaderTitle mainTitle="Rooms" />
        <div className="flex items-center gap-4">
          <Button className="w-fit h-9 bg-zinc-900 rounded-md px-4 py-2 flex items-center gap-2 text-white">
            <CirclePlus className="w-4 h-4 text-white" strokeWidth={2} />
            Add New Rooms
          </Button>
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <Filter
          options={filterOptions}
          selectedFilters={selectedFilters}
          setSelectedFilters={setSelectedFilters}
          onSearch={handleSearch}
        />

        {/* Display error if it exists */}
        {roomError && (
          <div className="text-red-500 text-sm font-medium px-2 py-1 bg-red-50 border border-red-300 rounded">
            {roomError}
          </div>
        )}

        {/* Loading state during search */}
        {isLoading && (
          <div className="text-blue-500 text-sm font-medium px-2 py-1 bg-blue-50 border border-blue-300 rounded">
            Searching rooms...
          </div>
        )}

        <div className="w-full h-fit bg-white border border-zinc-200 rounded-md overflow-auto">
          <Table className="w-full overflow-x-auto">
            <TableHeader>
              <TableRow>
                <TableHead className={`w-36 ${headCellStyle}`}>Name</TableHead>
                <TableHead className={`w-72 ${headCellStyle}`}>Type</TableHead>
                <TableHead className={`w-28 ${headCellStyle}`}>Capacity</TableHead>
                <TableHead className={`w-32 ${headCellStyle}`}>Availability</TableHead>
                <TableHead className={`w-44 ${headCellStyle}`}>Department</TableHead>
                <TableHead className={`w-48 ${headCellStyle}`}>Groups</TableHead>
                <TableHead className={`w-80 ${headCellStyle}`}>Features</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginatedData?.map((room) => (
                <TableRow key={room.uniqueId}>
                  <TableCell className={headRowStyle}>
                    <Link to={`/room/id=${room.uniqueId}`}>
                      {room.building ? room.building.abbreviation : " "} {room.name}
                    </Link>
                  </TableCell>
                  <TableCell className={headRowStyle}>
                    <p className="font-medium text-sm text-zinc-950 tracking-normal">
                      {room.roomType.label}
                    </p>
                  </TableCell>
                  <TableCell className={headRowStyle}>
                    <p className="font-medium text-sm text-zinc-950 tracking-normal">
                      {room.capacity}
                    </p>
                  </TableCell>
                  <TableCell className={headRowStyle}>
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button variant="ghost" className="h-8 w-fit px-0 py-2 text-blue-500">
                          View Detail
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="bg-white w-[90%] max-w-none overflow-auto">
                        <DialogHeader>
                          <DialogTitle>Availability</DialogTitle>
                          <DialogDescription className="text-sm text-zinc-800">
                            {room.availability}
                          </DialogDescription>
                        </DialogHeader>
                        <ScheduleTable />
                      </DialogContent>
                    </Dialog>
                  </TableCell>
                  <TableCell className={headRowStyle}>
                    <div className="flex gap-[6px]">
                      {room.departments.map((department) => (
                        <span
                          key={department.id}
                          className="font-medium text-sm text-zinc-950 tracking-normal gap-2">
                          <Badge
                            className={cn(
                              "text-xs font-medium rounded-[16px] px-2 py-[2px] inline-flex items-center",
                              badgeStyle[
                              (department.external
                                ? department.externalAbbv
                                : department.abbv) as keyof typeof badgeStyle
                              ] || "bg-white text-black",
                            )}>
                            {department.external ? department.externalAbbv : department.abbv}
                          </Badge>
                        </span>
                      ))}
                    </div>
                  </TableCell>
                  <TableCell className={headRowStyle}>
                    {room.groups.map((group) => (
                      <p
                        key={group.id}
                        className="font-medium text-sm text-zinc-950 tracking-normal">
                        {group.label}
                      </p>
                    ))}
                  </TableCell>
                  <TableCell className={headRowStyle}>
                    {room.features.map((feature, index) => (
                      <span
                        key={feature.id}
                        className="font-medium text-sm text-zinc-950 tracking-normal">
                        {feature.label}
                        {index < room.features.length - 1 && ", "}
                      </span>
                    ))}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          <TablePagination<Room> tableData={rooms ?? []} onPageDataChange={setPaginatedData} />
        </div>
      </div>
    </div>
  );
};

export default Rooms;
