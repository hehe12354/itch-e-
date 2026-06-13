import * as ImageManipulator from 'expo-image-manipulator';

export async function resizeTo320(uri: string) {
  const result = await ImageManipulator.manipulateAsync(
    uri,
    [
      {
        resize: {
          width: 320,
          height: 320,
        },
      },
    ],
    {
      compress: 1,
      format: ImageManipulator.SaveFormat.JPEG,
    }
  );

  return result.uri;
}