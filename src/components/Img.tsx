import Image, { type ImageProps } from 'next/image';

/** next/image wrapper: SVG placeholders are served as-is, photos are optimized. */
export function Img(props: ImageProps) {
  const src = typeof props.src === 'string' ? props.src : '';
  return <Image {...props} unoptimized={props.unoptimized ?? src.endsWith('.svg')} />;
}
