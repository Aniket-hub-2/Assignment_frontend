// src/components/ui/Header.js
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { openModal, setTimeRange } from '../../features/ui/uiSlice'; // Import
import './Header.css';

const Header = () => {
  const dispatch = useDispatch(); // Get dispatch
    const timeRange = useSelector((state) => state.ui.timeRange);


  const handleOpenModal = () => {
    dispatch(openModal({})); // Dispatch without a categoryId
  };
  const handleTimeRangeChange = (e) => {
    // Dispatch the action with the new value
    dispatch(setTimeRange(e.target.value));
    // In a real app, you might also trigger a data refetch here
    console.log(`Time range changed to: ${e.target.value}`);
  };

  return (
    <header className="app-header">
      <h1 className="header-title">CNAPP Dashboard</h1>
      <div className="header-actions">
        {/* Add the onClick handler */}
        <button onClick={handleOpenModal} className="action-btn">
          Add Widget
        </button>
        <select
          className="action-select"
          value={timeRange}
          onChange={handleTimeRangeChange}
        >
          <option value="last-2-days">Last 2 days</option>
          <option value="last-7-days">Last 7 days</option>
          <option value="last-30-days">Last 30 days</option>
        </select>
      </div>
    </header>
  );
};

export default Header;