import { useLocalSearchParams } from 'expo-router';
import { Image, ScrollView, Text, View } from 'react-native';
import { colors, globalStyles } from './styles/global';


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

export default function ResultsScreen() {
  const { imageUri, scoresJson } = useLocalSearchParams<{
    imageUri: string;
    scoresJson: string;
  }>();

  const scores: number[] = JSON.parse(scoresJson);

  // Get top 5 indices sorted by score descending
  const top5 = scores
    .map((score, index) => ({ score, index }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 5);

  return (
    <ScrollView contentContainerStyle={{ padding: 24, alignItems: 'center', backgroundColor: colors.background, minHeight: '100%' }}>
      <Text style={globalStyles.title}>Results</Text>

      <Image
        source={{ uri: imageUri }}
        style={{ width: 280, height: 280, borderRadius: 12, marginVertical: 20 }}
        resizeMode="cover"
      />

      {top5.map((item, rank) => (
        <View
          key={item.index}
          style={{
            width: '100%',
            backgroundColor: rank === 0 ? '#4CAF50' : '#f0f0f0',
            borderRadius: 10,
            padding: 14,
            marginBottom: 10,
          }}
        >
          <Text style={{ fontWeight: 'bold', color: rank === 0 ? 'white' : 'black', fontSize: 15 }}>
            #{rank + 1} {LABELS[item.index]}
          </Text>
          <Text style={{ color: rank === 0 ? 'white' : '#555', marginTop: 4 }}>
            {(item.score * 100).toFixed(1)}% confidence
          </Text>
        </View>
      ))}
    </ScrollView>
  );
}