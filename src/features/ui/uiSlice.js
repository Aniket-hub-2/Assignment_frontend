import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  isModalOpen: false,
  currentCategoryId: null,
  timeRange: 'last-2-days', 
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    openModal: (state, action) => {
      state.isModalOpen = true;
      state.currentCategoryId = action.payload.categoryId;
    },
    closeModal: (state) => {
      state.isModalOpen = false;
      state.currentCategoryId = null;
    },
    setTimeRange: (state, action) => {
      state.timeRange = action.payload;
    },
  },
});

export const { openModal, closeModal, setTimeRange } = uiSlice.actions;
export default uiSlice.reducer;