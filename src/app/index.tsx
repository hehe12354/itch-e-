import * as ImagePicker from 'expo-image-picker';
import { useRouter } from 'expo-router';
import { useEffect } from "react";
import { Pressable, Text, View } from 'react-native';
import HomeHeader from './components/homeHeader';
import { imageToTensor } from "./components/imageConvertTensor";
import { getModel, initModel } from './components/modelFuncs';
import { globalStyles } from './styles/global';

const LABELS: Record<number, string> = {
  0: 'Acne And Rosacea',
  1: 'Actinic Keratosis / Malignant Lesions',
  2: 'Atopic Dermatitis',
  3: 'Cellulitis',
  4: 'Impetigo',
  5: 'Benign',
  6: 'Bullous Disease',
  7: 'Bacterial Infections',
  8: 'Eczema',
  9: 'Exanthems / Drug Eruptions',
  10: 'Athlete Foot',
  11: 'Nail Fungus',
  12: 'Ringworm',
  13: 'Alopecia / Hair Loss',
  14: 'Healthy',
  15: 'Herpes / HPV / STDs',
  16: 'Pigmentation Disorders',
  17: 'Lupus / Connective Tissue Disease',
  18: 'Malignant',
  19: 'Melanoma / Skin Cancer',
  20: 'Nail Disease',
  21: 'Cutaneous Larva Migrans',
  22: 'Contact Dermatitis',
  23: 'Psoriasis / Lichen Planus',
  24: 'Rashes',
  25: 'Scabies / Lyme Disease / Bites',
  26: 'Seborrheic Keratoses / Benign Tumors',
  27: 'Systemic Disease',
  28: 'Fungal Infections',
  29: 'Urticaria / Hives',
  30: 'Vascular Tumors',
  31: 'Vasculitis',
  32: 'Chickenpox',
  33: 'Shingles',
  34: 'Warts / Molluscum / Viral Infections',
};



export default function HomeScreen() {
  const router = useRouter();
   useEffect(() => {
    initModel();
  }, []);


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


    const model = getModel();

const inputBuffer = await imageToTensor(imageUri);

// Slice to guard against non-zero byteOffset
const safeBuffer = inputBuffer.slice(0);

const outputs = model.runSync([safeBuffer]);

      const scores = new Float32Array(outputs[0]!);

router.push({
  pathname: '/results' as any,
  params: {
    imageUri: imageUri,
    scoresJson: JSON.stringify(Array.from(scores)),
  },
});
  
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


     const model = getModel();

const inputBuffer = await imageToTensor(imageUri);

// Slice to guard against non-zero byteOffset
const safeBuffer = inputBuffer.slice(0);

const outputs = model.runSync([safeBuffer]);

 const scores = new Float32Array(outputs[0]!);

router.push({
  pathname: '/results' as any,
  params: {
    imageUri: imageUri,
    scoresJson: JSON.stringify(Array.from(scores)),
  },
});
  }
};

  return (
    <View style={globalStyles.container}>
      <Text style={globalStyles.title}>ITCH-E</Text> 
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
          <Text style={globalStyles.buttonText}>Camera</Text>
        </Pressable>
      </View>
    </View>



  );
}