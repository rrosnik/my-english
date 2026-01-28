import React from 'react';
import Typography from '@mui/material/Typography';

const H1: React.FC<Omit<React.ComponentProps<typeof Typography<'h1'>>, 'variant' | 'component'>> = (props) => {
  return (
    <Typography<'h1'> variant="h1" component="h1" {...props}>
      {props.children}
    </Typography>
  );
};

export default H1;
