import { create } from "zustand";
import type { Room } from "../../types/room";
import type { RoomPropertiesResponse } from "../../types/roomProperties";

interface RoomFilters {
  buildingId?: number;
  roomTypeId?: number;
  featureId?: number;
  departmentId?: number;
  groupId?: number;
  searchText?: string;
  minCapacity?: number;
  maxCapacity?: number;
}

interface RoomState {
  rooms: Room[];
  selectedRoom: Room | null;
  isLoading: boolean;
  error: string | null;
  filters: RoomFilters;
  roomProperties: RoomPropertiesResponse | null;

  // Store methods only
  setRooms: (rooms: Room[]) => void;
  setSelectedRoom: (room: Room | null) => void;
  setLoading: (isLoading: boolean) => void;
  setError: (error: string | null) => void;
  setFilters: (filters: Partial<RoomFilters>) => void;
  setRoomProperties: (properties: RoomPropertiesResponse) => void;
  updateRoomInStore: (room: Room) => void;
  removeRoomFromStore: (roomId: string) => void;

  // Computed methods
  getFilteredRooms: () => Room[];
}

export const useRoomStore = create<RoomState>((set, get) => ({
  // Initial state
  rooms: [],
  selectedRoom: null,
  isLoading: false,
  error: null,
  filters: {},
  roomProperties: null,

  // Store methods
  setRooms: (rooms) => set({ rooms }),
  setSelectedRoom: (room) => set({ selectedRoom: room }),
  setLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error }),
  setFilters: (filters) => set((state) => ({ filters: { ...state.filters, ...filters } })),
  setRoomProperties: (properties) => set({ roomProperties: properties }),

  // Computed methods
  getFilteredRooms: () => {
    const { rooms, filters } = get();
    return rooms.filter((room) => {
      if (filters.buildingId && room.building?.id !== filters.buildingId) return false;
      if (filters.roomTypeId && room.roomType.id !== filters.roomTypeId) return false;
      if (filters.departmentId && !room.departments.some((d) => d.id === filters.departmentId))
        return false;
      if (filters.groupId && !room.groups.some((g) => g.id === filters.groupId)) return false;
      if (filters.minCapacity && room.capacity < filters.minCapacity) return false;
      if (filters.maxCapacity && room.capacity > filters.maxCapacity) return false;
      if (filters.searchText) {
        const searchLower = filters.searchText.toLowerCase();
        return (
          room.name.toLowerCase().includes(searchLower) ||
          room.building?.name.toLowerCase().includes(searchLower) ||
          room.roomType.label.toLowerCase().includes(searchLower)
        );
      }
      return true;
    });
  },
  updateRoomInStore: (room) =>
    set((state) => ({
      rooms: state.rooms.map((r) => (r.uniqueId === room.uniqueId ? room : r)),
    })),
  removeRoomFromStore: (roomId) =>
    set((state) => ({
      rooms: state.rooms.filter((r) => r.uniqueId.toString() !== roomId),
    })),
}));
