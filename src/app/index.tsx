import * as ImagePicker from 'expo-image-picker';
import { Pressable, Text, View } from 'react-native';
import HomeHeader from './components/homeHeader';
import { resizeTo320 } from './components/imageResize';
import { globalStyles } from './styles/global';

export default function HomeScreen() {
  const handleGallery = async () => {
  const permission =
    await ImagePicker.requestMediaLibraryPermissionsAsync();

  if (!permission.granted) {
    alert('Gallery permission required');
    return;
  }

  const result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ['images'],
    quality: 1,
  });

  if (!result.canceled) {
    const imageUri = result.assets[0].uri;

    const resizedUri = await resizeTo320(imageUri);

    console.log(resizedUri);

    //DO IMAGE STUFF HERE
  }
};

const handleCamera = async () => {
  const permission = await ImagePicker.requestCameraPermissionsAsync();

  if (!permission.granted) {
    alert('Camera permission required');
    return;
  }

  const result = await ImagePicker.launchCameraAsync({
    mediaTypes: ['images'],
    quality: 1,
  });

  if (!result.canceled) {
    const imageUri = result.assets[0].uri;

    const resizedUri = await resizeTo320(imageUri);

    console.log(resizedUri);
  }
};

  return (
    <View style={globalStyles.container}>
      <Text style={globalStyles.title}>Title</Text> 
      <HomeHeader />
      <View style={globalStyles.centerContainer}>
        <Pressable
          style={globalStyles.button}
          onPress={handleGallery}
        >
          <Text style={globalStyles.buttonText}>Gallery</Text>
        </Pressable>

        <Pressable
          style={globalStyles.button}
          onPress={handleCamera}
        >
          <Text style={globalStyles.buttonText}>Workout</Text>
        </Pressable>
      </View>
    </View>



  );
}