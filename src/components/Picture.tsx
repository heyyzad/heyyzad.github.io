import { imageSrc } from '@/lib/paths';

type Props = {
  /** File in public/img for phones. */
  file: string;
  /** File in public/img swapped in from 900px wide. */
  wide?: string;
  alt?: string;
  width?: number;
  height?: number;
  eager?: boolean;
  /** The largest thing on first view: load at once, ahead of other pictures. */
  priority?: boolean;
  /** Class for the <img> itself. */
  imgClass?: string;
};

/**
 * A screen capture from public/img. A plain <img> inside <picture>: next/image
 * cannot swap the file by screen width, and the site is exported with
 * unoptimized images anyway.
 */
export function Picture({ file, wide, alt = '', width, height, eager = false, priority = false, imgClass }: Props) {
  return (
    <picture>
      {wide && <source media="(min-width:900px)" srcSet={imageSrc(wide)} />}
      <img
        className={imgClass}
        src={imageSrc(file)}
        alt={alt}
        width={width}
        height={height}
        loading={eager || priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
        decoding="async"
        draggable={false}
      />
    </picture>
  );
}
