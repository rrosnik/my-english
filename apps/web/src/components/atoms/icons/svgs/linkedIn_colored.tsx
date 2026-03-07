import React from 'react';
import SvgIcon from '@mui/material/SvgIcon';
import LinkedIn_Colored from '../../../../assets/icons/svgs/linkedIn_colored.svg?react';

const SvgIcon_LinkedIn_colored: React.FC<React.ComponentProps<typeof SvgIcon>> = (props) => (
  <SvgIcon {...props}>
    <LinkedIn_Colored />
  </SvgIcon>
);

export default SvgIcon_LinkedIn_colored;
