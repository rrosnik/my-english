import React from 'react';
import { Button as MuiButton } from '@mui/material';

type ButtonProps = React.ComponentProps<typeof MuiButton>;

const Button = (props: ButtonProps) => {
  return <MuiButton {...props}>{props.children}</MuiButton>;
};

export default Button;
