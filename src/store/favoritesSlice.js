import { createSlice } from '@reduxjs/toolkit';

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState: {
    items: []
  },
  reducers: {
    toggleFavorite: (state, action) => {
      const filtered = state.items.filter(item => item.id !== action.payload.id);
      
      if (filtered.length === state.items.length) {
        state.items.push(action.payload);
      } else {
        state.items = filtered;
      }
    }
  }
});

export const { toggleFavorite } = favoritesSlice.actions;
export default favoritesSlice.reducer;