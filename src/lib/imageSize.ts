import fs from 'fs';
import path from 'path';

export type ImageSize = { width: number; height: number };

/**
 * The size in pixels of an image in public/, e.g. "/images/logo.png". Read from the file's header when the site is
 * built, so next/image can reserve the right space and the page doesn't jump when the image arrives. A missing file
 * or an unsupported format fails the build with `file` (the markdown file that names the image) in the message.
 */
export function getImageSize(src: string, file: string): ImageSize {
  const imagePath = path.join('public', src);
  if (!fs.existsSync(imagePath)) {
    throw new Error(`${file}: the image ${src} is not in public/`);
  }
  const data = fs.readFileSync(imagePath);
  const size = pngSize(data) ?? jpegSize(data);
  if (!size) {
    throw new Error(`${file}: ${src} is not a PNG or JPEG image`);
  }
  return size;
}

/** The IHDR chunk, right after the 8-byte signature, starts with the width and height. */
function pngSize(data: Buffer): ImageSize | null {
  const signature = '89504e470d0a1a0a';
  if (data.length < 24 || data.subarray(0, 8).toString('hex') !== signature) return null;
  return { width: data.readUInt32BE(16), height: data.readUInt32BE(20) };
}

/** Walks the JPEG segments to the start-of-frame segment (SOF0–SOF15, except DHT, JPG and DAC), which holds the size. */
function jpegSize(data: Buffer): ImageSize | null {
  if (data.length < 4 || data[0] !== 0xff || data[1] !== 0xd8) return null;
  let offset = 2;
  while (offset + 9 < data.length) {
    if (data[offset] !== 0xff) return null;
    const marker = data[offset + 1];
    // Padding before a marker.
    if (marker === 0xff) {
      offset += 1;
      continue;
    }
    const isStartOfFrame = marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker);
    if (isStartOfFrame) {
      return { width: data.readUInt16BE(offset + 7), height: data.readUInt16BE(offset + 5) };
    }
    offset += 2 + data.readUInt16BE(offset + 2);
  }
  return null;
}
