import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { getBookById } from '../../services/googleBooks';
import RatingStars from '../../components/RatingStars';
import PrimaryButton from '../../components/PrimaryButton';
import ScreenHeader from '../../components/ScreenHeader';
import { fetchBookRatingByISBN } from '../../services/ratings';

export default function BookDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  
  const [book, setBook] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [externalRating, setExternalRating] = useState<{
  average: number;
  count: number;
  } | null>(null);

useEffect(() => {
  const fetchBook = async () => {
    try {
      const data = await getBookById(id);
      setBook(data);

      if (data.isbn) {
        const rating = await fetchBookRatingByISBN(data.isbn);
        setExternalRating(rating);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  fetchBook();
}, [id]);

  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator />
      </View>
    );
  }

  if (!book) return null;

  return (
  <View style={{ flex: 1, backgroundColor: '#F2F2F2' }}>
    <ScreenHeader showSearch />

    <ScrollView contentContainerStyle={styles.container}>
      <Image source={{ uri: book.thumbnail }} style={styles.image} />

      <Text style={styles.title}>{book.title}</Text>
      <Text style={styles.author}>{book.authors.join(', ')}</Text>

      <Text style={styles.published}>
        Published in {book.publishedDate?.split('-')[0]}
      </Text>

      <RatingStars
        rating={externalRating?.average || book.averageRating || 0}
      />

      <Text style={styles.ratingText}>
        {externalRating?.average?.toFixed(1) ||
          book.averageRating ||
          0}{' '}
        (
        {externalRating?.count ||
          book.ratingsCount ||
          0}{' '}
        reviews)
      </Text>

      <Text style={styles.sectionTitle}>About the author</Text>
      <Text style={styles.description}>
        {book.description?.replace(/<[^>]+>/g, '')}
      </Text>

      <Text style={styles.sectionTitle}>Overview</Text>
      <Text style={styles.description}>
        {book.description?.replace(/<[^>]+>/g, '')}
      </Text>

      <PrimaryButton
        title="✓ Book Read"
        onPress={() => alert('Marked as read')}
      />
    </ScrollView>
  </View>
);
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#F2F2F2',
  },
  loader: {
    flex: 1,
    justifyContent: 'center',
  },
  image: {
    width: 220,
    height: 320,
    borderRadius: 20,
    alignSelf: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    textAlign: 'center',
  },
  author: {
    fontSize: 16,
    textAlign: 'center',
    color: '#777',
    marginTop: 4,
  },
  published: {
    textAlign: 'center',
    marginTop: 4,
    color: '#999',
  },
  ratingText: {
    textAlign: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginTop: 20,
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
});