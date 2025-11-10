import React from 'react';
import { Spin } from 'antd';

interface LoaderProps {
  width?: string | number;
  height?: string | number;
}

export const Loader: React.FC<LoaderProps> = ({ width = '100%', height = '100%' }) => {
  return (
    <div
      style={{
        width,
        height,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <Spin size="large" />
    </div>
  );
};
