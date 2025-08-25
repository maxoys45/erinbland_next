import { create } from "zustand";

import type { UIState } from "@/@types/ui";

export const useUIStore = create<UIState>((set) => ({
  isLoading: false,
  isMenuOpen: false,
  toggleMenu: () => set((state) => ({ isMenuOpen: !state.isMenuOpen })),

  // isModalOpen: false,
  // toggleModal: () => set((state) => ({ isModalOpen: !state.isModalOpen })),
}));
