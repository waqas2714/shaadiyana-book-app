import { View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface Props {
  rating?: number;
}

export default function RatingStars({ rating = 0 }: Props) {
  const stars = [1, 2, 3, 4, 5];

  return (
    <View style={{ flexDirection: 'row', marginVertical: 6, margin: 'auto' }}>
      {stars.map((star) => (
        <Ionicons
          key={star}
          name={star <= Math.round(rating) ? 'star' : 'star-outline'}
          size={18}
          color="#FFC107"
          style={{ marginRight: 4 }}
        />
      ))}
    </View>
  );
}