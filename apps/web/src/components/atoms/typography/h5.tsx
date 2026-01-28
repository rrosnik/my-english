import React from 'react';
import Typography from '@mui/material/Typography';

const H5: React.FC<Omit<React.ComponentProps<typeof Typography<'h5'>>, 'variant' | 'component'>> = (props) => {
  return (
    <Typography<'h5'> variant="h5" component="h5" {...props}>
      {props.children}
    </Typography>
  );
};

export default H5;
