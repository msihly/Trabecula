import { NativeImage, nativeImage } from "electron";
import { deflateSync } from "zlib";
import { fileLog } from "trabecula/utils/server";

/** The color of the ring around the dot, which sets it apart from a dark taskbar. */
const RING_COLOR = [255, 255, 255];

const CRC_TABLE = Array.from({ length: 256 }, (_, index) => {
  let crc = index;

  for (let bit = 0; bit < 8; bit++) crc = crc & 1 ? 0xedb88320 ^ (crc >>> 1) : crc >>> 1;

  return crc >>> 0;
});

const crc32 = (buffer: Buffer) => {
  let crc = 0xffffffff;

  for (const byte of buffer) crc = CRC_TABLE[(crc ^ byte) & 0xff] ^ (crc >>> 8);

  return (crc ^ 0xffffffff) >>> 0;
};

const makePngChunk = (type: string, data: Buffer) => {
  const body = Buffer.concat([Buffer.from(type, "ascii"), data]);
  const length = Buffer.alloc(4);
  const checksum = Buffer.alloc(4);

  length.writeUInt32BE(data.length);
  checksum.writeUInt32BE(crc32(body));

  return Buffer.concat([length, body, checksum]);
};

/** A `#rgb` or `#rrggbb` color's red, green, and blue, or null for anything else. */
const parseHexColor = (color: string) => {
  const hex = /^#([\da-f]{3}|[\da-f]{6})$/i.exec(color?.trim() ?? "")?.[1];
  if (!hex) return null;

  const digits = hex.length === 3 ? [...hex].map((digit) => digit + digit) : hex.match(/../g);

  return digits.map((pair) => parseInt(pair, 16));
};

/**
 * A PNG of a dot in the color with a white ring, `size` pixels square.
 * Its edges are hard, so every pixel is either fully transparent or opaque, and a transparent pixel is all zeros in any pixel format.
 */
const makeDotPng = (rgb: number[], size: number) => {
  const center = (size - 1) / 2;
  const radius = size / 2;
  const rows: Buffer[] = [];

  for (let y = 0; y < size; y++) {
    const row = Buffer.alloc(1 + size * 4);

    for (let x = 0; x < size; x++) {
      const distance = Math.hypot(x - center, y - center);

      if (distance <= radius) {
        const [red, green, blue] = distance > radius - 1.5 ? RING_COLOR : rgb;

        row.set([red, green, blue, 255], 1 + x * 4);
      }
    }

    rows.push(row);
  }

  const header = Buffer.alloc(13);

  header.writeUInt32BE(size, 0);
  header.writeUInt32BE(size, 4);
  header.set([8, 6, 0, 0, 0], 8);

  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    makePngChunk("IHDR", header),
    makePngChunk("IDAT", deflateSync(Buffer.concat(rows))),
    makePngChunk("IEND", Buffer.alloc(0)),
  ]);
};

/** A dot in the color, `size` pixels square, or null with an error logged when the color isn't `#rgb` or `#rrggbb`. */
export const makeBadgeDot = (color: string, size: number) => {
  const rgb = parseHexColor(color);

  if (!rgb) {
    fileLog(`Instance badge color "${color}" isn't a #rgb or #rrggbb color.`, { type: "error" });
    return null;
  }

  return nativeImage.createFromBuffer(makeDotPng(rgb, size));
};

/** The icon with a dot in the color over its bottom right corner, or the icon itself when the color isn't valid or its pixels aren't laid out as its size gives. */
export const addBadgeToIcon = (icon: NativeImage, color: string) => {
  const { height, width } = icon.getSize();
  const size = Math.round(Math.min(width, height) * 0.55);
  if (icon.isEmpty() || size < 6) return icon;

  const dot = makeBadgeDot(color, size);
  if (!dot) return icon;

  // Both bitmaps come from `toBitmap`, and the dot's opaque pixels are copied over the icon's as they are.
  const dotPixels = dot.toBitmap();
  const pixels = icon.toBitmap();

  if (pixels.length !== width * height * 4 || dotPixels.length !== size * size * 4) {
    fileLog(`The ${width}x${height} icon's pixels can't take a badge.`, { type: "error" });
    return icon;
  }

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const from = (y * size + x) * 4;

      if (dotPixels.readUInt32LE(from))
        dotPixels.copy(
          pixels,
          ((height - size + y) * width + (width - size + x)) * 4,
          from,
          from + 4,
        );
    }
  }

  return nativeImage.createFromBitmap(pixels, { height, width });
};
