export const breakpoints = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
} as const;

export type TwBpType = keyof typeof breakpoints;

const getTwBp = (bp: TwBpType): number => {
  return breakpoints[bp];
};

export default getTwBp;
