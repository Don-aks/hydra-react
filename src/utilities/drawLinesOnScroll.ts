import type { RefObject } from 'react';

const prepareSvgPaths = (svg: SVGSVGElement) => {
  const paths = new Map<SVGPathElement, number>();

  svg.querySelectorAll('path').forEach((path) => {
    const length = path.getTotalLength();

    path.style.strokeDasharray = `${length}px`;
    paths.set(path, length);
  });

  return paths;
};

const getAnimation = (scrolled: boolean, length: number) => {
  return [{ strokeDashoffset: scrolled ? length : 0 }, { strokeDashoffset: scrolled ? 0 : length }];
};

interface DrawLinesOptions {
  observerOptions?: IntersectionObserverInit;
  animationOptions?: KeyframeAnimationOptions;
}

export const defaultAnimationOptions: KeyframeAnimationOptions = { duration: 777, fill: 'both' };

const drawLinesOnScroll = (
  svgsRefs: RefObject<null | SVGSVGElement>[],
  {
    observerOptions = { rootMargin: '0px 0px -50%' },
    animationOptions = defaultAnimationOptions,
  }: DrawLinesOptions = {},
) => {
  const svgs = new Map<Element, Map<SVGPathElement, number>>();

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      const paths = svgs.get(entry.target);
      if (!paths) return;

      paths.forEach((length, path) => {
        path.animate(getAnimation(entry.isIntersecting, length), animationOptions);
      });
    });
  }, observerOptions);

  svgsRefs.forEach(({ current }) => {
    if (!current) return;

    svgs.set(current, prepareSvgPaths(current));
    observer.observe(current);
  });

  return () => observer.disconnect();
};

export default drawLinesOnScroll;
