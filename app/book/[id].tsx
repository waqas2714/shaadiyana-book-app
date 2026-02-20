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
import { resolveBookRating } from '../../services/ratings';
import { Book } from '../../types/book';

import RatingStars from '../../components/RatingStars';
import PrimaryButton from '../../components/PrimaryButton';
import ScreenHeader from '../../components/ScreenHeader';

export default function BookDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const [book, setBook] = useState<Book | null>(null);
  const [rating, setRating] = useState<{
    average: number;
    count: number;
    source: string;
  } | null>(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchBook = async () => {
      try {
        setError(null);
        setLoading(true);

        const data = await getBookById(id);
        setBook(data);

        const resolvedRating = await resolveBookRating(
          data.averageRating,
          data.ratingsCount,
          data.isbn
        );

        setRating(resolvedRating);
      } catch (err: any) {
        setError(
          err.message ||
            'Failed to load book details. Please try again later.'
        );
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchBook();
  }, [id]);

  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.loader}>
        <Text style={styles.errorText}>{error}</Text>
      </View>
    );
  }

  if (!book) {
    return (
      <View style={styles.loader}>
        <Text style={styles.errorText}>
          Book data unavailable.
        </Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: '#F2F2F2' }}>
      <ScreenHeader showSearch />

      <ScrollView contentContainerStyle={styles.container}>
        {book.thumbnail && (
          <Image source={{ uri: book.thumbnail }} style={styles.image} />
        )}

        <Text style={styles.title}>{book.title}</Text>
        <Text style={styles.author}>{book.authors.join(', ')}</Text>

        <Text style={styles.published}>
          Published in {book.publishedDate?.split('-')[0]}
        </Text>

        <RatingStars rating={rating?.average || 0} />

        <Text style={styles.ratingText}>
          {rating?.average?.toFixed(1) || 0} (
          {rating?.count || 0} reviews)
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
  },
  loader: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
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
  errorText: {
    color: 'red',
    textAlign: 'center',
    paddingHorizontal: 20,
  },
});