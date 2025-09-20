// src/components/dashboard/CategorySection.js
import React from 'react';
import Widget from './Widget';
import { useDispatch } from 'react-redux'; // Import
import { openModal } from '../../features/ui/uiSlice'; // Import
import './CategorySection.css';

const CategorySection = ({ title, widgets, categoryId }) => {
  const dispatch = useDispatch(); // Get dispatch

  const handleAddWidget = () => {
    // Dispatch the openModal action with the current category's ID
    dispatch(openModal({ categoryId }));
  };

  return (
    <section className="category-section">
      <div className="category-header">
        <h2 className="category-title">{title}</h2>
      </div>
      <div className="widgets-grid">
        {widgets.map((widget) => (
          <Widget
            key={widget.id}
            widgetId={widget.id}
            categoryId={categoryId}
            title={widget.title}
            type={widget.type}
            data={widget.data}
          />
        ))}
        {/* The placeholder for adding a new widget */}
        <div className="add-widget-placeholder">
          <button onClick={handleAddWidget} className="add-widget-btn">
            + Add Widget
          </button>
        </div>
      </div>
    </section>
  );
};

export default CategorySection;