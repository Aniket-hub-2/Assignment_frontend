// src/components/dashboard/AddWidgetModal.js

import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { closeModal } from '../../features/ui/uiSlice';
import { addWidget } from '../../features/dashboard/dashboardSlice';
import './AddWidgetModal.css';

// This would typically come from an API
const availableWidgets = [
  { id: 'cspm_1', name: 'Cloud Security Posture', category: 'CSPM', type: 'NoData', data: { message: 'CSPM Widget Data' } },
  { id: 'cspm_2', name: 'Compliance Overview', category: 'CSPM', type: 'NoData', data: { message: 'Compliance Widget Data' } },
  { id: 'cwpp_1', name: 'Container Vulnerabilities', category: 'CWPP', type: 'NoData', data: { message: 'Container Widget Data' } },
  { id: 'cwpp_2', name: 'Host Security Alerts', category: 'CWPP', type: 'NoData', data: { message: 'Host Widget Data' } },
  { id: 'reg_1', name: 'Image Scan Results', category: 'Image', type: 'NoData', data: { message: 'Image Scan Data' } },
];


const AddWidgetModal = () => {
  const dispatch = useDispatch();
  
  // Get all categories from the dashboard state to populate the dropdown
  const categories = useSelector((state) => state.dashboard.categories);
  const { isModalOpen, currentCategoryId } = useSelector((state) => state.ui);
  
  const [selectedWidgets, setSelectedWidgets] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  
  // **NEW**: Local state to hold the category selected inside the modal
  const [targetCategoryId, setTargetCategoryId] = useState(currentCategoryId);

  // **NEW**: This ensures the local state updates if the modal is opened for a specific category
  useEffect(() => {
    setTargetCategoryId(currentCategoryId);
  }, [currentCategoryId]);

  const handleClose = () => {
    setSelectedWidgets([]);
    setSearchTerm('');
    dispatch(closeModal());
  };

  const handleCheckboxChange = (widgetId) => {
    setSelectedWidgets(prev =>
      prev.includes(widgetId)
        ? prev.filter(id => id !== widgetId)
        : [...prev, widgetId]
    );
  };
  
  const handleConfirm = () => {
    // **UPDATED**: Use either the pre-selected category or the one chosen in the modal
    const finalCategoryId = currentCategoryId || targetCategoryId;

    if (!finalCategoryId) {
      alert("Please select a category.");
      return;
    }

    selectedWidgets.forEach(widgetId => {
      const widgetToAdd = availableWidgets.find(w => w.id === widgetId);
      if (widgetToAdd) {
        const newWidgetData = {
          title: widgetToAdd.name,
          type: widgetToAdd.type,
          data: widgetToAdd.data,
        };
        // Use the finalCategoryId here
        dispatch(addWidget({ categoryId: finalCategoryId, widgetData: newWidgetData }));
      }
    });
    handleClose();
  };

  const filteredWidgets = availableWidgets.filter(widget =>
    widget.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (!isModalOpen) {
    return null;
  }

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h2>Add Widget</h2>
          <button onClick={handleClose} className="close-button">&times;</button>
        </div>
        <div className="modal-body">
          {/* **NEW**: Conditionally render the category selector */}
          {!currentCategoryId && (
            <div className="category-selector" style={{marginBottom: '1rem'}}>
              <label htmlFor="category-select" style={{marginRight: '0.5rem'}}>Add to category:</label>
              <select 
                id="category-select" 
                value={targetCategoryId || ''}
                onChange={(e) => setTargetCategoryId(e.target.value)}
                style={{width: '100%', padding: '0.5rem'}}
              >
                <option value="" disabled>-- Select a category --</option>
                {categories.map(cat => (
                  <option key={cat.id} value={cat.id}>{cat.title}</option>
                ))}
              </select>
            </div>
          )}
          
          <input
            type="text"
            placeholder="Search widgets..."
            className="search-input"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <div className="widget-list">
            {filteredWidgets.map(widget => (
              <div key={widget.id} className="widget-list-item">
                <input
                  type="checkbox"
                  id={widget.id}
                  checked={selectedWidgets.includes(widget.id)}
                  onChange={() => handleCheckboxChange(widget.id)}
                />
                <label htmlFor={widget.id}>{widget.name}</label>
              </div>
            ))}
          </div>
        </div>
        <div className="modal-footer">
          <button onClick={handleClose} className="btn-cancel">Cancel</button>
          <button onClick={handleConfirm} className="btn-confirm">Confirm</button>
        </div>
      </div>
    </div>
  );
};

export default AddWidgetModal;