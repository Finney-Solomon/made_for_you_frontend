import React from 'react';
import { TextField, TextFieldProps } from '@mui/material';

export const MfyInput: React.FC<TextFieldProps> = (props) => {
  return (
    <TextField 
      fullWidth 
      variant="outlined" 
      {...props} 
      sx={{ 
        '& .MuiOutlinedInput-root': {
          borderRadius: 2,
          '&:hover fieldset': {
            borderColor: 'primary.main',
          },
        },
        ...props.sx 
      }} 
    />
  );
};
