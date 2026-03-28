import React from 'react';
import { Card, CardProps } from '@mui/material';

export const MfyCard: React.FC<CardProps> = (props) => {
  return (
    <Card 
      elevation={0} 
      {...props} 
      sx={{ 
        borderRadius: 4, 
        border: '1px solid #eaeaea', 
        transition: '0.2s cubic-bezier(0.1, 0, 0, 1)', 
        '&:hover': {
          borderColor: 'primary.main',
          transform: props.variant === 'outlined' ? 'none' : 'translateY(-2px)'
        },
        ...props.sx 
      }} 
    />
  );
};
