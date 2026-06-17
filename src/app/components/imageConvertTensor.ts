import * as ImageManipulator from 'expo-image-manipulator';
import * as jpegJs from 'jpeg-js';

const WIDTH = 320;
const HEIGHT = 320;

export async function imageToTensor(uri: string): Promise<ArrayBuffer> {
  const resized = await ImageManipulator.manipulateAsync(
    uri,
    [{ resize: { width: WIDTH, height: HEIGHT } }],
    { format: ImageManipulator.SaveFormat.JPEG, base64: true }
  );

  const base64 = resized.base64!;
  const binaryString = atob(base64);
  const jpegBytes = new Uint8Array(binaryString.length);
  for (let i = 0; i < binaryString.length; i++) {
    jpegBytes[i] = binaryString.charCodeAt(i);
  }

  const decoded = jpegJs.decode(jpegBytes, { useTArray: true });

  // ✅ Float32 normalized 0-1 instead of uint8 0-255
  const rgbData = new Float32Array(WIDTH * HEIGHT * 3);
  let rgbIdx = 0;
  for (let i = 0; i < decoded.data.length; i += 4) {
    rgbData[rgbIdx++] = decoded.data[i] / 255.0;     // R
    rgbData[rgbIdx++] = decoded.data[i + 1] / 255.0; // G
    rgbData[rgbIdx++] = decoded.data[i + 2] / 255.0; // B
  }

  return rgbData.buffer;
}