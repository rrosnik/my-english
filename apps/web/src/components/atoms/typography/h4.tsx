import React from 'react';
import Typography from '@mui/material/Typography';

const H4: React.FC<Omit<React.ComponentProps<typeof Typography<'h4'>>, 'variant' | 'component'>> = (props) => {
  return (
    <Typography<'h4'> variant="h4" component="h4" {...props}>
      {props.children}
    </Typography>
  );
};

export default H4;
