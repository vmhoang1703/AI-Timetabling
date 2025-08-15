import { create } from "zustand";
import { persist } from "zustand/middleware";

interface SidebarState {
  isOpen: boolean;
  openFeatures: Record<string, boolean>;
  setIsOpen: (open: boolean) => void;
  setFeatureOpen: (featureKey: string, open: boolean) => void;
  toggleFeature: (featureKey: string) => void;
  resetFeatures: () => void;
}

export const useSidebarStore = create<SidebarState>()(
  persist(
    (set, get) => ({
      isOpen: true,
      openFeatures: {},

      setIsOpen: (open: boolean) => set({ isOpen: open }),

      setFeatureOpen: (featureKey: string, open: boolean) =>
        set((state) => ({
          openFeatures: {
            ...state.openFeatures,
            [featureKey]: open,
          },
        })),

      toggleFeature: (featureKey: string) => {
        const { openFeatures } = get();
        set({
          openFeatures: {
            ...openFeatures,
            [featureKey]: !openFeatures[featureKey],
          },
        });
      },

      resetFeatures: () => set({ openFeatures: {} }),
    }),
    {
      name: "sidebar-storage",
      partialize: (state) => ({
        isOpen: state.isOpen,
        openFeatures: state.openFeatures,
      }),
    },
  ),
);
