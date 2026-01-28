import React from 'react';
import Typography from '@mui/material/Typography';

const P2: React.FC<Omit<React.ComponentProps<typeof Typography<'h1'>>, 'variant' | 'component'>> = (props) => {
  return (
    <Typography<'p'> variant="body2" component="p" {...props}>
      {props.children}
    </Typography>
  );
};

export default P2;
