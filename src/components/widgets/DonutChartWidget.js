// src/components/widgets/DonutChartWidget.js

import React from 'react';
import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

const DonutChartWidget = ({ data }) => {
  // We need to transform our data into the format Chart.js expects
  const chartData = {
    labels: data.series.map(item => item.label),
    datasets: [
      {
        label: 'Count',
        data: data.series.map(item => item.value),
        backgroundColor: data.series.map(item => item.color),
        borderColor: data.series.map(item => item.color),
        borderWidth: 1,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '70%', // This creates the "donut" hole in the middle
    plugins: {
      legend: {
        position: 'right',
        labels: {
          usePointStyle: true,
          pointStyle: 'circle',
          padding: 20,
        },
      },
      tooltip: {
        enabled: true,
      },
    },
  };

  return (
    <div style={{ position: 'relative', height: '150px', width: '100%' }}>
      {data.total && (
        <div style={{
            position: 'absolute',
            top: '50%',
            left: '35%', // Adjust this to center based on legend width
            transform: 'translate(-50%, -50%)',
            textAlign: 'center',
            fontSize: '1.5rem',
            fontWeight: 'bold',
          }}
        >
          {data.total}
        </div>
      )}
      <Doughnut data={chartData} options={options} />
    </div>
  );
};

export default DonutChartWidget;