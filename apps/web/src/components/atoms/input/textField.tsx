import React from 'react';
import MuiTextField from '@mui/material/TextField';

const TextField: React.FC<React.ComponentProps<typeof MuiTextField>> = (props) => {
  return <MuiTextField variant="outlined" {...props} />;
};

export default TextField;
