import React from 'react';
import styled from '@emotion/styled';
import P2 from '../../typography/p2';

const Divider = styled(P2)`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  width: 100%;

  &::before,
  &::after {
    content: '';
    flex: 1;
    height: 1px;
    background: #6f687d;
  }
`;

type HorizontalDividerProps = {
  text: string;
};

const HorizontalDivider: React.FC<HorizontalDividerProps & React.ComponentProps<typeof P2>> = ({ text, ...rest }) => {
  return <Divider {...rest}>{text}</Divider>;
};

export default HorizontalDivider;
