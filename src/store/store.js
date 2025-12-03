import { create } from "zustand";
import axios from "axios";

const useStore = create((set) => ({
  characters: [],
  page: 1,
  totalPages: 1,
  loading: false,

  setPage: (page) => set({ page }),

  fetchCharacters: async (page = 1) => {
    set({ loading: true });

    try {
      const res = await axios.get(
        `https://rickandmortyapi.com/api/character?page=${page}`
      );

      set({
        characters: res.data.results,
        totalPages: res.data.info.pages,
        page: page,
        loading: false,
      });
    } catch (error) {
      console.error("Error al cargar personajes:", error);
      set({ loading: false });
    }
  },
}));

export default useStore;
