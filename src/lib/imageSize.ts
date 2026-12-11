import fs from 'fs';
import path from 'path';
import { imageSize } from 'image-size';

export type ImageSize = { width: number; height: number };

/**
 * The displayed size in pixels of an image in public/, e.g. "/images/logo.png". Read from the file when the site is
 * built, so next/image can reserve the right space and the page doesn't jump when the image arrives. A missing file
 * or one that isn't an image fails the build with `file` (the markdown file that names the image) in the message.
 */
export function getImageSize(src: string, file: string): ImageSize {
  const imagePath = path.join(process.cwd(), 'public', src);
  if (!fs.existsSync(imagePath)) {
    throw new Error(`${file}: the image ${src} is not in public/`);
  }
  let size;
  try {
    size = imageSize(fs.readFileSync(imagePath));
  } catch {
    throw new Error(`${file}: ${src} is not an image the site can read`);
  }
  // EXIF orientations 5-8, common in phone photos, are turned 90 degrees, so the displayed width and height swap.
  const rotated = (size.orientation ?? 1) >= 5;
  return rotated ? { width: size.height, height: size.width } : { width: size.width, height: size.height };
}
