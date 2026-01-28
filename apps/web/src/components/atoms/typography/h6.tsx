import React from 'react';
import Typography from '@mui/material/Typography';

const H6: React.FC<Omit<React.ComponentProps<typeof Typography<'h6'>>, 'variant' | 'component'>> = (props) => {
  return (
    <Typography<'h6'> variant="h6" component="h6" {...props}>
      {props.children}
    </Typography>
  );
};

export default H6;
