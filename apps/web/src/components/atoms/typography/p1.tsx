import React from 'react';
import Typography from '@mui/material/Typography';

const P1: React.FC<Omit<React.ComponentProps<typeof Typography<'h1'>>, 'variant' | 'component'>> = (props) => {
  return (
    <Typography<'p'> variant="body1" component="p" {...props}>
      {props.children}
    </Typography>
  );
};

export default P1;
