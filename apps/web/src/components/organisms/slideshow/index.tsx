import React, { useCallback, useEffect, useRef, useState } from 'react';
import styled from '@emotion/styled';
import { Typography } from '@mui/material';

//
const Container = styled.section`
  position: relative;
  border-radius: 0.5rem;
  overflow: hidden;
  width: 100%;
  height: 100%;
  isolation: isolate;
`;

const Title = styled((props: Partial<React.ComponentProps<typeof Typography<React.ElementType<unknown, 'h2'>>>>) => <Typography variant="h2" component="h2" {...props} />)`
  position: absolute;
  z-index: 10;
  color: white;
  top: 1.5rem;
  left: 1.5rem;
  text-shadow: 0 0 10px rgba(0, 0, 0, 0.7);
`;

const Slides = styled.div`
  position: absolute;
  isolation: isolate;
  inset: 0;
  overflow: hidden;
`;

const Slide = styled.article`
  position: absolute;
  overflow: hidden;
  width: 100%;
  height: 100%;
  opacity: 0;
  transition: opacity 0.5s ease-in-out;

  &.active {
    opacity: 1;
    z-index: 1;
  }

  h3 {
    position: absolute;
    bottom: 4rem;
    left: 50%;
    transform: translateX(-50%);
    color: white;
  }

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

const Controls = styled.div`
  position: absolute;
  display: flex;
  gap: 0.3rem;
  justify-content: center;
  bottom: 1.5rem;
  left: 50%;
  transform: translateX(-50%);
`;

const SlideProgressBar = styled.button<{ interval: number }>`
  --progress-width: 3rem;
  --progress-height: 0.25rem;
  --progress-radius: 0.1rem;
  --progress-duration: ${(props) => props.interval}ms;

  position: relative;
  overflow: hidden;
  border: unset;
  width: var(--progress-height);
  border-radius: var(--progress-radius);
  padding: 0;
  height: var(--progress-height);
  background-color: gray;
  cursor: pointer;
  transition: width 0.2s ease-in-out;

  &::after {
    content: '';
    position: absolute;
    left: 0;
    top: 0;
    height: 100%;
    width: 0;
    background-color: white;
  }

  &.shown {
    background-color: white;
  }

  &.active {
    width: var(--progress-width);
    &::after {
      transition: width var(--progress-duration) linear;
      width: var(--progress-width);
    }
  }
`;

type SlideshowProps = {
  imageSources: string[];
  interval?: number; // in milliseconds
};

const Slideshow: React.FC<SlideshowProps> = (props) => {
  const intervalIdRef = useRef<NodeJS.Timer | null>(null);
  const [slideIndex, setSlideIndex] = useState<number>(0);
  const [interval] = useState<number>(props.interval || 4000);

  const initOrResetInterval = useCallback(() => {
    if (intervalIdRef.current) clearInterval(intervalIdRef.current);
    // init new interval
    intervalIdRef.current = setInterval(() => {
      setSlideIndex((prev) => {
        if (props.imageSources.length === 0) return prev;
        return (prev + 1) % props.imageSources.length;
      });
    }, props.interval);
  }, []);
  useEffect(() => {
    initOrResetInterval();
    return () => {
      if (intervalIdRef.current) {
        clearInterval(intervalIdRef.current);
      }
    };
  }, [setSlideIndex]);

  return (
    <Container aria-roledescription="carousel" aria-label="ads">
      <Title>Myglish</Title>
      <Slides>
        {props.imageSources.map((src, index) => (
          <Slide key={index} className={index === slideIndex ? 'active' : 'inactive'} aria-hidden={index !== slideIndex}>
            <Typography variant="h3" component="h3">
              slide title
            </Typography>
            <img src={src} alt="nothing" />
          </Slide>
        ))}
      </Slides>
      <Controls>
        {props.imageSources.map((src, index) => (
          <SlideProgressBar
            key={index}
            interval={interval}
            className={`${index === slideIndex && 'active'} ${index < slideIndex && 'shown'}`}
            aria-hidden={index !== slideIndex}
            onClick={() =>
              setSlideIndex(() => {
                initOrResetInterval();
                return index;
              })
            }
          />
        ))}
      </Controls>
    </Container>
  );
};

export default Slideshow;
