import { Card, CardContent, Grid } from '@mui/material';
import './index.scss';
import styled from '@emotion/styled';
import Slideshow from '../../components/organisms/slideshow';
import SignupForm from '../../components/organisms/forms/SignupForm';
import { useLayoutEffect, useRef, useState } from 'react';

const PageCenter = styled.div`
  position: absolute;
  display: block flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  width: 100%;
`;

const Container = styled(Card)`
  width: min(65rem, 90%);
  height: content;
`;

const SignupPage = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [slideShowOn, setSlideShowOn] = useState<boolean>(false);

  useLayoutEffect(() => {
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const width = entry.borderBoxSize[0].inlineSize;
        if (width <= 700) {
          setSlideShowOn(false);
        } else {
          setSlideShowOn(true);
        }
      }
    });
    if (containerRef.current) observer.observe(containerRef.current);

    return () => observer.disconnect(); // to destroy observer on the container
  }, [containerRef]);

  return (
    <PageCenter>
      <Container ref={containerRef}>
        <CardContent>
          <Grid container size={12}>
            {slideShowOn && (
              <Grid size={6} flex={1}>
                <Slideshow
                  interval={5000}
                  imageSources={['https://picsum.photos/200/300', 'https://picsum.photos/250/300', 'https://picsum.photos/300/200', 'https://picsum.photos/200/200', 'https://picsum.photos/300/300']}
                />
              </Grid>
            )}
            <Grid size={slideShowOn ? 6 : 12} flex={1}>
              <SignupForm />
            </Grid>
          </Grid>
        </CardContent>
      </Container>
    </PageCenter>
  );
};

export default SignupPage;
