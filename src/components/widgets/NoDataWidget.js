// src/components/widgets/NoDataWidget.js

import React from 'react';

const NoDataWidget = ({ data }) => {
  return (
    <div style={{ color: '#888' }}>
      <p>{data.message}</p>
    </div>
  );
};

export default NoDataWidget;