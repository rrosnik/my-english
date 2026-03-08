import React from 'react';
import SvgIcon from '@mui/material/SvgIcon';
import VisibilityOn from '../../../../assets/icons/svgs/visibilityOn.svg?react';

const SvgIcon_VisibilityOn: React.FC<React.ComponentProps<typeof SvgIcon>> = (props) => (
  <SvgIcon {...props}>
    <VisibilityOn />
  </SvgIcon>
);

export default SvgIcon_VisibilityOn;
