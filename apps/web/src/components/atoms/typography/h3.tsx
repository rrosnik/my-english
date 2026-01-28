import React from 'react';
import Typography from '@mui/material/Typography';

const H3: React.FC<Omit<React.ComponentProps<typeof Typography<'h3'>>, 'variant' | 'component'>> = (props) => {
  return (
    <Typography<'h3'> variant="h3" component="h3" {...props}>
      {props.children}
    </Typography>
  );
};

export default H3;
