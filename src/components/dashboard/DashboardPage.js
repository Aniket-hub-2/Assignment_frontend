// src/components/dashboard/DashboardPage.js

import React from 'react';
import Header from '../ui/Header';
import CategorySection from './CategorySection';
import { useSelector } from 'react-redux'; // Import useSelector
import './DashboardPage.css';
import AddWidgetModal from './AddWidgetModal'; // Import the modal

const DashboardPage = () => {
  // Read the dashboard state from the Redux store
  const dashboard = useSelector((state) => state.dashboard);

  return (
    <div className="dashboard-container">
      <Header />
      <AddWidgetModal />
      <main className="dashboard-main">
        {dashboard.categories.map((category) => (
          <CategorySection
            key={category.id}
            title={category.title}
            widgets={category.widgets}
            categoryId={category.id}
          />
        ))}
      </main>
    </div>
  );
};

export default DashboardPage;