export interface Room {
  uniqueId: number;
  name: string;
  building?: {
    abbreviation: string;
    id: number;
    name: string;
    x: number;
    y: number;
  };
  roomType: {
    id: number;
    label: string;
  };
  capacity: number;
  availability: string;
  departments: {
    id: number;
    abbv: string;
    label: string;
    title: string;
    external: boolean;
    externalAbbv?: string;
    externalLabel?: string;
  }[];
  groups: {
    abbv: string;
    id: number;
    label: string;
  }[];
  features: {
    abbv: string;
    id: number;
    label: string;
    title: string;
  }[];
}
