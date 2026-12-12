import { ImageManipulator, SaveFormat } from "expo-image-manipulator";

export const MAX_UPLOAD_BYTES = 4.5 * 1024 * 1024; // server limit is 5 MB

// Try high quality first, then smaller if the file is still too big
const ATTEMPTS = [
  { side: 2000, quality: 0.8 },
  { side: 1600, quality: 0.6 },
];

export type PreparedImage = {
  uri: string;
  width: number;
  height: number;
  bytes: number;
};

async function fileSize(uri: string) {
  const blob = await (await fetch(uri)).blob();
  return blob.size;
}

export async function prepareImage(
  uri: string,
  width: number,
  height: number,
): Promise<PreparedImage> {
  let last: PreparedImage | null = null;

  for (const { side, quality } of ATTEMPTS) {
    const context = ImageManipulator.manipulate(uri);
    if (Math.max(width, height) > side) {
      context.resize(width >= height ? { width: side } : { height: side });
    }
    const image = await context.renderAsync();
    const saved = await image.saveAsync({
      format: SaveFormat.JPEG,
      compress: quality,
    });

    last = {
      uri: saved.uri,
      width: saved.width,
      height: saved.height,
      bytes: await fileSize(saved.uri),
    };
    if (last.bytes <= MAX_UPLOAD_BYTES) return last;
  }

  throw new Error("This photo is too large to upload. Try a smaller one.");
}
