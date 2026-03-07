import React from 'react';
import SvgIcon from '@mui/material/SvgIcon';
import Google_Colored from '../../../../assets/icons/svgs/google_colored.svg?react';

const SvgIcon_Google_colored: React.FC<React.ComponentProps<typeof SvgIcon>> = (props) => (
  <SvgIcon {...props}>
    <Google_Colored />
  </SvgIcon>
);

export default SvgIcon_Google_colored;
