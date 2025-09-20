// src/components/dashboard/Widget.js

import React from 'react';
import { useDispatch } from 'react-redux'; // Import useDispatch
import { removeWidget } from '../../features/dashboard/dashboardSlice'; // Import the action

// ... (imports for specific widget components)
import DonutChartWidget from '../widgets/DonutChartWidget';
import StackedBarWidget from '../widgets/StackedBarWidget';
import NoDataWidget from '../widgets/NoDataWidget';
import './Widget.css';

const Widget = ({ title, type, data, widgetId, categoryId }) => {
  const dispatch = useDispatch(); // Get the dispatch function

  const handleRemoveWidget = () => {
    // Dispatch the removeWidget action with the required payload
    dispatch(removeWidget({ categoryId, widgetId }));
  };

  // ... (renderWidgetContent function remains the same)
  const renderWidgetContent = () => {
    switch (type) {
      case 'DonutChart':
      case 'DonutChartWithTotal':
        return <DonutChartWidget data={data} />;
      case 'StackedBar':
        return <StackedBarWidget data={data} />;
      case 'NoData':
        return <NoDataWidget data={data} />;
      default:
        return <div>Invalid widget type</div>;
    }
  };

  return (
    <div className="widget-card">
      <div className="widget-header">
        <h3 className="widget-title">{title}</h3>
        <button onClick={handleRemoveWidget} className="remove-widget-btn">
          &times;
        </button>
      </div>
      <div className="widget-content">
        {renderWidgetContent()}
      </div>
    </div>
  );
};

export default Widget;