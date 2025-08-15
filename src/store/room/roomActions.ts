import { useRoomStore } from "./roomStore";
import type { Room } from "../../types/room";
import type { RoomPropertiesResponse } from "../../types/roomProperties";
import { apiService } from "@/services/baseApi";

export const roomActions = {
  fetchRooms: async () => {
    const store = useRoomStore.getState();
    store.setLoading(true);
    store.setError(null);

    try {
      const rooms = await apiService.get<Room[]>(
        "/rooms?termId=231379&full=true"
      );
      store.setRooms(rooms);
    } catch (error) {
      store.setError((error as Error).message);
    } finally {
      store.setLoading(false);
    }
  },

  fetchRoomDetail: async (roomId: string) => {
    const store = useRoomStore.getState();
    store.setLoading(true);
    store.setError(null);

    try {
      const room = await apiService.get<Room>(
        `/rooms?termId=231379&r:id=${roomId}&full=true`
      );
      store.setSelectedRoom(room);
      return room;
    } catch (error) {
      store.setError((error as Error).message);
      return null;
    } finally {
      store.setLoading(false);
    }
  },

  fetchRoomProperties: async () => {
    const store = useRoomStore.getState();
    store.setLoading(true);
    store.setError(null);

    try {
      const properties = await apiService.post<RoomPropertiesResponse>(
        "/json?type=org.unitime.timetable.gwt.shared.RoomInterface%24RoomPropertiesRequest",
        {
          loadRoomTypes: true,
          loadDepartments: true,
          loadBuildings: true,
          loadRoomGroups: true,
          loadRoomFeatures: true,
        }
      );
      store.setRoomProperties(properties);
      return properties;
    } catch (error) {
      store.setError((error as Error).message);
      return null;
    } finally {
      store.setLoading(false);
    }
  },

  updateRoom: async (id: string, data: Partial<Room>) => {
    const store = useRoomStore.getState();
    store.setLoading(true);
    store.setError(null);

    try {
      const updatedRoom = await apiService.put<Room>(`/rooms/${id}`, data);
      store.updateRoomInStore(updatedRoom);
    } catch (error) {
      store.setError((error as Error).message);
    } finally {
      store.setLoading(false);
    }
  },

  deleteRoom: async (id: string) => {
    const store = useRoomStore.getState();
    store.setLoading(true);
    store.setError(null);

    try {
      await apiService.delete<void>(`/rooms/${id}`);
      store.removeRoomFromStore(id);
    } catch (error) {
      store.setError((error as Error).message);
    } finally {
      store.setLoading(false);
    }
  },

  getRoomById: async (id: string) => {
    const store = useRoomStore.getState();
    store.setLoading(true);
    store.setError(null);

    try {
      const room = await apiService.get<Room>(
        `/rooms?termId=231379&r:id=${id}&full=true`
      );
      store.setSelectedRoom(room);
    } catch (error) {
      store.setError((error as Error).message);
    } finally {
      store.setLoading(false);
    }
  },
};
