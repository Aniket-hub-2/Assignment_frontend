// src/components/widgets/StackedBarWidget.js

import React from 'react';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const StackedBarWidget = ({ data }) => {
  // We need to structure the data for a stacked bar chart.
  // Each item in the series will be its own dataset.
  const chartData = {
    labels: ['Issues'], // A single category label for the bar
    datasets: data.series.map(item => ({
      label: item.label,
      data: [item.value],
      backgroundColor: item.color,
    })),
  };

  const options = {
    indexAxis: 'y', // This makes the bar horizontal
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false, // Hide the legend as per the design
      },
      title: {
        display: false,
      },
    },
    scales: {
      x: {
        stacked: true, // Stack the bars on the x-axis
        grid: {
          display: false, // Hide grid lines
        },
        ticks: {
          display: false, // Hide axis ticks
        },
        border: {
          display: false, // Hide axis border
        },
      },
      y: {
        stacked: true, // Stack the bars on the y-axis
        grid: {
          display: false, // Hide grid lines
        },
        ticks: {
          display: false, // Hide axis ticks
        },
        border: {
          display: false, // Hide axis border
        },
      },
    },
  };

  return (
    <div style={{ width: '100%' }}>
      <div style={{ marginBottom: '0.5rem' }}>
        <span style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>{data.total} </span>
        <span style={{ color: '#666' }}>{data.totalLabel}</span>
      </div>
      <div style={{ height: '40px', marginBottom: '0.5rem' }}>
        <Bar options={options} data={chartData} />
      </div>
      <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center' }}>
        {data.series.map(item => (
          <div key={item.label} style={{ fontSize: '0.8rem' }}>
            <span style={{
              display: 'inline-block',
              width: '10px',
              height: '10px',
              backgroundColor: item.color,
              borderRadius: '50%',
              marginRight: '5px'
            }}></span>
            {item.label} ({item.value})
          </div>
        ))}
      </div>
    </div>
  );
};

export default StackedBarWidget;