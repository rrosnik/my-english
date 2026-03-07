import React from 'react';
import MuiCheckbox from '@mui/material/Checkbox';

const Checkbox: React.FC<React.ComponentProps<typeof MuiCheckbox>> = (props) => {
  return <MuiCheckbox {...props} />;
};

export default Checkbox;
