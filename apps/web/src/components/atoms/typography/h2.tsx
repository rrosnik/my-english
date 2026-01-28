import React from 'react';
import Typography from '@mui/material/Typography';

const H2: React.FC<Omit<React.ComponentProps<typeof Typography<'h2'>>, 'variant' | 'component'>> = (props) => {
  return (
    <Typography<'h2'> variant="h2" component="h2" {...props}>
      {props.children}
    </Typography>
  );
};

export default H2;
