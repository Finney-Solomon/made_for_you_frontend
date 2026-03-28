import React from 'react';
import { Button, ButtonProps } from '@mui/material';

export const MfyButton: React.FC<ButtonProps> = (props) => {
  return (
    <Button 
      variant="contained" 
      disableElevation 
      {...props} 
      sx={{ 
        borderRadius: 2, 
        textTransform: 'none', 
        fontWeight: 700,
        px: 3,
        py: 1.2,
        ...props.sx 
      }} 
    />
  );
};
