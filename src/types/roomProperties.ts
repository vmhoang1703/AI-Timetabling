export interface RoomPropertiesResponse {
  roomTypes: RoomType[];
  buildings: Building[];
  roomFeatures: RoomFeature[];
  departments: Department[];
  groups: RoomGroup[];
}

export interface RoomType {
  id: number;
  label: string;
  room: boolean;
}

export interface Building {
  id: number;
  abbreviation: string;
  name: string;
  x: number;
  y: number;
}

export interface RoomFeature {
  id: number;
  label: string;
  type: string;
}

export interface Department {
  id: number;
  abbv: string;
  label: string;
  title: string;
  external: boolean;
  externalAbbv?: string;
  externalLabel?: string;
}

export interface RoomGroup {
  id: number;
  abbv: string;
  label: string;
  defaultGroup: boolean;
}
