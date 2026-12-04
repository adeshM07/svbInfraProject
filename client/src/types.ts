// A photo with a title and bullet points, as used on the service and HSE pages.
export type ContentBlock = {
  image: { src: string; width?: number; height?: number };
  title: string;
  points: string[];
};
