import React from 'react';
import SvgIcon from '@mui/material/SvgIcon';
import VisibilityOff from '../../../../assets/icons/svgs/visibilityOff.svg?react';

const SvgIcon_VisibilityOff: React.FC<React.ComponentProps<typeof SvgIcon>> = (props) => (
  <SvgIcon {...props}>
    <VisibilityOff />
  </SvgIcon>
);

export default SvgIcon_VisibilityOff;
