import { createSlice } from '@reduxjs/toolkit';
import initialDashboardData from '../../data/dashboardData.json';

const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState: initialDashboardData.dashboard,
  reducers: {
    removeWidget: (state, action) => {
      const { categoryId, widgetId } = action.payload;
      const category = state.categories.find(cat => cat.id === categoryId);
      if (category) {
        category.widgets = category.widgets.filter(widget => widget.id !== widgetId);
      }
    },
    addWidget: (state, action) => {
      const { categoryId, widgetData } = action.payload;
      const category = state.categories.find(cat => cat.id === categoryId);
      if (category) {
        const newWidget = { ...widgetData, id: `wid_${new Date().getTime()}` };
        category.widgets.push(newWidget);
      }
    },
  },
});

export const { removeWidget, addWidget } = dashboardSlice.actions;
export default dashboardSlice.reducer;